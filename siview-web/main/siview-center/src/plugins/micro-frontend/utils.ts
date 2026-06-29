import type { App } from '/#/type/system/app'
import { AppKeyEnum } from '@/enums'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'

/**
 * 微前端工具函数模块
 */

/**
 * 判断 appKey 是否为基座应用
 * @param appKey 应用标识
 * @returns 是否为基座应用
 */
export function isBaseAppKey(appKey: string): boolean {
  return appKey === AppKeyEnum.SIVIEW_BASE || appKey === ''
}

/**
 * 获取子应用的主分支 entry URL
 * @param app 子应用信息
 * @returns entry URL 或 null
 */
export function getAppMainEntry(app: App): string | null {
  const mainBranch = app.branches?.find(b => b.isMain === 1)
  return mainBranch?.url || null
}

/**
 * 根据 appKey 获取子应用信息
 * @param appKey 子应用标识
 * @returns 子应用信息或 undefined
 */
export function getAppByKey(appKey: string): App | undefined {
  const microAppStore = useMicroAppStoreWithOut()
  return microAppStore.getChildApps.find(app => app.appKey === appKey)
}

/**
 * 判断子应用是否可以加载
 * @param appKey 子应用标识
 * @returns 是否可以加载
 */
export function canLoadApp(appKey: string): boolean {
  const microAppStore = useMicroAppStoreWithOut()

  // 基座应用不需要加载
  if (isBaseAppKey(appKey)) {
    return false
  }

  // 检查子应用是否存在
  const app = getAppByKey(appKey)
  if (!app) {
    return false
  }

  // 检查是否有 entry
  const entry = getAppMainEntry(app)
  if (!entry) {
    return false
  }

  // 检查是否已加载
  const status = microAppStore.getAppLoadStatus(appKey)
  if (status === MicroAppLoadStatusEnum.LOADED || status === MicroAppLoadStatusEnum.LOADING) {
    return false
  }

  return true
}

/**
 * 获取当前环境下的子应用 entry
 * @param app 子应用信息
 * @param env 环境标识（可选，默认使用主分支）
 * @returns entry URL
 */
export function getAppEntryByEnv(app: App, env?: string): string | null {
  if (env) {
    const targetBranch = app.branches?.find(b => b.branchKey === env)
    return targetBranch?.url || getAppMainEntry(app)
  }
  return getAppMainEntry(app)
}

/**
 * 格式化子应用名称
 * @param appKey 子应用标识
 * @returns 格式化后的名称
 */
export function formatAppDisplayName(appKey: string): string {
  const app = getAppByKey(appKey)
  if (app) {
    return app.appName || appKey
  }
  return appKey
}

/**
 * 检查子应用列表是否有效
 * @param apps 子应用列表
 * @returns 有效子应用数量
 */
export function validateApps(apps: App[]): number {
  return apps.filter(app => {
    // 检查必要字段
    if (!app.appKey || !app.appName) {
      console.warn(`子应用缺少必要字段:`, app)
      return false
    }
    // 检查 entry
    if (!app.branches?.length || !getAppMainEntry(app)) {
      console.warn(`子应用 ${app.appKey} 缺少 entry 配置`)
      return false
    }
    return true
  }).length
}