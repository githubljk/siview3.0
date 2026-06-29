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
