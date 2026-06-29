# 微前端加载机制 — 中等重构 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 按 `docs/superpowers/specs/2026-06-19-microfrontend-loading-design.md` 重构基座微前端加载机制，修复"失败一次就一直失败"和刷新场景失败两个核心 bug，并消除约 600 行死/重复代码。

**Architecture:** 引入单一核心服务 `microAppService.ts` 统一管理 qiankun 注册/卸载/错误处理；状态机简化为 `NOT_LOADED / LOADING / LOADED` 三态；用 qiankun 官方 `unloadApplication` API 修复 `appsMap` 残留导致的失败粘性 bug；唯一性键升级为 `appKey + entryUrl`。

**Tech Stack:** Vue 3 + TypeScript + Pinia + Vue Router 4 + qiankun 2.10.16 + naive-ui 2.38

## Global Constraints

- **不要执行 `git commit` / `git add` 后提交 / `git push`**——本仓库由用户本人 commit。每个 Task 末尾的检查点不含 git 操作；写完代码、过完类型检查后停下让用户复核。
- **没有单元测试框架**（无 vitest/jest，src 中无 `*.test.ts`/`*.spec.ts`）。验证手段统一为：(1) `cd main/siview-center && npx vue-tsc --noEmit` 类型检查必须通过；(2) 关键 Task 末尾给出"浏览器手动冒烟"步骤。
- **超时取自 `microAppSetting.loadTimeout`**（当前 5000ms，位于 `main/siview-center/src/settings/microAppSetting.ts:6`）。代码中不要再硬编码超时值。
- **基座 appKey 常量来源唯一**：`AppKeyEnum.SIVIEW_BASE`（来自 `@/enums`）。
- **容器选择器统一**：`#${MICRO_APP_CONTAINER_PREFIX}${appKey}`（来自 `@/enums/micro-app-enums`）。
- **`vue-tsc --noEmit` 在每个 Task 末尾必须通过**；存在阻塞型类型错误就停下，不要进入下一个 Task。
- **不要触碰 `subs/` 目录**——子应用一致性校验已存在（`subs/siview-admin/src/main.ts:186-189, 247-249`）。
- **不要新增 dependencies**——`qiankun.unloadApplication` 已在 qiankun 2.10.16 导出。

---

## File Structure（最终落点）

```
main/siview-center/src/
├── main.ts                                 [改] T11 — 在 setupRouter 之前等待用户应用列表就绪
├── enums/micro-app-enums.ts                [改] T1
├── plugins/micro-frontend/
│   ├── url-utils.ts                        [新] T2 — 单一 entry URL 提取函数
│   ├── microAppService.ts                  [新] T4 — 唯一核心服务
│   ├── config.ts                           [改] T4 — 仅保留 ensureAppToken + buildMicroAppProps
│   ├── lifecycle.ts                        [改] T5
│   └── registerApps.ts                     [改/瘦身] T6
├── store/modules/microApp.ts                [改] T3
├── router/guards/microAppGuard.ts           [改] T7
├── views/app-card/index.vue                 [改] T8
├── views/micro-app/MicroAppContainer.vue    [改] T9 — 移除 LOAD_ERROR / appEntryMap / getDevMicroAppEntry 引用
└── layout/BaseLayout.vue                    [改] T10 — 移除 LOAD_ERROR 引用

main/siview-center/src/hooks/micro-app/useMicroApp.ts  [改] T3 — getAppEntry 重命名/删除
```

---

## Task 1: 简化枚举

**Files:**
- Modify: `main/siview-center/src/enums/micro-app-enums.ts`

**Interfaces:**
- Consumes: nothing
- Produces:
  - `enum MicroAppLoadStatusEnum { NOT_LOADED, LOADING, LOADED }`（删除 `LOAD_ERROR`、`UNLOADED`）
  - `enum MicroAppLoadFailReasonEnum { TIMEOUT, APP_KEY_MISMATCH, FETCH_FAILED, RUNTIME_ERROR, USER_CANCELED, UNKNOWN }`（新增）
  - 保留：`MicroAppLifecycleEnum`、`MicroAppRouteModeEnum`、`AppBranchTypeEnum`、`MICRO_APP_CONTAINER_PREFIX`、`DEFAULT_MICRO_APP_CONFIG`
  - 删除：`getLocalIP`、`DEV_MICRO_APP_PORT_MAP`、`DEV_MICRO_APP_ENTRY_MAP`、`getDevMicroAppEntry`

- [ ] **Step 1: 用以下完整内容替换 `main/siview-center/src/enums/micro-app-enums.ts`**

```ts
/**
 * 微前端相关枚举定义
 * @module enums/micro-app-enums
 */

/** 子应用加载状态（错误后回到 NOT_LOADED，不保留持久错误态） */
export enum MicroAppLoadStatusEnum {
  /** 未加载 */
  NOT_LOADED = 'NOT_LOADED',
  /** 加载中 */
  LOADING = 'LOADING',
  /** 已加载 */
  LOADED = 'LOADED',
}

/** 子应用加载失败原因（统一文案） */
export enum MicroAppLoadFailReasonEnum {
  TIMEOUT = '加载超时',
  APP_KEY_MISMATCH = 'appKey 不一致',
  FETCH_FAILED = '资源加载失败',
  RUNTIME_ERROR = '运行时错误',
  USER_CANCELED = '用户取消',
  UNKNOWN = '加载失败',
}

/** 子应用生命周期钩子类型 */
export enum MicroAppLifecycleEnum {
  BEFORE_LOAD = 'beforeLoad',
  BEFORE_MOUNT = 'beforeMount',
  AFTER_MOUNT = 'afterMount',
  BEFORE_UNLOAD = 'beforeUnmount',
  AFTER_UNLOAD = 'afterUnmount',
}

/** 路由模式 */
export enum MicroAppRouteModeEnum {
  BASE = 'base',
  CHILD = 'child',
}

/** 应用分支类型 */
export enum AppBranchTypeEnum {
  MAIN = 1,
  NORMAL = 0,
}

/** 子应用容器 ID 前缀 */
export const MICRO_APP_CONTAINER_PREFIX = 'micro-app-container-'

/** 默认子应用 qiankun 配置 */
export const DEFAULT_MICRO_APP_CONFIG = {
  strictStyleIsolation: false,
  experimentalStyleIsolation: true,
  prefetch: true,
  sandbox: {
    strictStyleIsolation: false,
    experimentalStyleIsolation: true,
  },
}
```

- [ ] **Step 2: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: 出现引用 `LOAD_ERROR` / `UNLOADED` / `getDevMicroAppEntry` / `DEV_MICRO_APP_ENTRY_MAP` 等已删除符号的报错。**这些报错是预期的**，将由 T3 / T9 / T10 修复；记录报错文件清单。

- [ ] **Step 3: 检查点**

确认要继续：列出 Step 2 的报错文件清单贴出来，停下让用户决定是否继续到 T2。

---

## Task 2: 新建 URL 提取工具

**Files:**
- Create: `main/siview-center/src/plugins/micro-frontend/url-utils.ts`

**Interfaces:**
- Consumes: nothing
- Produces:
  - `extractEntryUrl(rawUrl: string): string | null` — 把后端给的 URL 转成 qiankun 能用的 entry（取 `protocol://host/`），无法解析返回 null。
  - 该函数是后续 T3 / T4 删除 store / config 中两份重复 URL 处理逻辑的统一替代。

- [ ] **Step 1: 创建 `main/siview-center/src/plugins/micro-frontend/url-utils.ts`**

```ts
/**
 * 子应用 entry URL 提取工具
 *
 * qiankun 的 entry 必须是 HTML 入口（不是某个具体路由路径）。
 * 后端给的 URL 可能是完整 URL，也可能带路径前缀。统一规则：
 *   1. 完整 URL（含协议）→ 取 `${protocol}//${host}/`
 *   2. 相对路径（`/...`）→ 拼当前 origin
 *   3. 其他格式 → 返回 null
 *
 * 不做"开发/生产"分支，不做硬编码端口映射。
 *
 * @module plugins/micro-frontend/url-utils
 */

/**
 * 提取 qiankun 可用的 entry URL
 * @param rawUrl 后端返回的原始 URL
 * @returns 形如 `http://host:port/` 的 entry，或 null
 */
export function extractEntryUrl(rawUrl: string | undefined | null): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null

  // 完整 URL
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    try {
      const u = new URL(rawUrl)
      return `${u.protocol}//${u.host}/`
    } catch {
      return null
    }
  }

  // 相对路径
  if (rawUrl.startsWith('/')) {
    const origin = window.location.origin
    return `${origin}/`
  }

  return null
}
```

- [ ] **Step 2: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: 与 T1 Step 2 同样的报错集合（不变多）。

- [ ] **Step 3: 检查点**

停下让用户复核。

---

## Task 3: 重构 microApp store

**Files:**
- Modify: `main/siview-center/src/store/modules/microApp.ts`（完全重写）
- Modify: `main/siview-center/src/hooks/micro-app/useMicroApp.ts`（删除 `getAppEntry`）

**Interfaces:**
- Consumes: `MicroAppLoadStatusEnum`（T1）
- Produces：
  - state: `childApps`、`activeAppKey`、`appLoadStatus`、`appRegisteredEntry`、`cancelLoadTimer`
  - getters: `getChildApps`、`getActiveApp`、`getActiveAppKey`、`isBaseApp`、`getAppLoadStatus(appKey)`、`getRegisteredEntry(appKey)`、`getLoadedApps`
  - actions: `setChildApps`、`addChildApp`、`removeChildApp`、`setActiveApp`、`setAppLoadStatus`、`setRegisteredEntry`、`clearRegisteredEntry`、`setCancelLoadTimer`、`clearCancelLoadTimer`、`clear`
  - 删除：`appEntryMap`、`buildEntryMap`、`updateAppEntry`、`initializing`/`setInitializing`/`isInitializing`、`cancelLoad`、内部的 `extractEntryUrl`/`isDevServerUrl`/`isDevEnvironment`

- [ ] **Step 1: 用以下完整内容替换 `main/siview-center/src/store/modules/microApp.ts`**

```ts
import type { App } from '/#/type/system/app'
import { defineStore } from 'pinia'
import { store } from '@/store'
import { MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'
import { AppKeyEnum } from '@/enums'

/** 子应用全局状态 */
export interface IMicroAppState {
  /** 用户拥有的子应用列表（来自 getUserApps） */
  childApps: App[]
  /** 当前激活的子应用 appKey（基座路由 = ''） */
  activeAppKey: string
  /** 各 appKey 的加载状态 */
  appLoadStatus: Record<string, MicroAppLoadStatusEnum>
  /** 各 appKey 当前在 qiankun 中已注册使用的 entry url（唯一性键的另一半） */
  appRegisteredEntry: Record<string, string>
  /** 全局单一加载超时计时器（同一时刻至多一个 LOADING） */
  cancelLoadTimer: ReturnType<typeof setTimeout> | null
}

export const useMicroAppStore = defineStore({
  id: 'micro-app',
  state: (): IMicroAppState => ({
    childApps: [],
    activeAppKey: '',
    appLoadStatus: {},
    appRegisteredEntry: {},
    cancelLoadTimer: null,
  }),
  getters: {
    getChildApps(): App[] {
      return this.childApps
    },
    getActiveApp(): App | undefined {
      return this.childApps.find(a => a.appKey === this.activeAppKey)
    },
    getActiveAppKey(): string {
      return this.activeAppKey
    },
    isBaseApp(): boolean {
      return this.activeAppKey === '' || this.activeAppKey === AppKeyEnum.SIVIEW_BASE
    },
    /** 函数式 getter：getAppLoadStatus(appKey) */
    getAppLoadStatus(): (appKey: string) => MicroAppLoadStatusEnum {
      return (appKey: string) =>
        this.appLoadStatus[appKey] || MicroAppLoadStatusEnum.NOT_LOADED
    },
    /** 函数式 getter：getRegisteredEntry(appKey) */
    getRegisteredEntry(): (appKey: string) => string | undefined {
      return (appKey: string) => this.appRegisteredEntry[appKey]
    },
    getLoadedApps(): App[] {
      return this.childApps.filter(
        a => this.appLoadStatus[a.appKey] === MicroAppLoadStatusEnum.LOADED,
      )
    },
  },
  actions: {
    setChildApps(apps: App[]) {
      this.childApps = apps
    },
    addChildApp(app: App) {
      if (!this.childApps.some(a => a.appKey === app.appKey)) {
        this.childApps.push(app)
      }
    },
    removeChildApp(appKey: string) {
      const idx = this.childApps.findIndex(a => a.appKey === appKey)
      if (idx > -1) {
        this.childApps.splice(idx, 1)
        delete this.appLoadStatus[appKey]
        delete this.appRegisteredEntry[appKey]
        if (this.activeAppKey === appKey) this.activeAppKey = ''
      }
    },
    setActiveApp(appKey: string) {
      this.activeAppKey = appKey
    },
    setAppLoadStatus(appKey: string, status: MicroAppLoadStatusEnum) {
      this.appLoadStatus[appKey] = status
    },
    setRegisteredEntry(appKey: string, entry: string) {
      this.appRegisteredEntry[appKey] = entry
    },
    clearRegisteredEntry(appKey: string) {
      delete this.appRegisteredEntry[appKey]
    },
    /** 设置（替换）超时计时器；旧计时器自动清理 */
    setCancelLoadTimer(timer: ReturnType<typeof setTimeout> | null) {
      if (this.cancelLoadTimer) clearTimeout(this.cancelLoadTimer)
      this.cancelLoadTimer = timer
    },
    clearCancelLoadTimer() {
      if (this.cancelLoadTimer) {
        clearTimeout(this.cancelLoadTimer)
        this.cancelLoadTimer = null
      }
    },
    /** 清空所有状态（用户登出时调用） */
    clear() {
      this.clearCancelLoadTimer()
      this.childApps = []
      this.activeAppKey = ''
      this.appLoadStatus = {}
      this.appRegisteredEntry = {}
    },
  },
})

/** 组合式外部入口（store 还未注入 app 时使用） */
export function useMicroAppStoreWithOut() {
  return useMicroAppStore(store)
}
```

- [ ] **Step 2: 修改 `main/siview-center/src/hooks/micro-app/useMicroApp.ts` — 删除 `getAppEntry`**

把 `useMicroApp` 函数体内的 `getAppEntry` 函数和 return 对象里的 `getAppEntry` 同时删掉。其它函数保留不动。修改后的文件：

```ts
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'
import type { App } from '/#/type/system/app'

/**
 * 子应用操作 Hook（只读 + 简单写）
 * 复杂的加载/错误处理走 microAppService
 */
export function useMicroApp() {
  const microAppStore = useMicroAppStoreWithOut()

  function getChildApps(): App[] {
    return microAppStore.getChildApps
  }
  function getActiveApp(): App | undefined {
    return microAppStore.getActiveApp
  }
  function getActiveAppKey(): string {
    return microAppStore.getActiveAppKey
  }
  function isBaseApp(): boolean {
    return microAppStore.isBaseApp
  }
  function getAppLoadStatus(appKey: string): MicroAppLoadStatusEnum {
    return microAppStore.getAppLoadStatus(appKey)
  }
  function setActiveApp(appKey: string): void {
    microAppStore.setActiveApp(appKey)
  }
  function setAppLoadStatus(appKey: string, status: MicroAppLoadStatusEnum): void {
    microAppStore.setAppLoadStatus(appKey, status)
  }
  function isAppLoaded(appKey: string): boolean {
    return getAppLoadStatus(appKey) === MicroAppLoadStatusEnum.LOADED
  }
  function isAppLoading(appKey: string): boolean {
    return getAppLoadStatus(appKey) === MicroAppLoadStatusEnum.LOADING
  }
  function clearMicroApps(): void {
    microAppStore.clear()
  }

  return {
    getChildApps,
    getActiveApp,
    getActiveAppKey,
    isBaseApp,
    getAppLoadStatus,
    setActiveApp,
    setAppLoadStatus,
    isAppLoaded,
    isAppLoading,
    clearMicroApps,
  }
}
```

- [ ] **Step 3: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: 仍然有报错（来自 registerApps.ts、guard、AppCard、MicroAppContainer 等），但 store 自身、useMicroApp 无报错。继续。

- [ ] **Step 4: 检查点**

停下让用户复核。

---

## Task 4: 新建 microAppService.ts + 精简 config.ts

**Files:**
- Create: `main/siview-center/src/plugins/micro-frontend/microAppService.ts`
- Modify: `main/siview-center/src/plugins/micro-frontend/config.ts`（删 URL 处理与配置构建逻辑搬到 service，仅保留 token 与 props 构建）

**Interfaces:**
- Consumes: `MicroAppLoadStatusEnum`、`MicroAppLoadFailReasonEnum`、`MICRO_APP_CONTAINER_PREFIX`、`DEFAULT_MICRO_APP_CONFIG`（T1）；`extractEntryUrl`（T2）；store actions（T3）；qiankun 的 `registerMicroApps` 与 `unloadApplication`；`useUserStore`、`useMicroAppStoreWithOut`、`getBaseToken`、`requestAppToken/getAppToken/saveAppToken/hasAppToken`（已存在）；`microAppSetting.loadTimeout`（已存在）；`AppKeyEnum`、`buildBaseAppPath`、`BaseAppRouteEnum`、`extractChildAppKey`、`DEFAULT_ROUTE_AFTER_LOGIN`（已存在）。
- Produces:
  - `microAppService.loadOnClick({ appKey, entryUrl, targetSubPath? }): Promise<void>`
  - `microAppService.bootstrapFromUrl(toPath: string): Promise<void>`
  - `microAppService.handleLoadError(appKey: string, reason: string): void`
  - `microAppService.unmountIfActive(appKey: string): Promise<void>`
  - `microAppService.setLastRoute(route: RouteLocationNormalized | null): void`
  - `microAppService.setRouter(router: Router): void`
  - `microAppService.attachGlobalErrorHandler(): void`（registerApps 调一次）
  - 从 config.ts 导出：`ensureAppToken(appKey)`、`buildMicroAppProps(app, baseToken, appToken)`

- [ ] **Step 1: 创建 `main/siview-center/src/plugins/micro-frontend/microAppService.ts`**

```ts
/**
 * 微前端核心服务（基座侧）
 *
 * 单一入口管理 qiankun 子应用的注册、加载、卸载、错误处理。
 * 流程详见 docs/superpowers/specs/2026-06-19-microfrontend-loading-design.md
 *
 * @module plugins/micro-frontend/microAppService
 */

import {
  registerMicroApps,
  unloadApplication,
  addGlobalUncaughtErrorHandler,
} from 'qiankun'
import type { RouteLocationNormalized, Router } from 'vue-router'
import type { App as AppType } from '/#/type/system/app'
import {
  MicroAppLoadStatusEnum,
  MicroAppLoadFailReasonEnum,
  MICRO_APP_CONTAINER_PREFIX,
} from '@/enums/micro-app-enums'
import {
  AppKeyEnum,
  DEFAULT_ROUTE_AFTER_LOGIN,
  BaseAppRouteEnum,
  buildBaseAppPath,
  extractChildAppKey,
} from '@/enums'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { useUserStoreWithOut } from '@/store/modules/user'
import microAppSetting from '@/settings/microAppSetting'
import { extractEntryUrl } from './url-utils'
import { ensureAppToken, buildMicroAppProps } from './config'

const BASE_PATH = `/${AppKeyEnum.SIVIEW_BASE}`

/** 同一时刻至多一个加载流程 */
let inFlightAppKey: string | null = null

/** 守卫共享：上一个路由（用于错误回退） */
let lastRoute: RouteLocationNormalized | null = null

/** 路由实例（由 main.ts 注入） */
let routerInstance: Router | null = null

/** 通过 store 操作，避免直接持引用 */
function store() {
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
// 注册 / 替换
// ============================================================

/**
 * 唯一性注册：
 *  - 已注册且 entry 一致 → 跳过
 *  - 已注册但 entry 不同 → unloadApplication 后重新注册
 *  - 未注册 → 直接注册
 */
async function registerOrReplace(
  appKey: string,
  entryUrl: string,
  props: Record<string, any>,
): Promise<void> {
  const s = store()
  const registered = s.getRegisteredEntry(appKey)

  if (registered === entryUrl) {
    console.log(`[microAppService] ${appKey} 已注册且 entry 一致，跳过`)
    return
  }

  if (registered && registered !== entryUrl) {
    console.log(
      `[microAppService] ${appKey} entry 变更 ${registered} → ${entryUrl}，先 unloadApplication`,
    )
    try {
      await unloadApplication(appKey, { waitForPromiseResolve: false })
    } catch (e) {
      console.warn('[microAppService] unloadApplication 失败（忽略）:', e)
    }
    s.clearRegisteredEntry(appKey)
    clearContainer(appKey)
  }

  const activeRule = (loc: Location) =>
    loc.pathname.startsWith(`${BASE_PATH}/${appKey}`)

  registerMicroApps([
    {
      name: appKey,
      entry: entryUrl,
      container: `#${MICRO_APP_CONTAINER_PREFIX}${appKey}`,
      activeRule,
      props,
    },
  ])

  s.setRegisteredEntry(appKey, entryUrl)
  console.log(`[microAppService] ${appKey} 注册完成 entry=${entryUrl}`)
}

function clearContainer(appKey: string) {
  const el = document.getElementById(`${MICRO_APP_CONTAINER_PREFIX}${appKey}`)
  if (el) el.replaceChildren()
}

// ============================================================
// 计时器
// ============================================================

function startTimeoutTimer(appKey: string) {
  const s = store()
  s.clearCancelLoadTimer()
  const timer = setTimeout(() => {
    handleLoadError(appKey, MicroAppLoadFailReasonEnum.TIMEOUT)
  }, microAppSetting.loadTimeout)
  s.setCancelLoadTimer(timer)
}

function clearTimeoutTimer() {
  store().clearCancelLoadTimer()
}

// ============================================================
// 入口：点击卡片
// ============================================================

export interface LoadOnClickParams {
  appKey: string
  /** 后端给的原始分支 url，service 内部统一调 extractEntryUrl */
  rawBranchUrl: string
  /** 子应用进入后的子路径，缺省 '/' */
  targetSubPath?: string
}

export async function loadOnClick(params: LoadOnClickParams): Promise<void> {
  const { appKey, rawBranchUrl, targetSubPath = '/' } = params

  // 1. 并发保护
  if (inFlightAppKey) {
    window.$message?.info('正在加载子应用中，请稍候…')
    return
  }

  // 2. URL 提取
  const entryUrl = extractEntryUrl(rawBranchUrl)
  if (!entryUrl) {
    window.$message?.error(`子应用 ${appKey} 入口地址无效`)
    return
  }

  // 3. 找到 app 对象
  const userStore = useUserStoreWithOut()
  const app = userStore.getUserApps.find(a => a.appKey === appKey)
  if (!app) {
    window.$message?.error(`未找到子应用 ${appKey}`)
    return
  }

  inFlightAppKey = appKey
  const s = store()
  s.setActiveApp(appKey)
  s.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.LOADING)
  window.$loadingBar?.start()
  startTimeoutTimer(appKey)

  try {
    // 4. token + props
    const baseToken = (await import('@/utils/token-storage')).getBaseToken()
    const appToken = await ensureAppToken(appKey)
    const props = buildMicroAppProps(app, baseToken, appToken)

    // 5. 注册或替换
    await registerOrReplace(appKey, entryUrl, props)

    // 6. 路由跳转（防 same-path no-op）
    if (!routerInstance) throw new Error('router 未初始化')
    const targetPath = `${BASE_PATH}/${appKey}${
      targetSubPath.startsWith('/') ? targetSubPath : '/' + targetSubPath
    }`
    if (routerInstance.currentRoute.value.path === targetPath) {
      await routerInstance.replace(buildBaseAppPath(BaseAppRouteEnum.APP_CARD))
    }
    await routerInstance.push(targetPath)
    // 后续 afterMount → 状态变 LOADED；inFlightAppKey 在 afterMount 钩子里清
  } catch (err: any) {
    console.error('[microAppService] loadOnClick 失败:', err)
    handleLoadError(appKey, err?.message || MicroAppLoadFailReasonEnum.UNKNOWN)
  }
}

// ============================================================
// 入口：浏览器刷新引导
// ============================================================

export async function bootstrapFromUrl(toPath: string): Promise<void> {
  const appKey = extractChildAppKey(toPath)
  if (!appKey || appKey === AppKeyEnum.SIVIEW_BASE) return

  if (inFlightAppKey) return // 已经有流程在跑
  const userStore = useUserStoreWithOut()
  const app = userStore.getUserApps.find(a => a.appKey === appKey)
  if (!app) return

  const branch = app.branches?.[0]
  const entryUrl = extractEntryUrl(branch?.url || null)
  if (!entryUrl) {
    window.$message?.error(`子应用 ${appKey} 入口地址无效`)
    return
  }

  inFlightAppKey = appKey
  const s = store()
  s.setActiveApp(appKey)
  s.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.LOADING)
  window.$loadingBar?.start()
  startTimeoutTimer(appKey)

  try {
    const baseToken = (await import('@/utils/token-storage')).getBaseToken()
    const appToken = await ensureAppToken(appKey)
    const props = buildMicroAppProps(app, baseToken, appToken)
    await registerOrReplace(appKey, entryUrl, props)
    // 不调 router.push —— 当前 URL 已是子应用路径，qiankun activeRule 会自动匹配
  } catch (err: any) {
    console.error('[microAppService] bootstrapFromUrl 失败:', err)
    handleLoadError(appKey, err?.message || MicroAppLoadFailReasonEnum.UNKNOWN)
  }
}

// ============================================================
// 错误处理（幂等）
// ============================================================

export function handleLoadError(appKey: string, reason: string): void {
  const s = store()
  // 幂等：只有处于 LOADING 才处理
  if (s.getAppLoadStatus(appKey) !== MicroAppLoadStatusEnum.LOADING) {
    return
  }

  console.error(`[microAppService] ${appKey} 加载失败：${reason}`)

  clearTimeoutTimer()
  s.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.NOT_LOADED)

  // 关键修复：从 qiankun 内部 appsMap 真正剔除该应用
  unloadApplication(appKey, { waitForPromiseResolve: false }).catch(() => {})
  s.clearRegisteredEntry(appKey)
  clearContainer(appKey)

  if (s.getActiveAppKey === appKey) s.setActiveApp('')

  window.$loadingBar?.error()
  window.$message?.error(`子应用 ${appKey} ${reason}`)

  // 路由保护：若当前 URL 处于失败子应用的路径，replace 回 fallback
  if (routerInstance) {
    const currentPath = routerInstance.currentRoute.value.path
    if (extractChildAppKey(currentPath) === appKey) {
      const fallback =
        lastRoute && extractChildAppKey(lastRoute.path) !== appKey
          ? lastRoute.path
          : DEFAULT_ROUTE_AFTER_LOGIN
      routerInstance.replace(fallback).catch(() => {
        window.location.href = DEFAULT_ROUTE_AFTER_LOGIN
      })
    }
  }

  inFlightAppKey = null
}

// ============================================================
// 卸载（外部触发，例如登出）
// ============================================================

export async function unmountIfActive(appKey: string): Promise<void> {
  const s = store()
  try {
    await unloadApplication(appKey, { waitForPromiseResolve: false })
  } catch (e) {
    console.warn('[microAppService] unmountIfActive 失败（忽略）:', e)
  }
  s.clearRegisteredEntry(appKey)
  s.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.NOT_LOADED)
  if (s.getActiveAppKey === appKey) s.setActiveApp('')
  clearContainer(appKey)
  if (inFlightAppKey === appKey) inFlightAppKey = null
}

// ============================================================
// afterMount 钩子收尾（供 lifecycle 调）
// ============================================================

/** lifecycle.afterMount 调；清理 inFlight 标记 */
export function notifyMounted(appKey: string): void {
  if (inFlightAppKey === appKey) inFlightAppKey = null
}

// ============================================================
// 全局错误处理（在 registerApps.ts 注册一次）
// ============================================================

export function attachGlobalErrorHandler(): void {
  addGlobalUncaughtErrorHandler(err => {
    const msg = (err as any)?.message || String(err)
    console.error('[qiankun] 未捕获错误:', msg)

    const appKey =
      (err as any)?.appName ||
      (err as any)?.appKey ||
      (msg.match(/application\s['"]([^'"]+)['"]/i)?.[1] ?? '') ||
      store().getActiveAppKey

    if (!appKey) {
      window.$message?.error('子应用加载失败')
      return
    }

    const reason = msg.includes('appKey')
      ? MicroAppLoadFailReasonEnum.APP_KEY_MISMATCH
      : msg.includes('Failed to fetch') || msg.includes('fetch')
        ? MicroAppLoadFailReasonEnum.FETCH_FAILED
        : MicroAppLoadFailReasonEnum.RUNTIME_ERROR

    handleLoadError(appKey, reason)
  })
}
```

- [ ] **Step 2: 用以下完整内容替换 `main/siview-center/src/plugins/micro-frontend/config.ts`**

```ts
/**
 * 子应用 props 与 token 构建工具
 * URL 处理已迁出到 url-utils.ts，注册流程迁出到 microAppService.ts
 */

import type { App } from '/#/type/system/app'
import { AppKeyEnum, DEFAULT_ROUTE_AFTER_LOGIN, BaseAppRouteEnum, buildBaseAppPath } from '@/enums'
import { DEFAULT_MICRO_APP_CONFIG } from '@/enums/micro-app-enums'
import { useUserStore } from '@/store/modules/user'
import {
  getAppToken as readAppToken,
  hasAppToken,
  saveAppToken,
} from '@/utils/token-storage'
import { getAppToken as requestAppToken } from '@/api/system/token'

/** 基座应用标识（向后兼容导出） */
export const BASE_APP_KEY = AppKeyEnum.SIVIEW_BASE

/**
 * 按需获取子应用 appToken：localStorage 命中直接返回，否则用 baseToken 请求
 */
export async function ensureAppToken(appKey: string): Promise<string> {
  if (hasAppToken(appKey)) return readAppToken(appKey)

  try {
    const resp = await requestAppToken({ appKey })
    if (resp?.success && resp.data?.accessToken) {
      const { accessToken, expiresIn } = resp.data
      saveAppToken(appKey, accessToken, expiresIn)
      return accessToken
    }
    console.warn('[config] appToken 请求失败:', resp)
  } catch (e) {
    console.error('[config] appToken 请求异常:', e)
  }
  return ''
}

/**
 * 构建传给子应用的 props（不含容器、entry —— 那两个由 service 拼接）
 */
export function buildMicroAppProps(
  app: App,
  baseToken: string,
  appToken: string,
): Record<string, any> {
  return {
    ...DEFAULT_MICRO_APP_CONFIG,
    appInfo: app,
    appName: app.appName,
    baseToken,
    appToken,
    userInfo: useUserStore().getUserInfo,
    requestUserInfo: async () => useUserStore().requestUserInfo(),
    getIsDark: () => !document.documentElement.classList.contains('light'),
    onThemeChange: (isDark: boolean) => {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
      const html = document.documentElement
      if (isDark) html.classList.remove('light')
      else html.classList.add('light')
      window.dispatchEvent(
        new CustomEvent('base-app:theme-change', { detail: { isDark } }),
      )
    },
    goToHomePage: () => {
      window.$baseRouter?.push(DEFAULT_ROUTE_AFTER_LOGIN)
    },
    goToProfile: () => {
      window.$baseRouter?.push(buildBaseAppPath(BaseAppRouteEnum.PROFILE))
    },
    logout: async () => {
      await useUserStore().logout()
    },
  }
}
```

- [ ] **Step 3: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: 来自 `registerApps.ts`（仍引用旧 `buildMicroAppConfig`）、`microAppGuard.ts`、`MicroAppContainer.vue`、`BaseLayout.vue`、`AppCard/index.vue` 的报错；service / config / store / enums / url-utils 自身无报错。继续。

- [ ] **Step 4: 检查点**

停下让用户复核 service 的关键路径（`registerOrReplace`、`handleLoadError`、`bootstrapFromUrl`）。

---

## Task 5: 简化 lifecycle.ts

**Files:**
- Modify: `main/siview-center/src/plugins/micro-frontend/lifecycle.ts`

**Interfaces:**
- Consumes: `MicroAppLoadStatusEnum`、`MICRO_APP_CONTAINER_PREFIX`（T1）；`store.setAppLoadStatus`、`store.clearRegisteredEntry`、`store.clearCancelLoadTimer`（T3）；`microAppService.notifyMounted`（T4）
- Produces: `createLifecycleHooks(): FrameworkLifeCycles<ObjectType>`（保持原签名）

- [ ] **Step 1: 用以下完整内容替换 `main/siview-center/src/plugins/micro-frontend/lifecycle.ts`**

```ts
import type { App as VueApp } from 'vue'
import type { FrameworkLifeCycles, LoadableApp, ObjectType } from 'qiankun'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'
import { notifyMounted } from './microAppService'

/**
 * qiankun 生命周期钩子
 * - afterMount：状态置 LOADED、清计时器、通知 service
 * - afterUnmount：状态置 NOT_LOADED、清掉已注册 entry
 * 错误统一由 service.handleLoadError 处理（被 service 内部 / 全局 errorHandler 调用）
 */
export function createLifecycleHooks(_vueApp?: VueApp): FrameworkLifeCycles<ObjectType> {
  const s = useMicroAppStoreWithOut()

  return {
    afterMount: [
      (app: LoadableApp<ObjectType>) => {
        const appKey = (app.props as any)?.appInfo?.appKey || app.name
        console.log(`[lifecycle] afterMount: ${appKey}`)
        s.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.LOADED)
        s.clearCancelLoadTimer()
        notifyMounted(appKey)
        window.$loadingBar?.finish()
        return Promise.resolve()
      },
    ],
    afterUnmount: [
      (app: LoadableApp<ObjectType>) => {
        const appKey = (app.props as any)?.appInfo?.appKey || app.name
        console.log(`[lifecycle] afterUnmount: ${appKey}`)
        s.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.NOT_LOADED)
        s.clearRegisteredEntry(appKey)
        return Promise.resolve()
      },
    ],
  } as FrameworkLifeCycles<ObjectType>
}
```

- [ ] **Step 2: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: lifecycle 自身无报错。其它文件待 T6+ 修。

- [ ] **Step 3: 检查点**

---

## Task 6: registerApps.ts 瘦身

**Files:**
- Modify: `main/siview-center/src/plugins/micro-frontend/registerApps.ts`（完全重写为薄壳）

**Interfaces:**
- Consumes: `qiankun.start`；`createLifecycleHooks`（T5）；`microAppService.attachGlobalErrorHandler`、`microAppService.setRouter`（T4）
- Produces:
  - `startQiankun(options?): Promise<boolean>` — 单次启动 qiankun
  - `setupMicroApp(vueApp, router): void` — 在 main.ts 中调一次，挂全局错误回调、注入 router、注册 lifecycle 给 qiankun（qiankun 内部 lifecycle 注册需在 registerMicroApps 调用时一并传入；service.registerOrReplace 内已用 `registerMicroApps([...])` 但当前没传 lifecycle —— 需要在 service 内部改用 `registerMicroApps(apps, lifecycle)` 形式 OR 用 `addLifeCycles`）

> **实施提示**：qiankun 提供 `addGlobalUncaughtErrorHandler`，全局生命周期钩子可通过 `registerMicroApps(apps, lifeCycles)` 第二参数传入。我们让 service.registerOrReplace 不传 lifecycle，而用 qiankun 暴露的 `addGlobalUncaughtErrorHandler` 配合 `registerMicroApps([...], globalLifeCycles)`。最简实现：把 globalLifeCycles 暴露成模块级变量，在每次 `registerMicroApps` 时一并传入。

> 修正：service.registerOrReplace 中 `registerMicroApps([cfg])` 调用补一个 lifecycle 第二参数。已在 T4 给出的代码里没写 —— 此 Task 内同时打补丁。

- [ ] **Step 1: 用以下完整内容替换 `main/siview-center/src/plugins/micro-frontend/registerApps.ts`**

```ts
/**
 * qiankun 启动壳 + 装配
 *
 * 仅负责：启动 qiankun、注入路由、挂全局错误处理、暴露生命周期钩子供 service 注册时使用。
 * 业务逻辑（注册/卸载/错误恢复）在 microAppService.ts。
 */

import type { App as VueApp } from 'vue'
import type { Router } from 'vue-router'
import type { FrameworkLifeCycles, ObjectType } from 'qiankun'
import { createLifecycleHooks } from './lifecycle'
import {
  attachGlobalErrorHandler,
  setRouter,
} from './microAppService'

/** 模块级生命周期钩子缓存，service.registerOrReplace 注册时使用 */
let _lifecycleHooks: FrameworkLifeCycles<ObjectType> | null = null

export function getLifecycleHooks(): FrameworkLifeCycles<ObjectType> | null {
  return _lifecycleHooks
}

/**
 * 主入口：在 main.ts 中调用一次
 */
export function setupMicroApp(vueApp: VueApp, router: Router): void {
  _lifecycleHooks = createLifecycleHooks(vueApp)
  setRouter(router)
  attachGlobalErrorHandler()
}

/**
 * 启动 qiankun（仅一次）
 */
export async function startQiankun(options?: {
  prefetch?: boolean | 'all' | string[]
  strictStyleIsolation?: boolean
  experimentalStyleIsolation?: boolean
}): Promise<boolean> {
  if ((window as any).__QIANKUN_STARTED__) {
    console.log('[microFrontend] qiankun 已启动，跳过')
    return false
  }
  const { start } = await import('qiankun')
  start({
    prefetch: false,
    strictStyleIsolation: false,
    experimentalStyleIsolation: false,
    ...options,
  })
  ;(window as any).__QIANKUN_STARTED__ = true
  console.log('[microFrontend] qiankun 已启动')
  return true
}
```

- [ ] **Step 2: 在 `microAppService.ts` 的 `registerOrReplace` 中传入 lifecycle**

打开 `main/siview-center/src/plugins/micro-frontend/microAppService.ts`，找到 `registerOrReplace` 函数中调 `registerMicroApps` 的位置，把：

```ts
  registerMicroApps([
    {
      name: appKey,
      entry: entryUrl,
      container: `#${MICRO_APP_CONTAINER_PREFIX}${appKey}`,
      activeRule,
      props,
    },
  ])
```

替换为：

```ts
  // 引入 lifecycle hooks（registerApps 模块负责创建并暴露）
  const { getLifecycleHooks } = await import('./registerApps')
  const lifecycleHooks = getLifecycleHooks() || undefined
  registerMicroApps(
    [
      {
        name: appKey,
        entry: entryUrl,
        container: `#${MICRO_APP_CONTAINER_PREFIX}${appKey}`,
        activeRule,
        props,
      },
    ],
    lifecycleHooks,
  )
```

- [ ] **Step 3: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: registerApps 与 service 自身无报错；剩余报错来自 guard / AppCard / MicroAppContainer / BaseLayout。

- [ ] **Step 4: 全局搜索旧 export 是否仍被引用**

Run（每一项都要跑）：
```
cd main/siview-center && grep -rn "from '@/plugins/micro-frontend/registerApps'" src
cd main/siview-center && grep -rn "registerChildApps\|registerSingleMicroApp\|enterBranchMicroApp\|clearMicroApp\|clearAllMicroApps\|unloadMicroApp\|unloadAllMicroApps\|resetMicroAppState\|resetMicroAppCommonState\|setRouterInstance" src
```
Expected: 第二条命令应该有命中（来自 AppCard / guard 等待修改的文件），逐一记录到 T7 / T8 修复清单。**第一条命令**命中处只能是已迁移到新 export（`startQiankun`、`setupMicroApp`、`getLifecycleHooks`）；如果命中其它符号，这是 T7/T8 要修的。

- [ ] **Step 5: 检查点**

停下让用户复核 registerApps 的瘦身结果与命中清单。

---

## Task 7: 重写 microAppGuard.ts

**Files:**
- Modify: `main/siview-center/src/router/guards/microAppGuard.ts`

**Interfaces:**
- Consumes: `microAppService.setLastRoute`、`microAppService.bootstrapFromUrl`、`microAppService.handleLoadError`（T4）；`useMicroAppStoreWithOut`、`useUserStoreWithOut`、`extractChildAppKey`、`AppKeyEnum`、`MicroAppLoadStatusEnum`、`MicroAppLoadFailReasonEnum`
- Produces: `createMicroAppGuard(router: Router): void`、`handleLoadError(...)` 旧函数**整段删除**（外部已无调用）

- [ ] **Step 1: 用以下完整内容替换 `main/siview-center/src/router/guards/microAppGuard.ts`**

```ts
import type { Router, RouteLocationNormalized } from 'vue-router'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { useUserStoreWithOut } from '@/store/modules/user'
import {
  MicroAppLoadStatusEnum,
  MicroAppLoadFailReasonEnum,
} from '@/enums/micro-app-enums'
import { AppKeyEnum, extractChildAppKey } from '@/enums'
import {
  setLastRoute,
  bootstrapFromUrl,
  handleLoadError,
} from '@/plugins/micro-frontend/microAppService'

/**
 * 子应用路由守卫
 * 职责：识别 appKey、设置激活、刷新场景引导加载、用户后退取消
 * 计时器、qiankun 调用都在 service 内部
 */
export function createMicroAppGuard(router: Router): void {
  const microAppStore = useMicroAppStoreWithOut()
  const userStore = useUserStoreWithOut()

  // 浏览器后退：若正处于 LOADING，视作用户取消
  window.addEventListener('popstate', () => {
    const activeAppKey = microAppStore.getActiveAppKey
    if (
      activeAppKey &&
      microAppStore.getAppLoadStatus(activeAppKey) === MicroAppLoadStatusEnum.LOADING
    ) {
      handleLoadError(activeAppKey, MicroAppLoadFailReasonEnum.USER_CANCELED)
    }
  })

  router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized) => {
    setLastRoute(from)

    const potentialAppKey = extractChildAppKey(to.path)

    if (!potentialAppKey || potentialAppKey === AppKeyEnum.SIVIEW_BASE) {
      microAppStore.setActiveApp('')
      return true
    }

    const isUserOwnedApp = userStore.getUserApps.some(a => a.appKey === potentialAppKey)
    if (!isUserOwnedApp) {
      microAppStore.setActiveApp('')
      return true
    }

    microAppStore.setActiveApp(potentialAppKey)

    // 刷新场景：URL 已是子应用路径，但 store 中没有注册过 → 引导加载
    const status = microAppStore.getAppLoadStatus(potentialAppKey)
    const isRegistered = !!microAppStore.getRegisteredEntry(potentialAppKey)

    if (!isRegistered && status !== MicroAppLoadStatusEnum.LOADING) {
      // service 内部会设 LOADING、启计时器；不 await 防止挂住路由
      bootstrapFromUrl(to.path).catch(err => {
        console.error('[microAppGuard] bootstrapFromUrl 异常:', err)
      })
    }

    return true
  })
}
```

- [ ] **Step 2: 检查 router-guards.ts 中如何调用 guard**

Run: `cd main/siview-center && grep -rn "createMicroAppGuard\|microAppGuard" src/router`
Expected: 应该有一处在 `src/router/router-guards.ts` 或 `src/router/index.ts` 调 `createMicroAppGuard(router)`。如果调用接口签名不变，本步骤跳过；如果旧代码还引用了已删除的 `handleLoadError`，把那处引用也一并删掉。

- [ ] **Step 3: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: guard 自身无报错；剩余来自 AppCard / MicroAppContainer / BaseLayout。

- [ ] **Step 4: 检查点**

---

## Task 8: AppCard.enterBranch 接入 service

**Files:**
- Modify: `main/siview-center/src/views/app-card/index.vue`

**Interfaces:**
- Consumes: `microAppService.loadOnClick`（T4）
- Produces: 不变

- [ ] **Step 1: 在 `views/app-card/index.vue` 的 `<script setup>` 顶部，把这段 import**

```ts
import { registerSingleMicroApp, startQiankun, clearMicroApp } from '@/plugins/micro-frontend/registerApps'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { MicroAppLoadStatusEnum, AppBranchTypeEnum } from '@/enums/micro-app-enums'
```

替换为：

```ts
import { loadOnClick } from '@/plugins/micro-frontend/microAppService'
import { AppBranchTypeEnum } from '@/enums/micro-app-enums'
```

并删掉文件顶部仍存在的 `useMicroApp`、`useMicroAppStoreWithOut`、`buildChildAppPath` 等本次不再用到的 import（按 vue-tsc 报错提示移除）。

- [ ] **Step 2: 替换 `enterBranch` 函数**

把现有 `async function enterBranch(item: CardItem) {...}` 整段替换为：

```ts
async function enterBranch(item: CardItem) {
  if (!item.url) {
    window.$message?.warning(`分支 ${item.branchName} 缺少有效的入口地址`)
    return
  }
  await loadOnClick({
    appKey: item.appKey,
    rawBranchUrl: item.url,
    targetSubPath: '/project-card',
  })
}
```

- [ ] **Step 3: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: AppCard 自身无报错；剩余 MicroAppContainer / BaseLayout。

- [ ] **Step 4: 检查点**

---

## Task 9: MicroAppContainer.vue 清理

**Files:**
- Modify: `main/siview-center/src/views/micro-app/MicroAppContainer.vue`

**Interfaces:**
- Consumes: `MicroAppLoadStatusEnum`（T1，仅 LOADING/LOADED）；store getters；`getContainerId`（已有）
- Produces: 不变（同一个组件文件）

- [ ] **Step 1: 用以下完整内容替换 `MicroAppContainer.vue`**

```vue
<template>
  <div :id="containerId" class="micro-app-container">
    <!-- 非有效子应用时的占位 -->
    <div v-if="!isValidMicroApp" class="invalid-app-placeholder">
      <NResult
        status="warning"
        title="路由匹配异常"
        description="此路径不是有效的子应用路由，请刷新页面或返回首页。"
      >
        <template #footer>
          <NButton type="primary" @click="handleGoHome">返回首页</NButton>
        </template>
      </NResult>
    </div>

    <!-- 加载中蒙层 -->
    <div v-else-if="isLoading" class="loading-placeholder">
      <NSpin size="large">
        <template #description>
          <span>正在加载子应用 {{ appName }}...</span>
        </template>
      </NSpin>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { NSpin, NResult, NButton } from 'naive-ui'
import { useMicroAppRoute, useMicroApp } from '@/hooks/micro-app'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'
import { AppKeyEnum, DEFAULT_ROUTE_AFTER_LOGIN } from '@/enums'

const props = defineProps<{
  appKey?: string
  pathMatch?: string | string[]
}>()

const route = useRoute()
const microAppStore = useMicroAppStoreWithOut()
const { getContainerId, getAppInfo } = useMicroAppRoute()
const { getAppLoadStatus } = useMicroApp()

const currentAppKey = computed(() => {
  if (props.appKey) return props.appKey
  if (route.params.appKey) return route.params.appKey as string
  if (route.meta.appKey) return route.meta.appKey as string
  return ''
})

/** 有效子应用：用户拥有该 appKey 即视为有效 */
const isValidMicroApp = computed(() => {
  const appKey = currentAppKey.value
  if (!appKey || appKey === AppKeyEnum.SIVIEW_BASE) return false
  return microAppStore.getChildApps.some(a => a.appKey === appKey)
})

const containerId = computed(() => getContainerId(currentAppKey.value))
const appName = computed(() => getAppInfo(currentAppKey.value)?.appName || currentAppKey.value)

const isLoading = computed(() => {
  const status = getAppLoadStatus(currentAppKey.value)
  return status === MicroAppLoadStatusEnum.LOADING
})

function handleGoHome() {
  microAppStore.setActiveApp('')
  window.location.href = DEFAULT_ROUTE_AFTER_LOGIN
}
</script>

<style scoped>
.micro-app-container {
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 64px);
}
.loading-placeholder,
.invalid-app-placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: calc(100vh - 64px);
}
</style>
```

变更要点：
- 删除 `getDevMicroAppEntry`、`microAppStore.appEntryMap`、`MicroAppLoadStatusEnum.LOAD_ERROR` 引用
- `isValidMicroApp` 简化为"用户拥有的 appKey"
- `isError` / `errorPlaceholder` 整段删除（错误由 service 走 toast + 路由回退处理）
- `handleRetry` 整段删除（无需重试按钮，用户重新点卡片即可）

- [ ] **Step 2: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: 仅剩 BaseLayout 一处报错。

- [ ] **Step 3: 检查点**

---

## Task 10: BaseLayout.vue 清理

**Files:**
- Modify: `main/siview-center/src/layout/BaseLayout.vue`（仅修改对 `LOAD_ERROR` 的引用）

**Interfaces:**
- Consumes: `MicroAppLoadStatusEnum.LOADING`（T1）
- Produces: 不变

- [ ] **Step 1: 修改 `isShowingMicroApp` computed**

打开 `main/siview-center/src/layout/BaseLayout.vue`，找到（约 51-61 行）：

```ts
const isShowingMicroApp = computed(() => {
  const potentialAppKey = extractChildAppKey(route.path)
  if (!potentialAppKey) return false
  if (potentialAppKey === AppKeyEnum.SIVIEW_BASE) return false

  const isChildApp = userStore.getUserApps.some(app => app.appKey === potentialAppKey)
  if (!isChildApp) return false

  const loadStatus = microAppStore.getAppLoadStatus(potentialAppKey)
  return loadStatus !== MicroAppLoadStatusEnum.LOAD_ERROR
})
```

替换为：

```ts
const isShowingMicroApp = computed(() => {
  const potentialAppKey = extractChildAppKey(route.path)
  if (!potentialAppKey) return false
  if (potentialAppKey === AppKeyEnum.SIVIEW_BASE) return false
  return userStore.getUserApps.some(app => app.appKey === potentialAppKey)
})
```

- [ ] **Step 2: `isLoading` computed 收紧**

找到（约 80-85 行）：

```ts
const isLoading = computed(() => {
  const appKey = currentAppKey.value
  if (!appKey) return false
  const status = microAppStore.getAppLoadStatus(appKey)
  return status === MicroAppLoadStatusEnum.LOADING || status === MicroAppLoadStatusEnum.NOT_LOADED
})
```

替换为：

```ts
const isLoading = computed(() => {
  const appKey = currentAppKey.value
  if (!appKey) return false
  return microAppStore.getAppLoadStatus(appKey) === MicroAppLoadStatusEnum.LOADING
})
```

> 说明：之前把 NOT_LOADED 也算 isLoading 是为了刷新场景显示蒙层；现在 service.bootstrapFromUrl 在 guard 命中刷新场景时立即把状态置为 LOADING，所以不再需要 NOT_LOADED 兜底。

- [ ] **Step 3: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: **零错误**。如果还有报错，停下排查。

- [ ] **Step 4: 全量搜索 LOAD_ERROR / UNLOADED 残留**

Run: `cd main/siview-center && grep -rn "LOAD_ERROR\|MicroAppLoadStatusEnum.UNLOADED\|appEntryMap\|getDevMicroAppEntry\|DEV_MICRO_APP_PORT_MAP\|DEV_MICRO_APP_ENTRY_MAP" src`
Expected: 零命中。如有命中，逐一清理（多半是没改到的注释/死引用）。

- [ ] **Step 5: 检查点**

---

## Task 11: main.ts 装配 + userApps 就绪

**Files:**
- Modify: `main/siview-center/src/main.ts`

**Interfaces:**
- Consumes: `setupMicroApp`、`startQiankun`（T6）；`useUserStoreWithOut`
- Produces: 应用启动顺序保证刷新进入子应用 URL 时 userApps 已就绪

> **设计选择**：spec 第 6.2 给了两种实施策略 (a) main.ts 中 `await userStore.restoreFromStorage()` (b) guard 内动态等待。本计划选 **(b) 由 guard 触发的兜底等待**，避免改 main.ts 启动顺序影响登录页等场景。具体落点：在 `microAppGuard` 中，当命中子应用路径但 `userApps` 为空时 `await userStore.requestUserApps()`。

实际上 (b) 方案需要回到 T7 给 guard 加一段。我们在这里加。

- [ ] **Step 1: 在 `main/siview-center/src/main.ts` 中接入 `setupMicroApp`**

打开 `main/siview-center/src/main.ts`，在 `setupRouter(app)` 一行**之后**插入：

```ts
import router from './router'
import { setupMicroApp, startQiankun } from '@/plugins/micro-frontend/registerApps'

setupMicroApp(app, router)
startQiankun()
```

> 如果文件顶部已经从 `./router` 导入过 `router`（默认导出），复用即可，避免重复 import。检查 `setupRouter` 是否已挂载 router 到 app —— 是的（`router/index.ts:188-189`）。

- [ ] **Step 2: 在 guard 中补 userApps 兜底**

打开 `main/siview-center/src/router/guards/microAppGuard.ts`，在 `beforeEach` 中、`isUserOwnedApp` 判断**之前**插入：

```ts
    // userApps 还没就绪（首次刷新进入子应用路径） → 等待加载
    if (!userStore.getUserApps?.length) {
      try {
        await userStore.requestUserApps()
      } catch (e) {
        console.warn('[microAppGuard] requestUserApps 失败:', e)
      }
    }
```

完整的 `beforeEach` 结构应类似：

```ts
  router.beforeEach(async (to, from) => {
    setLastRoute(from)
    const potentialAppKey = extractChildAppKey(to.path)
    if (!potentialAppKey || potentialAppKey === AppKeyEnum.SIVIEW_BASE) {
      microAppStore.setActiveApp('')
      return true
    }

    if (!userStore.getUserApps?.length) {
      try { await userStore.requestUserApps() } catch (e) {
        console.warn('[microAppGuard] requestUserApps 失败:', e)
      }
    }

    const isUserOwnedApp = userStore.getUserApps.some(a => a.appKey === potentialAppKey)
    /* ...其余不变 */
```

- [ ] **Step 3: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit`
Expected: 零错误。

- [ ] **Step 4: 构建冒烟**

Run: `cd main/siview-center && npm run build`
Expected: 构建成功。失败时贴出报错并停下。

- [ ] **Step 5: 检查点**

---

## Task 12: 浏览器手动冒烟验证

> 本步骤不写代码，依次执行 spec § 8 的 8 项验证，记录通过/失败。

- [ ] **Step 1: 启动基座 dev server**

Run: `cd main/siview-center && npm run dev`
Expected: 启动成功，控制台无致命错误。

- [ ] **Step 2: 启动子应用 dev server**

Run: `cd subs/siview-admin && npm run dev`（具体命令以 subs/siview-admin/package.json 为准）

- [ ] **Step 3: spec § 8 验证清单**（逐一核对）

```
□ 1. 登录后 /siview-base/app-card 卡片正常显示
□ 2. 点击主分支卡片 → 蒙层 → mount → 自动跳到 /siview-base/<appKey>/project-card → 蒙层消失
□ 3. 子应用中"返回基座"钩子 → 回 app-card，子应用 unmount，状态 NOT_LOADED
□ 4. 【关键】关闭子应用 dev server → 点击卡片 → 报错 → 蒙层消失 → 路由回 app-card
       → 重新启动子应用 dev server → 再次点击同一卡片 → 必须能加载成功
□ 5. 浏览器刷新 /siview-base/<appKey>/project-card → 能正确重新加载
□ 6. 同 appKey 不同分支切换 → 旧实例卸载、新 url 注册并加载成功
□ 7. 点击卡片立刻浏览器后退 → 加载取消，状态干净，可再点
□ 8. 故意把子应用 SUB_APP_KEY 改不一致 → 弹"appKey 不一致"，状态清理，路由不变
   （验证完恢复 SUB_APP_KEY）
```

- [ ] **Step 4: 死代码残留检查**

Run（每项零命中）：
```
cd main/siview-center && grep -rn "LOAD_ERROR" src
cd main/siview-center && grep -rn "appEntryMap" src
cd main/siview-center && grep -rn "getDevMicroAppEntry\|DEV_MICRO_APP_PORT_MAP\|DEV_MICRO_APP_ENTRY_MAP" src
cd main/siview-center && grep -rn "registerChildApps\|registerSingleMicroApp\|enterBranchMicroApp\|preloadAndVerifyApp\|resetMicroAppState\|resetMicroAppCommonState\|clearMicroApp\|clearAllMicroApps\|unloadMicroApp\|unloadAllMicroApps" src
```

- [ ] **Step 5: 移交**

把测试结果（哪些通过/失败）整理给用户，由用户决定 commit 时机或下一步。

---

## Self-Review

### 1. Spec coverage

| spec 节 | 实现位置 |
|---|---|
| § 2 不变量 1（同时一个 LOADING） | T4 `inFlightAppKey` 守门 |
| § 2 不变量 2（appKey + url 唯一） | T4 `registerOrReplace` |
| § 2 不变量 3（不持久 LOAD_ERROR） | T1 删枚举 + T4 `handleLoadError` 直接回 NOT_LOADED |
| § 2 不变量 4（错误汇聚 + 仅一次） | T4 `handleLoadError` 幂等保护 |
| § 2 不变量 5（错误时路由稳定） | T4 `handleLoadError` 末尾 router.replace 兜底 |
| § 3 状态机 | T1 + T3 + T5 |
| § 4 模块划分 | T1–T11 |
| § 5.1 点击加载 | T4 + T8 |
| § 5.2 刷新加载 | T4 `bootstrapFromUrl` + T7 + T11 |
| § 5.3 错误处理 | T4 + T7 |
| § 6.1 bug 根因（unloadApplication） | T4 |
| § 6.1 bug 根因（router same-path） | T4 step 6 兜底 |
| § 6.2 刷新 userApps 就绪 | T11 step 2 |
| § 7 死代码删除 | T1（enums）+ T3（store）+ T6（registerApps）+ T9/T10（清残留） |
| § 8 验证清单 | T12 |

### 2. Placeholder scan

无 TBD/TODO/"add validation"/"similar to Task N" 等占位符。每个步骤都给了完整代码或精确 grep 命令。

### 3. Type consistency

- `microAppStore` 字段：`appRegisteredEntry` 在 T3 定义、T4/T5/T7 一致使用。
- `setRegisteredEntry/clearRegisteredEntry` 在 T3 actions 与 T4/T5 调用一致。
- `getRegisteredEntry` 在 T3 函数式 getter 与 T7 调用一致。
- `notifyMounted` 在 T4 export 与 T5 import 一致。
- `setupMicroApp` 在 T6 export 与 T11 import 一致。
- `loadOnClick({ appKey, rawBranchUrl, targetSubPath? })` 在 T4 与 T8 调用签名一致。
- `MicroAppLoadFailReasonEnum` 各成员在 T1 定义与 T4/T7 引用一致。
- 状态机 `MicroAppLoadStatusEnum` 仅含 NOT_LOADED/LOADING/LOADED；T9/T10 已剥离 LOAD_ERROR 引用。
