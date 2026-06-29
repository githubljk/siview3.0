import type { App } from '/#/type/system/app'
import { defineStore } from 'pinia'
import { store } from '@/store'
import { MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'
import { AppKeyEnum, CacheEnum } from '@/enums'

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
      this.appLoadStatus = { ...this.appLoadStatus, [appKey]: status }
    },
    setRegisteredEntry(appKey: string, entry: string) {
      this.appRegisteredEntry = { ...this.appRegisteredEntry, [appKey]: entry }
    },
    clearRegisteredEntry(appKey: string) {
      if (!(appKey in this.appRegisteredEntry)) return
      const { [appKey]: _, ...rest } = this.appRegisteredEntry
      this.appRegisteredEntry = rest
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
      // 清理持久化存储，使登出后下次刷新不残留旧 entry
      try { localStorage.removeItem(`${CacheEnum.BASE_CACHE_KEY}micro-app`) } catch { /* noop */ }
      this.clearCancelLoadTimer()
      this.childApps = []
      this.activeAppKey = ''
      this.appLoadStatus = {}
      this.appRegisteredEntry = {}
    },
  },
  persist: {
    // 仅持久化"上次成功使用的 entry"。activeAppKey/loadStatus/timer 等运行时状态不持久。
    // 刷新后基座据此引导加载同一 entry，避免回退到 branches[0].url 命中错误地址。
    paths: ['appRegisteredEntry'],
    storage: localStorage,
  },
})

/** 组合式外部入口（store 还未注入 app 时使用） */
export function useMicroAppStoreWithOut() {
  return useMicroAppStore(store)
}
