import type { Router, RouteLocationNormalized } from 'vue-router'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { useUserStoreWithOut } from '@/store/modules/user'
import {
  MicroAppLoadStatusEnum,
  MicroAppLoadFailReasonEnum,
} from '@/enums/micro-app-enums'
import { AppKeyEnum } from '@/enums'
import {
  setLastRoute,
  bootstrapFromUrl,
  handleLoadError,
  unmountIfActive,
  hideAllBodyContainers,
} from '@/plugins/micro-frontend/microAppService'
import { extractChildAppKey } from '@/utils/router-helper'

/**
 * 子应用路由守卫
 * 职责：识别 appKey、设置激活、刷新场景引导加载、用户后退取消
 * 计时器、qiankun 调用都在 service 内部
 */
export function createMicroAppGuard(router: Router): void {
  const microAppStore = useMicroAppStoreWithOut()
  const userStore = useUserStoreWithOut()

  // 浏览器后退：若正处于 LOADING 且 URL 已离开当前激活子应用，视作用户取消。
  // 注意：qiankun 在 loadMicroApp 内部会派发 popstate 事件以协调子应用路由，
  // 这些事件并不会改变浏览器路径，必须排除，否则会误把进行中的加载判为取消。
  window.addEventListener('popstate', () => {
    const activeAppKey = microAppStore.getActiveAppKey
    if (
      !activeAppKey ||
      microAppStore.getAppLoadStatus(activeAppKey) !== MicroAppLoadStatusEnum.LOADING
    ) {
      return
    }
    const currentPathAppKey = extractChildAppKey(window.location.pathname)
    if (currentPathAppKey !== activeAppKey) {
      handleLoadError(activeAppKey, MicroAppLoadFailReasonEnum.USER_CANCELED)
    }
  })

  router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized) => {
    const potentialAppKey = extractChildAppKey(to.path)

    // 离开子应用路径时，显式卸载上一个子应用（activeRule 已移除）
    const prevAppKey = extractChildAppKey(from.path)
    if (
      prevAppKey &&
      prevAppKey !== AppKeyEnum.SIVIEW_BASE &&
      prevAppKey !== potentialAppKey
    ) {
      // 同步隐藏所有子应用 body 容器,避免异步 unmount 期间 fixed 覆盖层残留
      hideAllBodyContainers()
      unmountIfActive(prevAppKey).catch(err => {
        console.error('[microAppGuard] unmountIfActive error:', err)
      })
    }

    setLastRoute(from)

    if (!potentialAppKey || potentialAppKey === AppKeyEnum.SIVIEW_BASE) {
      microAppStore.setActiveApp('')
      return true
    }

    // userApps 还没就绪（首次刷新进入子应用路径） → 等待加载
    if (!userStore.getUserApps?.length) {
      try {
        await userStore.requestUserApps()
      } catch (e) {
        console.warn('[microAppGuard] requestUserApps 失败:', e)
      }
    }

    const isUserOwnedApp = userStore.getUserApps.some(a => a.appKey === potentialAppKey)
    if (!isUserOwnedApp) {
      microAppStore.setActiveApp('')
      return true
    }

    microAppStore.setActiveApp(potentialAppKey)

    // 刷新场景：URL 已是子应用路径，但子应用未挂载 → 引导加载
    // 注：appRegisteredEntry 已被持久化，刷新后非空但运行时 qiankun 实例不存在，
    // 不能仅以 isRegistered 判断，必须看 loadStatus 是否真的 LOADED。
    const status = microAppStore.getAppLoadStatus(potentialAppKey)

    if (
      status !== MicroAppLoadStatusEnum.LOADING &&
      status !== MicroAppLoadStatusEnum.LOADED
    ) {
      // service 内部会设 LOADING、启计时器；不 await 防止挂住路由
      bootstrapFromUrl(to.path).catch(err => {
        console.error('[microAppGuard] bootstrapFromUrl 异常:', err)
      })
    }

    return true
  })
}
