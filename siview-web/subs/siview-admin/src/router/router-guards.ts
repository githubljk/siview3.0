import type { Router } from 'vue-router'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import { whiteList, LoginRoute } from '@/router'
import { ProjectCardRoute } from './constant'
import { isEmpty } from 'lodash-es'
import { useUserInfo } from '@/hooks'
import { AppKeyEnum } from '@/enums'

// 子应用信息 store
import { useSubAppInfoStoreWithOut, } from '@/store/modules/subAppInfo'

import { DEFAULT_ROUTE_PREFIX } from './constant'

/**
 * 子应用路由前缀
 * - qiankun 环境：使用基座下发的路由前缀（空字符串，由 activeRule 控制）
 * - 独立运行：使用默认前缀 /siview-base/siview-admin
 */

/**
 * 加载菜单和路由
 */
async function loadMenuAndRoutes(router: Router) {

  // const { needUpdateUserInfo, needUpdateUserList, requestUserInfo, requestUserList } = useUserInfo()
  const routeStore = useAsyncRouteStoreWithOut()

  // // 先加载用户信息
  // await Promise.all([
  //   unref(needUpdateUserInfo) ? requestUserInfo() : Promise.resolve(),
  //   unref(needUpdateUserList) ? requestUserList() : Promise.resolve()
  // ])
  // alert(0)

  // 再加载菜单和路由
  return loadRoutes(router, routeStore)
}

async function loadRoutes(router: Router, routeStore: ReturnType<typeof useAsyncRouteStoreWithOut>) {
  if (!routeStore.getToUpdateMenus) {
    console.log('[子应用] 菜单已加载，跳过')
    return null
  }

  console.log('[子应用] 开始请求菜单...')
  const routes = await routeStore.requestRoutes()
  console.log('[子应用] 动态路由生成完成1111', routes, isEmpty(routes))

  if (!isEmpty(routes)) {
    // // 移除 sub-app-root（空壳），用包含动态子路由的新版本替换
    // router.removeRoute(PROJECT_ADMIN_ROOT_ROUTE_NAME)

    // 重新注册 sub-app-root，包含动态子路由
    // router.addRoute({
    //   path: '/project-admin',
    //   name: PROJECT_ADMIN_ROOT_ROUTE_NAME,
    //   component: () => import('@/layout/project-admin/BaseLayout.vue'),
    //   children: routes as RouteRecordRaw[],
    // } as RouteRecordRaw)

    // 打印注册后的路由表（调试）
    const allRoutes = router.getRoutes()
    console.log('[子应用] 注册后的完整路由表:', allRoutes.map(r => ({ path: r.path, name: r.name })))

    // 找到第一个叶子路由的路径
    const firstLeafPath = findFirstLeafPath(routes)
    return firstLeafPath
  }
  return null
}

/**
 * 递归查找第一个叶子路由的路径
 * 目录路由（menuType=0）没有 component，需要继续查找子路由
 */
function findFirstLeafPath(routes: any[]): string | null {
  for (const route of routes) {
    if (route.component) {
      return route.path
    }
    if (route.children?.length) {
      const childPath = findFirstLeafPath(route.children)
      if (childPath) {
        return `${route.path}/${childPath}`.replace(/\/+/g, '/')
      }
    }
  }
  return null
}

/**
 * 获取当前路由前缀
 */
function getRoutePrefix(): string {
  const subAppInfoStore = useSubAppInfoStoreWithOut()
  // qiankun 环境使用基座下发的路由前缀
  if (window.__POWERED_BY_QIANKUN__ && subAppInfoStore.isInitialized) {
    return subAppInfoStore.getRoutePrefix
  }
  // 独立运行使用默认前缀
  return DEFAULT_ROUTE_PREFIX
}

/**
 * 判断路径是否为子应用根路径
 * qiankun 环境下 to.path 可能是完整路径（如 /siview-base/siview-admin/）而非 /
 */
function isRootPath(path: string, routePrefix: string): boolean {
  if (path === '/') return true
  if (routePrefix && path === routePrefix) return true
  // qiankun 模式下 routePrefix 为空，检查完整路径是否以 /${AppKeyEnum.SIVIEW_BASE}/ 开头并以 / 结尾
  if (!routePrefix && path.startsWith(`/${AppKeyEnum.SIVIEW_BASE}/`) && path.endsWith('/')) {
    // 去掉 /${AppKeyEnum.SIVIEW_BASE}/${appKey}/ 后为空，说明是根路径
    const parts = path.split('/').filter(Boolean)
    // parts = ['siview-base', 'siview-admin'] -> 根路径
    if (parts.length === 2) return true
  }
  return false
}

/**
 * 创建路由守卫
 */
export function createRouterGuards(router: Router) {
  const { checkToken } = useUserInfo()
  const routeStore = useAsyncRouteStoreWithOut()

  router.beforeEach(async (to, from) => {
    // 路径是 ‘/’, 则跳转至项目卡片页 ‘project-card’ 路由
    if (to.path === '/') {

      return { name: ProjectCardRoute.name, replace: true }
    }

    // 同路径跳转直接放行（避免重复触发，如菜单 v-model 更新导致的自导航）
    if (to.path === from.path) {
      return true
    }

    // 基座应用路由（如 /siview-base/app-card）不应由子应用处理。
    // 避免子应用将其当作未匹配路由重定向回 '/'，导致浏览器 URL 被改回子应用路径，
    // 与基座路由形成循环。qiankun 下 to.path 可能是完整路径。
    const subAppInfoStore = useSubAppInfoStoreWithOut()
    const pathPrefix = subAppInfoStore.getPathPrefix
    if (
      pathPrefix &&
      to.path.startsWith(`/${AppKeyEnum.SIVIEW_BASE}/`) &&
      !to.path.startsWith(pathPrefix)
    ) {
      return true
    }

    console.log('[子应用路由守卫]', from.path, '->', to.path)

    window.$loadingBar?.start()

    // 获取当前路由前缀
    const routePrefix = getRoutePrefix()

    // 特殊处理：基座应用的路由（如 /siview-base/app-card）不应由子应用处理
    // 检查路径是否以 /siview-base 开头但不属于子应用
    // if (to.path.startsWith(`/${AppKeyEnum.SIVIEW_BASE}`) && !to.path.startsWith(routePrefix)) {
    //   console.log('[子应用路由守卫] 检测到基座应用路由，放行让基座处理:', to.path)
    //   // 不拦截，让基座应用的路由守卫处理
    //   // 但需要阻止子应用继续处理，返回 false 会阻止导航
    //   // 更好的方式是让路由自然失败，基座应用会接管
    //   return true  // 放行，路由不匹配会自然失败
    // }


    // 打印注册后的路由表（调试）
    const allRoutes = router.getRoutes()
    console.log('[子应用] 注册后的完整路由表:', allRoutes.map(r => ({ path: r.path, name: r.name })))

    // 1. 无 token 时，跳过菜单加载
    if (!checkToken()) {
      routeStore.toUpdateMenus = false
      console.log('[子应用] 无 token，跳过菜单加载')

      // 根路径重定向到首页(第一个叶子路由)
      if (isRootPath(to.path, routePrefix)) {
        const firstPath = routeStore.getFirstRoutePath
        if (firstPath) {
          // return { path: `${routePrefix}/${firstPath}`.replace(/\/+/g, '/'), replace: true }
          return { path: `/${firstPath}`.replace(/\/+/g, '/'), replace: true }
        }
        // return { path: `${firstPath}`.replace(/\/+/g, '/'), replace: true }
      }

      // 白名单放行
      if (whiteList.includes(to.name as string)) {
        return true
      }

      // 未匹配路由 → 兜底回到子应用根路径 '/'
      // （原先跳 404，但 qiankun 环境下基座 URL 经常是 /siview-base/xxx，
      //  这种路径在子应用里永远不会匹配，404 体验差。回到 '/' 后由
      //  上面 to.path === '/' 分支重定向到 ProjectCardRoute 兜底。）
      if (to.matched.length === 0) {
        console.warn('[子应用路由守卫] 无 token 状态下未匹配路由，回到根路径兜底:', to.path)
        return { path: '/', replace: true }
      }
      return true
    }

    // 2. 访问登录页，跳转首页
    if (to.path === LoginRoute.path) {
      // todo 执行基座跳转登陆页面方法
      const firstPath = routeStore.getFirstRoutePath
      if (firstPath) {
        return { path: `${routePrefix}/${firstPath}`.replace(/\/+/g, '/'), replace: true }
      }
    }

    // 3. 白名单放行
    if (whiteList.includes(to.name as string)) {
      return true
    }


    // // 4. 加载菜单
    if (routeStore.getToUpdateMenus) {
      try {
        console.log('[子应用] 加载菜单和路由...')
        const firstRoutePath = await loadMenuAndRoutes(router)



        // 加载完成后，重定向到第一个动态路由
        if (firstRoutePath) {
          const targetPath = `${routePrefix}/${firstRoutePath}`.replace(/\/+/g, '/')
          console.log('[子应用] 路由加载完成，重定向到:', targetPath)
          return { path: targetPath, replace: true }
        }

        return true
      } catch (error) {
        console.error('[子应用] 加载菜单失败:', error)
        // 不清除 token，避免因网络瞬时故障导致已登录用户被踢出
        return { path: LoginRoute.path, replace: true }
      }
    }

    // 5. 根路径重定向到第一个叶子路由
    if (isRootPath(to.path, routePrefix)) {
      const firstPath = routeStore.getFirstRoutePath
      if (firstPath) {
        //  const targetPath = `${routePrefix}/${firstPath}`.replace(/\/+/g, '/')
        const targetPath = `/${firstPath}`.replace(/\/+/g, '/')
        console.log('[子应用路由守卫] 根路径重定向到:', targetPath)
        return { path: targetPath, replace: true }

      }
      return true
    }

    // 6. 未匹配路由 → 兜底回到子应用根路径 '/'
    //    （原先跳 404，但 qiankun 环境下基座 URL 经常是 /siview-base/xxx，
    //     这种路径在子应用里永远不会匹配，404 体验差。回到 '/' 后由
    //     to.path === '/' 分支重定向到 ProjectCardRoute / 第一个叶子路由兜底。）
    if (to.matched.length === 0) {
      console.warn('[子应用路由守卫] 未匹配路由，回到根路径兜底:', to.path)
      return { path: '/', replace: true }
    }

    return true
  })

  router.afterEach((to) => {
    const title = to.meta?.title as string
    if (title) {
      document.title = title + ' | SiView IoT'
    }
    window.$loadingBar?.finish()
  })

  router.onError(error => {
    console.error('[子应用] 路由错误:', error)
    window.$loadingBar?.error()
  })
}