/**
 * 微前端核心服务（基座侧）
 *
 * 单一入口管理 qiankun 子应用的注册、加载、卸载、错误处理。
 * 流程详见 docs/superpowers/specs/2026-06-19-microfrontend-loading-design.md
 *
 * 【卡片唯一标识设计】
 *   每个应用卡片 = (appKey, entryUrl) 的稳定组合。使用 cardKey = hash(appKey, entryUrl)
 *   作为 qiankun loadMicroApp 的 name 和 body 容器 id，确保：
 *    - 不同 entry 的卡片拥有独立的 qiankun 缓存、沙箱、生命周期
 *    - 相同卡片被二次点击可复用缓存
 *    - 它态卡片的加载失败不污染当前卡片
 *
 *   Store 中 appKey 维度的 appLoadStatus / appRegisteredEntry 从当前激活的卡片同步。
 *
 * @module plugins/micro-frontend/microAppService
 */

import { loadMicroApp, MicroApp, addGlobalUncaughtErrorHandler } from 'qiankun'
import type { RouteLocationNormalized, Router } from 'vue-router'
import {
  MicroAppLoadStatusEnum,
  MicroAppLoadFailReasonEnum,
} from '@/enums/micro-app-enums'
import { MICRO_APP_CONTAINER_PREFIX } from './const'
import {
  AppKeyEnum,
} from '@/enums'
import { extractChildAppKey } from '@/utils/router-helper'
import { DEAFAULT_ROUTE_PATH_AFTER_LOGIN } from '@/router/constant'
import { BASE_APP_ROUTE_PREFIX } from '@/router/constant'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { useUserStoreWithOut } from '@/store/modules/user'
import microAppSetting from '@/settings/microAppSetting'
import { extractEntryUrl } from './url-utils'
import { getAppToken, buildMicroAppProps } from './config'
import { getBaseToken } from '@/utils/token-storage'

// ============================================================
// 入口 URL 持久化（直接 localStorage，绕开 pinia 时序）
// ============================================================

/** localStorage key 用于持久化 (appKey → 最近一次成功的 entry URL) */
const ENTRY_STORAGE_KEY = 'SIVIEW_CENTER__MICRO_APP_ENTRIES'

function readPersistedEntries(): Record<string, string> {
  try {
    const raw = localStorage.getItem(ENTRY_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch (e) {
    console.warn('[microAppService] 读取持久化 entry 失败:', e)
    return {}
  }
}

function writePersistedEntry(appKey: string, entry: string): void {
  try {
    const all = readPersistedEntries()
    all[appKey] = entry
    localStorage.setItem(ENTRY_STORAGE_KEY, JSON.stringify(all))
    console.log(`[microAppService] 已持久化 entry: ${appKey} → ${entry}`)
  } catch (e) {
    console.warn('[microAppService] 写入持久化 entry 失败:', e)
  }
}

function deletePersistedEntry(appKey: string): void {
  try {
    const all = readPersistedEntries()
    if (!(appKey in all)) return
    delete all[appKey]
    localStorage.setItem(ENTRY_STORAGE_KEY, JSON.stringify(all))
  } catch (e) {
    console.warn('[microAppService] 删除持久化 entry 失败:', e)
  }
}

function getPersistedEntry(appKey: string): string | undefined {
  return readPersistedEntries()[appKey]
}

// ============================================================
// CardKey: (appKey, entryUrl) → 稳定唯一标识
// ============================================================

/** cardKey 分隔符：必须是合法 CSS id 字符（不可用 `::`，querySelector 会报错）。 */
const CARD_KEY_SEP = '--'

/** 生成稳定的卡片实例 id。相同的 (appKey, entryUrl) 永远产生相同的 cardKey。 */
function toCardKey(appKey: string, entryUrl: string): string {
  let h = 0
  for (let i = 0; i < entryUrl.length; i++) {
    h = ((h << 5) - h) + entryUrl.charCodeAt(i)
    h |= 0
  }
  return `${appKey}${CARD_KEY_SEP}${Math.abs(h).toString(36)}`
}

/** 从 cardKey 提取 appKey（第一部分）。 */
function extractAppKeyFromCardKey(cardKey: string): string {
  const idx = cardKey.indexOf(CARD_KEY_SEP)
  return idx > 0 ? cardKey.slice(0, idx) : cardKey
}

/** 每张卡片的元信息。创建 cardKey 时写入，供查找用。 */
interface CardMeta {
  appKey: string
  entryUrl: string
  /** 最近一次保存到 store 的 appKey 级状态 */
  savedStoreKey: string // appKey —— 卡唯一关联一个 app
}

/** 卡片元信息索引 */
const cardMetaMap = new Map<string, CardMeta>()

function ensureCardMeta(cardKey: string, appKey: string, entryUrl: string): void {
  if (!cardMetaMap.has(cardKey)) {
    cardMetaMap.set(cardKey, { appKey, entryUrl, savedStoreKey: appKey })
  }
}

// ============================================================
// 错误通知（兜底链）
// ============================================================

function safeNotifyError(text: string): void {
  console.error('[子应用加载失败]111111111', text)
  try {
    if (typeof window === 'undefined') return
    const w = window as any

    // 优先用 $notification —— 不会被快速 dismiss，更醒目
    if (w.$notification?.error) {
      w.$notification.error({
        title: '子应用加载失败',
        content: text,
        duration: 0,  // 不自动关闭，必须用户手动点
        closable: true,
      })
      return
    }
    if (w.$message?.error) {
      w.$message.error(text, { duration: 8000, closable: true })
      return
    }
    if (w.$dialog?.error) {
      w.$dialog.error({ title: '子应用加载失败', content: text })
      return
    }
    // 上述都不可用时才弹原生 alert（避免遮挡其他 UI）
    window.alert(text)
  } catch (e) {
    console.warn('[microAppService] safeNotifyError 异常:', e)
  }
}

function extractErrorMessage(err: unknown): string {
  if (!err) return MicroAppLoadFailReasonEnum.UNKNOWN
  if (typeof err === 'string') return err
  const anyErr = err as any
  if (anyErr.reason !== undefined) {
    const r = anyErr.reason
    if (typeof r === 'string') return r
    if (r?.message) return String(r.message)
    try {
      return String(r)
    } catch {
      /* noop */
    }
  }
  if (anyErr.error?.message) return String(anyErr.error.message)
  if (anyErr.message) return String(anyErr.message)
  try {
    const s = String(err)
    if (s && s !== '[object Object]' && !s.startsWith('[object ')) return s
  } catch {
    /* noop */
  }
  return MicroAppLoadFailReasonEnum.UNKNOWN
}

// ============================================================
// 模块级状态
// ============================================================

/**
 * 并发锁：同一时刻至多一张卡片的加载流程在运行。
 */
let inFlightCardKey: string | null = null

/**
 * 单调递增的加载会话编号。每次加载开始前 ++，catch/success 路径校验。
 * 若期间新会话已开始，则老会话的回调静默放弃。
 */
let loadSessionEpoch = 0
function isStaleSession(sessionEpoch: number): boolean {
  return sessionEpoch !== loadSessionEpoch
}

/** 路由守卫共享：上一个路由（用于错误回退） */
let lastRoute: RouteLocationNormalized | null = null

/** Vue Router 实例（由 main.ts 注入） */
let routerInstance: Router | null = null

/** qiankun MicroApp 句柄缓存，key = cardKey */
const microAppHandles = new Map<string, MicroApp>()

/**
 * 各卡片的加载状态（服务层自维护）。
 * store.appLoadStatus[appKey] 从中同步。
 */
const cardLoadStatus = new Map<string, MicroAppLoadStatusEnum>()

/**
 * 各卡片注册过的 entry（用于判断"同一卡片"）。
 * store.appRegisteredEntry[appKey] 从中同步。
 */
const cardRegisteredEntry = new Map<string, string>()

/**
 * 各卡片的失败重试代。每次 handleLoadError 递增，让下一次 loadMicroApp
 * 使用不同的容器 DOM id → 不同的 containerXPath → 绕开 qiankun 内部
 * appConfigPromiseGetterMap 的 rejected-promise 缓存。
 */
const retryGeneration = new Map<string, number>()

/**
 * entry 覆盖：外部（分支登录等）指定的「目标分支 entry」。
 * bootstrapFromUrl 优先使用此值，命中后清除并由 afterMount 持久化。
 */
const pendingEntryOverride = new Map<string, string>()

/**
 * 设置 entry 覆盖：让下次 bootstrapFromUrl 使用指定分支的 entry。
 * @param appKey 子应用标识
 * @param entryUrl 目标分支的 entry URL（经 extractEntryUrl 处理）
 */
export function setPendingEntryOverride(appKey: string, entryUrl: string): void {
  pendingEntryOverride.set(appKey, entryUrl)
}

/** 每个 appKey 当前激活的 cardKey（用于路由离开时查找对应卡片卸载）。 */
const activeCardKeys = new Map<string, string>()

/**
 * 失败通知抑制窗口：同一卡片在窗口内只弹一次错误通知。
 * 用于吸收 qiankun 同一次失败抛出的多个 unhandledrejection 事件。
 */
const NOTIFY_SUPPRESS_MS = 3000
const suppressedCardNotify = new Map<string, number>()
const suppressedMsgNotify = new Map<string, number>()

function isCardSuppressed(cardKey: string): boolean {
  const until = suppressedCardNotify.get(cardKey)
  if (!until) return false
  if (Date.now() < until) return true
  suppressedCardNotify.delete(cardKey)
  return false
}

function suppressCardNotify(cardKey: string): void {
  suppressedCardNotify.set(cardKey, Date.now() + NOTIFY_SUPPRESS_MS)
  // 顺手清理过期项，防止 map 无限增长
  for (const [k, until] of suppressedCardNotify) {
    if (until <= Date.now()) suppressedCardNotify.delete(k)
  }
}

function isMsgSuppressed(msg: string): boolean {
  const until = suppressedMsgNotify.get(msg)
  if (!until) return false
  if (Date.now() < until) return true
  suppressedMsgNotify.delete(msg)
  return false
}

function suppressMsgNotify(msg: string): void {
  suppressedMsgNotify.set(msg, Date.now() + NOTIFY_SUPPRESS_MS)
  for (const [k, until] of suppressedMsgNotify) {
    if (until <= Date.now()) suppressedMsgNotify.delete(k)
  }
}

/** 静默 URL 推送上下文 */
let silentUrlPrev: string | null = null
let silentUrlTarget: string | null = null

/** 通过 microAppStore 操作，避免直接持引用 */
function microAppStore() {
  return useMicroAppStoreWithOut()
}

// ============================================================
// 对外 setter
// ============================================================

export function setRouter(r: Router) {
  routerInstance = r
}

export function setLastRoute(r: RouteLocationNormalized | null) {
  lastRoute = r
}

// ============================================================
// CardKey 辅助: 容器 DOM id
// ============================================================

function getContainerId(cardKey: string): string {
  const gen = retryGeneration.get(cardKey) ?? 0
  return gen === 0
    ? `${MICRO_APP_CONTAINER_PREFIX}${cardKey}`
    : `${MICRO_APP_CONTAINER_PREFIX}${cardKey}__r${gen}`
}

// ============================================================
// Store 同步
// ============================================================

/**
 * 把某张卡片的当前状态同步到 store（appKey 维度）。
 * 外部消费者（layout、router guard）只需读 appLoadStatus[appKey]。
 */
function syncCardToStore(cardKey: string): void {
  const meta = cardMetaMap.get(cardKey)
  if (!meta) return
  const s = microAppStore()
  const status = cardLoadStatus.get(cardKey)
  const entry = cardRegisteredEntry.get(cardKey)
  if (status !== undefined) s.setAppLoadStatus(meta.appKey, status)
  if (entry !== undefined) s.setRegisteredEntry(meta.appKey, entry)
}

/**
 * 激活一张卡片：设 store.activeAppKey、将卡片状态同步到 store。
 */
function activateCard(cardKey: string): void {
  const meta = cardMetaMap.get(cardKey)
  if (!meta) return
  const s = microAppStore()
  activeCardKeys.set(meta.appKey, cardKey)
  s.setActiveApp(meta.appKey)
  syncCardToStore(cardKey)
}

// ============================================================
// 容器 DOM（body-level，独立于路由）
// ============================================================

function ensureBodyContainer(cardKey: string): HTMLElement {
  const id = getContainerId(cardKey)
  let el = document.getElementById(id)
  if (el) return el
  el = document.createElement('div')
  el.id = id
  el.setAttribute('data-micro-app-card', cardKey)
  Object.assign(el.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    zIndex: '100',
    background: 'var(--sv-content-bg, #0f172a)',
    display: 'none',
    overflow: 'hidden',
  } as CSSStyleDeclaration)
  document.body.appendChild(el)
  return el
}

function showBodyContainer(cardKey: string): void {
  const id = getContainerId(cardKey)
  document.getElementById(id)?.style?.setProperty('display', 'block')
  // 互斥：仅显示当前卡片容器
  document
    .querySelectorAll<HTMLElement>(`[data-micro-app-card]`)
    .forEach(node => {
      if (node.id !== id) node.style.display = 'none'
    })
}

function removeBodyContainers(cardKey: string): void {
  document
    .querySelectorAll<HTMLElement>(`[data-micro-app-card="${cardKey}"]`)
    .forEach(node => node.parentNode?.removeChild(node))
}

/**
 * 同步隐藏所有子应用 body 容器
 * 离开子应用路径时立即调用,避免异步 unmount 期间 fixed 覆盖层残留在画面上
 * 同时恢复 <html> 主题类（子应用可能通过 onThemeChange 修改过），
 * 并清理子应用可能残留在 <body> 上的内联样式
 */
export function hideAllBodyContainers(): void {
  document
    .querySelectorAll<HTMLElement>(`[data-micro-app-card]`)
    .forEach(node => {
      node.style.display = 'none'
    })

  // 恢复 <html> 主题类：子应用 onThemeChange 只改 DOM 不改 store，
  // 需在此同步校正，确保 CSS 变量与 localStorage 一致
  const savedTheme = localStorage.getItem('theme')
  const html = document.documentElement
  if (savedTheme === 'dark') {
    html.classList.remove('light')
  } else {
    html.classList.add('light')
  }

  // 清理子应用可能残留在 <body> 上的内联背景样式
  document.body.style.background = ''
  document.body.style.backgroundColor = ''
}

function clearBodyContainer(cardKey: string): void {
  const el = document.getElementById(getContainerId(cardKey))
  if (el) el.replaceChildren()
}

// ============================================================
// 静默 URL
// ============================================================

function silentPushUrl(targetPath: string): void {
  if (typeof window === 'undefined') return
  const cur = window.location.pathname + window.location.search
  if (cur === targetPath) return
  silentUrlPrev = cur
  silentUrlTarget = targetPath
  window.history.replaceState(window.history.state, '', targetPath)
}

function restoreSilentUrl(): void {
  if (typeof window === 'undefined') return
  if (silentUrlPrev && silentUrlTarget) {
    if (window.location.pathname + window.location.search === silentUrlTarget) {
      window.history.replaceState(window.history.state, '', silentUrlPrev)
    }
  }
  silentUrlPrev = null
  silentUrlTarget = null
}

function clearSilentUrl(): void {
  silentUrlPrev = null
  silentUrlTarget = null
}

// ============================================================
// 超时计时器
// ============================================================

function startTimeoutTimer(cardKey: string): void {
  const s = microAppStore()
  s.clearCancelLoadTimer()
  const timer = setTimeout(() => {
    const appKey = extractAppKeyFromCardKey(cardKey)
    handleCardLoadError(cardKey, appKey, MicroAppLoadFailReasonEnum.TIMEOUT)
  }, microAppSetting.loadTimeout)
  s.setCancelLoadTimer(timer)
}

function clearTimeoutTimer(): void {
  microAppStore().clearCancelLoadTimer()
}

// ============================================================
// registerOrReplace（内部）
// ============================================================

/**
 * 以 handle 方式加载（或替换）一张卡片。
 * - 同一卡片已加载且 entry 一致 → 跳过
 * - 同一卡片已加载但 entry 不同 → unmount 旧句柄后重新加载
 * - 未加载 → 直接 loadMicroApp
 */
async function registerOrReplace(
  cardKey: string,
  _appKey: string,
  entryUrl: string,
  props: Record<string, any>,
): Promise<void> {
  const oldHandle = microAppHandles.get(cardKey)
  const oldEntry = cardRegisteredEntry.get(cardKey)

  if (oldHandle && oldEntry === entryUrl) {
    console.log(`[microAppService] card=${cardKey} 已加载且 entry 一致，跳过`)
    return
  }

  if (oldHandle) {
    console.log(`[microAppService] card=${cardKey} entry 变更 ${oldEntry} → ${entryUrl}，先卸载`)
    await oldHandle.unmount().catch(() => { })
    microAppHandles.delete(cardKey)
    cardRegisteredEntry.delete(cardKey)
    clearBodyContainer(cardKey)
  }

  ensureBodyContainer(cardKey)

  const { getLifecycleHooks } = await import('./registerApps')
  const lifeCycles = getLifecycleHooks()

  const handle = loadMicroApp(
    {
      name: cardKey,
      entry: entryUrl,
      container: `#${getContainerId(cardKey)}`,
      props,
    },
    undefined,
    lifeCycles,
  )

  microAppHandles.set(cardKey, handle)
  cardRegisteredEntry.set(cardKey, entryUrl)
  syncCardToStore(cardKey)
  console.log(`[microAppService] card=${cardKey} 开始加载 entry=${entryUrl}`)

  await handle.mountPromise
  console.log(`[microAppService] card=${cardKey} 挂载完成`)
}

// ============================================================
// 入口：点击卡片
// ============================================================

export interface LoadOnClickParams {
  appKey: string
  rawBranchUrl: string
  targetSubPath?: string
}

export async function loadOnClick(params: LoadOnClickParams): Promise<void> {
  const { appKey, rawBranchUrl, targetSubPath = '/' } = params

  // 基座应用appKey不加载该应用
  if (!appKey || appKey === AppKeyEnum.SIVIEW_BASE) {
    console.warn('[microAppService] loadOnClick 收到非法 appKey，已忽略:', appKey)
    return
  }

  // 1. 提取 entry
  const entryUrl = extractEntryUrl(rawBranchUrl)
  if (!entryUrl) {
    window.$message?.error(`子应用 ${appKey} 入口地址无效`)
    return
  }

  // 2. 查找 app 对象
  const userStore = useUserStoreWithOut()
  const app = userStore.getUserApps.find(a => a.appKey === appKey)
  if (!app) {
    window.$message?.error(`未找到子应用 ${appKey}`)
    return
  }

  // 3. 计算 path
  if (!routerInstance) throw new Error('router 未初始化')
  const targetPath = `${BASE_APP_ROUTE_PREFIX}/${appKey}${targetSubPath.startsWith('/') ? targetSubPath : '/' + targetSubPath
    }`

  // 4. 确定 cardKey（稳定 hash），一个卡片就是一个应用入口地址
  const cardKey = toCardKey(appKey, entryUrl)
  ensureCardMeta(cardKey, appKey, entryUrl)

  // 5. 已加载 → 跳过
  if (cardLoadStatus.get(cardKey) === MicroAppLoadStatusEnum.LOADED && microAppHandles.has(cardKey)) {
    activateCard(cardKey)
    showBodyContainer(cardKey)
    if (routerInstance.currentRoute.value.path !== targetPath) {
      await routerInstance.push(targetPath)
    }
    return
  }

  // 6. 并发保护
  if (inFlightCardKey) {
    window.$message?.info('正在加载子应用中，请稍候…')
    return
  }

  // 7. 开始加载
  inFlightCardKey = cardKey
  const mySession = ++loadSessionEpoch

  cardLoadStatus.set(cardKey, MicroAppLoadStatusEnum.LOADING)
  activateCard(cardKey)
  window.$loadingBar?.start()
  startTimeoutTimer(cardKey)

  try {
    const baseToken = getBaseToken()
    const appToken = await getAppToken(appKey)
    const props = buildMicroAppProps(app, baseToken, appToken)

    silentPushUrl(targetPath)
    await registerOrReplace(cardKey, appKey, entryUrl, props)

    if (isStaleSession(mySession)) {
      console.warn(`[microAppService] card=${cardKey} 加载成功但会话已过期，忽略`)
      return
    }

    showBodyContainer(cardKey)
    if (routerInstance.currentRoute.value.path !== targetPath) {
      await routerInstance.replace(targetPath).catch(() => { })
    }
    clearSilentUrl()
    // afterMount 钩子会将状态置 LOADED、inFlightCardKey = null
  } catch (err: any) {
    if (isStaleSession(mySession)) {
      console.warn(
        `[microAppService] card=${cardKey} 旧会话失败已忽略:`,
        extractErrorMessage(err),
      )
      return
    }
    console.error('[microAppService] loadOnClick 失败:', err)
    handleCardLoadError(cardKey, appKey, extractErrorMessage(err))
  }
}

// ============================================================
// 入口：浏览器刷新引导
// ============================================================

export async function bootstrapFromUrl(toPath: string): Promise<void> {
  const appKey = extractChildAppKey(toPath)
  if (!appKey || appKey === AppKeyEnum.SIVIEW_BASE) return

  if (inFlightCardKey) return

  const userStore = useUserStoreWithOut()
  const app = userStore.getUserApps.find(a => a.appKey === appKey)
  if (!app) return

  // entry 优先级：pendingOverride（分支登录指定）> persistedEntry（上次成功）> branches[0]
  const override = pendingEntryOverride.get(appKey)
  const persistedEntry = getPersistedEntry(appKey)
  const fallbackEntry = extractEntryUrl(app.branches?.[0]?.url || null)
  const entryUrl = override || persistedEntry || fallbackEntry
  if (!entryUrl) {
    window.$message?.error(`子应用 ${appKey} 入口地址无效`)
    return
  }
  // 消费 override：清除暂存。成功挂载后由 afterMount -> notifyMounted 持久化。
  if (override) {
    pendingEntryOverride.delete(appKey)
    console.log(`[microAppService] bootstrapFromUrl 使用 override entry: ${appKey} -> ${entryUrl}`)
  }
  console.log(
    `[microAppService] bootstrapFromUrl appKey=${appKey} entry=${entryUrl} (source=${override ? 'override' : persistedEntry ? 'persisted' : 'fallback'})`,
  )

  const cardKey = toCardKey(appKey, entryUrl)
  ensureCardMeta(cardKey, appKey, entryUrl)

  inFlightCardKey = cardKey
  const mySession = ++loadSessionEpoch

  cardLoadStatus.set(cardKey, MicroAppLoadStatusEnum.LOADING)
  activateCard(cardKey)
  window.$loadingBar?.start()
  startTimeoutTimer(cardKey)

  try {
    const baseToken = getBaseToken()
    const appToken = await getAppToken(appKey)
    const props = buildMicroAppProps(app, baseToken, appToken)
    await registerOrReplace(cardKey, appKey, entryUrl, props)

    if (isStaleSession(mySession)) {
      console.warn(`[microAppService] card=${cardKey} bootstrap 成功但会话过期，忽略`)
      return
    }

    showBodyContainer(cardKey)
  } catch (err: any) {
    if (isStaleSession(mySession)) {
      console.warn(`[microAppService] card=${cardKey} 旧 bootstrap 会话失败已忽略:`, extractErrorMessage(err))
      return
    }
    console.error('[microAppService] bootstrapFromUrl 失败:', err)
    handleCardLoadError(cardKey, appKey, extractErrorMessage(err))
  }
}

/**
 * 解析分支 entry 并设置覆盖：供路由守卫（已登录路径）和分支登录视图调用。
 * 1. 确保 userApps 就绪
 * 2. 按 appKey 找 app，按 branchKey 找 branch，提取 entry
 * 3. 设置 pendingEntryOverride
 * @returns true 表示成功解析并设置覆盖；false 表示 appKey/branchKey 无效
 */
export async function prepareBranchEntry(appKey: string, branchKey: string): Promise<boolean> {
  if (!appKey || !branchKey) return false

  const userStore = useUserStoreWithOut()
  if (!userStore.getUserApps?.length) {
    try {
      await userStore.requestUserApps()
    } catch (e) {
      console.warn('[microAppService] prepareBranchEntry: requestUserApps 失败:', e)
      return false
    }
  }

  const app = userStore.getUserApps.find(a => a.appKey === appKey)
  if (!app) {
    console.warn(`[microAppService] prepareBranchEntry: 未找到 appKey=${appKey}`)
    return false
  }

  const branch = app.branches?.find(b => b.branchKey === branchKey)
  if (!branch) {
    console.warn(`[microAppService] prepareBranchEntry: 未找到 branchKey=${branchKey}`)
    return false
  }

  const entryUrl = extractEntryUrl(branch.url || null)
  if (!entryUrl) {
    console.warn(`[microAppService] prepareBranchEntry: entry 无效 appKey=${appKey} branchKey=${branchKey}`)
    return false
  }

  setPendingEntryOverride(appKey, entryUrl)
  return true
}

// ============================================================
// 错误处理
// ============================================================

/**
 * 外部入口（路由守卫等只持有 appKey 的调用方）。
 * 通过 activeCardKeys 反查当前激活的 cardKey，无激活卡片则忽略。
 */
export function handleLoadError(appKey: string, reason: string): void {
  const cardKey = activeCardKeys.get(appKey)
  if (!cardKey) return
  handleCardLoadError(cardKey, appKey, reason)
}

/**
 * 内部入口（已经持有 cardKey 的调用方使用）。
 * 加载失败后彻底清除该卡片的所有注册/状态/容器/持久化，避免污染后续加载。
 */
function handleCardLoadError(cardKey: string, appKey: string, reason: string): void {
  // 幂等：仅处理 LOADING 状态的卡片
  if (cardLoadStatus.get(cardKey) !== MicroAppLoadStatusEnum.LOADING) return

  console.error(`[microAppService] card=${cardKey} 加载失败：${reason}，开始清理`)

  // 进入抑制窗口：吸收 qiankun 后续重复抛出的同源 unhandledrejection
  suppressCardNotify(cardKey)
  suppressMsgNotify(reason)

  // 1) 停超时计时器
  clearTimeoutTimer()

  // 2) 不再调用 handle.unmount()：
  //    mount 阶段失败的 qiankun parcel 调 unmount 会再次走 fetch 链路，
  //    重新触发同一个 Failed to fetch unhandledrejection。
  //    句柄从 map 删除即可，qiankun 内部状态由全局错误处理器闭环。
  microAppHandles.delete(cardKey)

  // 3) 清 DOM 容器及该 appKey 名下所有历史代孤儿容器
  clearBodyContainer(cardKey)
  removeBodyContainers(cardKey)
  document
    .querySelectorAll<HTMLElement>(`[data-micro-app-card^="${appKey}${CARD_KEY_SEP}"]`)
    .forEach(node => node.parentNode?.removeChild(node))

  // 4) 清服务内部所有该卡片的状态
  microAppHandles.delete(cardKey)
  cardRegisteredEntry.delete(cardKey)
  cardLoadStatus.delete(cardKey)
  cardMetaMap.delete(cardKey)
  // 递增重试代：让下一次 loadMicroApp 拿到不同的 containerXPath，绕开 qiankun
  // 的 appConfigPromiseGetterMap（缓存 rejected promise，永不过期）
  retryGeneration.set(cardKey, (retryGeneration.get(cardKey) ?? 0) + 1)

  // 5) 清 Store 中 appKey 维度状态 + 持久化
  const s = microAppStore()
  s.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.NOT_LOADED)
  s.clearRegisteredEntry(appKey)
  deletePersistedEntry(appKey)

  // 6) 解绑激活 cardKey
  if (activeCardKeys.get(appKey) === cardKey) {
    activeCardKeys.delete(appKey)
    if (s.getActiveAppKey === appKey) s.setActiveApp('')
  }

  // 7) 释放并发锁（必须在路由回退之前，避免回退触发的新流程被锁挡住）
  if (inFlightCardKey === cardKey) inFlightCardKey = null

  // 8) URL & UI 反馈（首次失败立刻通知；后续重复事件被 suppressCardNotify 抑制）
  restoreSilentUrl()
  window.$loadingBar?.error()
  safeNotifyError(`子应用 ${appKey} 加载失败：${reason}`)

  // 9) 路由保护：当前仍停留在失败的子应用路径 → 退回上一个或首页
  if (routerInstance) {
    const currentPath = routerInstance.currentRoute.value.path
    if (extractChildAppKey(currentPath) === appKey) {
      const fallback =
        lastRoute && extractChildAppKey(lastRoute.path) !== appKey
          ? lastRoute.path
          : DEAFAULT_ROUTE_PATH_AFTER_LOGIN
      const safeFallback =
        typeof fallback === 'string' && fallback.startsWith('/')
          ? fallback
          : typeof DEAFAULT_ROUTE_PATH_AFTER_LOGIN === 'string' && DEAFAULT_ROUTE_PATH_AFTER_LOGIN.startsWith('/')
            ? DEAFAULT_ROUTE_PATH_AFTER_LOGIN
            : '/'
      routerInstance.replace(safeFallback).catch(() => {
        window.location.href = safeFallback
      })
    }
  }

  console.log(`[microAppService] card=${cardKey} 清理完成`)
}

// ============================================================
// 卸载（供路由守卫调）
// ============================================================

export async function unmountIfActive(appKey: string): Promise<void> {
  const cardKey = activeCardKeys.get(appKey)
  if (!cardKey) return

  const handle = microAppHandles.get(cardKey)
  if (handle) {
    try {
      await handle.unmount()
    } catch (e) {
      console.warn('[microAppService] unmountIfActive 失败（忽略）:', e)
    }
    microAppHandles.delete(cardKey)
  }
  cardLoadStatus.delete(cardKey)
  cardRegisteredEntry.delete(cardKey)
  retryGeneration.delete(cardKey)
  cardMetaMap.delete(cardKey)
  activeCardKeys.delete(appKey)

  const s = microAppStore()
  s.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.NOT_LOADED)
  s.clearRegisteredEntry(appKey)
  if (s.getActiveAppKey === appKey) s.setActiveApp('')

  clearBodyContainer(cardKey)
  removeBodyContainers(cardKey)
  if (inFlightCardKey === cardKey) inFlightCardKey = null
}

// ============================================================
// 生命周期回调（供 lifecycle.ts 调）
// ============================================================

/** lifecycle.afterMount → 标记 LOADED、释放并发锁、持久化成功 entry */
export function notifyMounted(cardKey: string): void {
  cardLoadStatus.set(cardKey, MicroAppLoadStatusEnum.LOADED)
  syncCardToStore(cardKey)

  // 加载成功 → 持久化 (appKey → entry)，刷新后 bootstrapFromUrl 可复用
  const meta = cardMetaMap.get(cardKey)
  if (meta) {
    writePersistedEntry(meta.appKey, meta.entryUrl)
  }

  if (inFlightCardKey === cardKey) inFlightCardKey = null
}

/** lifecycle.afterUnmount → 标记 NOT_LOADED */
export function notifyUnmounted(cardKey: string): void {
  cardLoadStatus.set(cardKey, MicroAppLoadStatusEnum.NOT_LOADED)
  syncCardToStore(cardKey)
  cardRegisteredEntry.delete(cardKey)
}

// ============================================================
// 全局错误处理
// ============================================================

export function attachGlobalErrorHandler(): void {
  addGlobalUncaughtErrorHandler(err => {
    const msg = extractErrorMessage(err)

    // 从事件对象提取 cardKey
    const cardKey =
      (err as any)?.appName ||
      (err as any)?.cardKey ||
      (msg.match(/application\s['"]([^'"]+)['"]/i)?.[1] ?? '')

    // 已经被 handleCardLoadError 处理过（或刚处理）→ 静默
    if (cardKey && isCardSuppressed(cardKey)) {
      console.debug('[qiankun] 重复错误事件已抑制:', msg)
      return
    }
    if (isMsgSuppressed(msg)) {
      console.debug('[qiankun] 重复错误事件已抑制:', msg)
      return
    }

    console.error('[qiankun] 未捕获错误:', msg, err)

    if (!cardKey) {
      // 没有 cardKey 无法走 handleCardLoadError，直接弹一次并打入抑制
      suppressMsgNotify(msg)
      safeNotifyError(`子应用加载失败：${msg}`)
      return
    }

    const appKey = extractAppKeyFromCardKey(cardKey)
    const reason =
      msg.includes('appKey')
        ? MicroAppLoadFailReasonEnum.APP_KEY_MISMATCH
        : msg.includes('Failed to fetch') || msg.includes('fetch')
          ? MicroAppLoadFailReasonEnum.FETCH_FAILED
          : msg || MicroAppLoadFailReasonEnum.RUNTIME_ERROR

    // 幂等护：若卡片已不再 LOADING（说明已经处理完毕），不再走清理也不再弹通知
    if (cardLoadStatus.get(cardKey) !== MicroAppLoadStatusEnum.LOADING) {
      suppressCardNotify(cardKey)
      return
    }
    handleCardLoadError(cardKey, appKey, reason)
  })
}