import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { useUserStoreWithOut } from '@/store/modules/user'
import { AppKeyEnum } from '@/enums'
import { MICRO_APP_CONTAINER_PREFIX } from '@/plugins/micro-frontend/const'
import type { App } from '/#/type/system/app'

/**
 * 子应用路由 Hook
 * 提供路由解析、子应用路由匹配等功能
 */
export function useMicroAppRoute() {
  const microAppStore = useMicroAppStoreWithOut()
  const userStore = useUserStoreWithOut()

  /**
   * 从路径中解析 appKey
   * 路径格式: /siview-base/:appKey/:path 或 /siview-base/:path
   * @param path 路由路径
   * @returns { appKey: string, childPath: string }
   */
  function parseAppKeyFromPath(path: string): { appKey: string; childPath: string } {
    const basePath = `/${AppKeyEnum.SIVIEW_BASE}`

    // 确保路径以基座路径开头
    if (!path.startsWith(basePath)) {
      return { appKey: AppKeyEnum.SIVIEW_BASE, childPath: path }
    }

    // 移除基座路径前缀
    const remainingPath = path.slice(basePath.length) || '/'

    // 解析 appKey
    const segments = remainingPath.split('/').filter(Boolean)

    if (segments.length === 0) {
      return { appKey: AppKeyEnum.SIVIEW_BASE, childPath: '/' }
    }

    // 第一个 segment 可能是子应用 appKey
    const potentialAppKey = segments[0]

    // 检查是否为子应用
    const childApps = microAppStore.getChildApps
    const isChildApp = childApps.some(app => app.appKey === potentialAppKey)

    if (isChildApp) {
      const childPath = segments.length > 1 ? `/${segments.slice(1).join('/')}` : '/'
      return { appKey: potentialAppKey, childPath }
    }

    // 不是子应用，则整个为基座应用路径
    return { appKey: AppKeyEnum.SIVIEW_BASE, childPath: remainingPath }
  }

  // /**
  //  * 构建子应用完整路由路径
  //  * @param appKey 子应用标识
  //  * @param childPath 子应用内部路径
  //  * @returns 完整路径
  //  */
  // function buildChildAppPath(appKey: string, childPath: string = '/'): string {
  //   if (appKey === AppKeyEnum.SIVIEW_BASE) {
  //     return childPath.startsWith('/') ? childPath : `/${childPath}`
  //   }
  //   const base = `/${AppKeyEnum.SIVIEW_BASE}/${appKey}`
  //   const path = childPath.startsWith('/') ? childPath : `/${childPath}`
  //   return `${base}${path}`
  // }

  /**
   * 判断路径是否属于子应用
   * @param path 路径
   * @returns 是否为子应用路径
   */
  function isChildAppPath(path: string): boolean {
    const { appKey } = parseAppKeyFromPath(path)
    return appKey !== AppKeyEnum.SIVIEW_BASE
  }

  /**
   * 获取子应用容器 ID
   * @param appKey 子应用标识
   * @returns 容器 ID
   */
  function getContainerId(appKey: string): string {
    return `${MICRO_APP_CONTAINER_PREFIX}${appKey}`
  }

  /**
   * 判断子应用是否存在于用户应用列表
   * @param appKey 子应用标识
   * @returns 是否存在
   */
  function isAppInUserApps(appKey: string): boolean {
    const userApps = userStore.getUserApps
    return userApps.some(app => app.appKey === appKey)
  }

  /**
   * 获取子应用信息
   * @param appKey 子应用标识
   * @returns 子应用信息或 undefined
   */
  function getAppInfo(appKey: string): App | undefined {
    if (appKey === AppKeyEnum.SIVIEW_BASE) {
      return undefined
    }
    return microAppStore.getChildApps.find(app => app.appKey === appKey)
  }

  /**
   * 获取所有子应用路由配置
   * 用于动态注册路由
   * @returns 路由配置列表
   */
  function getChildAppRoutes() {
    const childApps = microAppStore.getChildApps
    return childApps.map(app => ({
      path: `/${AppKeyEnum.SIVIEW_BASE}/${app.appKey}/:pathMatch(.*)*`,
      name: `micro-app-${app.appKey}`,
      meta: {
        title: app.appName,
        isMicroApp: true,
        appKey: app.appKey,
      },
    }))
  }

  return {
    parseAppKeyFromPath,
    // buildChildAppPath,
    isChildAppPath,
    getContainerId,
    isAppInUserApps,
    getAppInfo,
    getChildAppRoutes,
  }
}