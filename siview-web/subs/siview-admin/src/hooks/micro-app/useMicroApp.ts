import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'
import { AppKeyEnum } from '@/enums'
import type { App } from '../../../typings/type/system/app'

/**
 * 子应用微前端 Hook
 * 提供子应用与基座通信的辅助功能
 */
export function useMicroApp() {
  const subAppInfoStore = useSubAppInfoStoreWithOut()

  /**
   * 获取当前子应用 appKey
   */
  function getAppKey(): AppKeyEnum | null {
    return subAppInfoStore.isInitialized
      ? subAppInfoStore.getAppKey
      : AppKeyEnum.SIVIEW_ADMIN
  }

  /**
   * 获取子应用信息（从基座下发）
   */
  function getAppInfo(): App | undefined {
    return subAppInfoStore.getAppInfo || undefined
  }

  /**
   * 获取基座下发的所有数据
   */
  function getBaseData(): Record<string, any> | undefined {
    return subAppInfoStore.getBaseData
  }

  /**
   * 获取基座下发的指定数据
   * @param key 数据键名
   */
  function getBaseDataByKey(key: string): any {
    return subAppInfoStore.getBaseDataByKey(key)
  }

  /**
   * 获取基座下发的函数
   * @param key 函数键名
   */
  function getBaseMethodByKey(key: string): Function | undefined {
    return subAppInfoStore.getBaseMethodByKey(key)
  }

  /**
   * 调用基座下发的函数
   * @param key 函数键名
   * @param args 参数列表
   */
  function callBaseMethod(key: string, ...args: any[]): any {
    const method = getBaseMethodByKey(key)
    if (method && typeof method === 'function') {
      return method(...args)
    }
    console.warn(`[子应用] 基座方法 ${key} 不存在或不是函数`)
    return null
  }

  /**
   * 判断是否在 qiankun 环境下
   */
  function isInQiankun(): boolean {
    return !!window.__POWERED_BY_QIANKUN__
  }

  /**
   * 判断子应用是否已初始化
   */
  function isInitialized(): boolean {
    return subAppInfoStore.isInitialized
  }

  /**
   * 获取路由前缀
   */
  function getRoutePrefix(): string {
    return subAppInfoStore.getRoutePrefix
  }

  return {
    getAppKey,
    getAppInfo,
    getBaseData,
    getBaseDataByKey,
    getBaseMethodByKey,
    callBaseMethod,
    isInQiankun,
    isInitialized,
    getRoutePrefix,
  }
}