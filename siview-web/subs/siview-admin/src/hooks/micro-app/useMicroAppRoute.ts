import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'
import { AppKeyEnum } from '@/enums'

/**
 * 子应用路由 Hook
 * 提供子应用内部的路由辅助功能
 */
export function useMicroAppRoute() {
  const subAppInfoStore = useSubAppInfoStoreWithOut()

  /**
   * 获取当前路由前缀
   * - qiankun 环境：使用基座下发的路由前缀（空字符串，由 activeRule 控制）
   * - 独立运行：使用默认前缀 /siview-base/siview-admin
   */
  function getRoutePrefix(): string {
    if (window.__POWERED_BY_QIANKUN__) {
      // 使用基座下发的路由前缀
      return subAppInfoStore.isInitialized
        ? subAppInfoStore.getRoutePrefix
        : ''
    }
    // 独立运行使用默认前缀: 基座应用appKey + 子应用appKey
    return `/${AppKeyEnum.SIVIEW_BASE}/${AppKeyEnum.SIVIEW_ADMIN}`
  }

  /**
   * 构建子应用内部完整路径
   * @param childPath 子应用内部路径
   */
  function buildFullPath(childPath: string = '/'): string {
    const prefix = getRoutePrefix()
    const normalizedPath = childPath.startsWith('/') ? childPath : `/${childPath}`
    return prefix ? `${prefix}${normalizedPath}` : normalizedPath
  }

  /**
   * 构建返回基座应用的路径
   * @param basePath 基座应用路径（如 '/dashboard'）
   */
  function buildBaseAppPath(basePath: string = '/'): string {
    const normalizedPath = basePath.startsWith('/') ? basePath : `/${basePath}`
    return `/${AppKeyEnum.SIVIEW_BASE}${normalizedPath}`
  }

  /**
   * 判断是否在 qiankun 环境下运行
   */
  function isInQiankun(): boolean {
    return !!window.__POWERED_BY_QIANKUN__
  }

  /**
   * 获取当前子应用 appKey
   */
  function getAppKey(): AppKeyEnum | null {
    return subAppInfoStore.isInitialized
      ? subAppInfoStore.getAppKey
      : AppKeyEnum.SIVIEW_ADMIN
  }

  return {
    getRoutePrefix,
    buildFullPath,
    buildBaseAppPath,
    isInQiankun,
    getAppKey,
  }
}