import type { App } from 'vue'
import { createRouter, createWebHistory, RouterView, RouteRecordRaw } from 'vue-router'
import { createRouterGuards } from './router-guards'
import type { MenuTree } from '/#/type/system/menu'
import {
  LoginRoute,
  RedirectRoute,
  NotFoundErrorRoute,
  ProjectCardRoute,
  ProjectDetailRoute
} from './constant'
import { isEmpty } from 'lodash-es'
import { PROJECT_ADMIN_ROOT_ROUTE_NAME, PROJECT_CORE_ROOT_ROUTE_NAME } from './constant'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'

// hooks
import { useUserInfo } from '@/hooks'

// enums
import { AppKeyEnum } from '@/enums'


export * from './constant'
export * from './component'

// ============================================
// qiankun 环境判断
// ============================================

/**
 * 判断是否在 qiankun 环境下运行
 * 多种方式判断，确保可靠性
 */
function isInQiankun(): boolean {
  // 方式1: qiankun 标志变量
  if (window.__POWERED_BY_QIANKUN__) return true
  // 方式2: 动态路径注入（mount 时设置）
  if (window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__) return true
  return false
}

/**
 * 获取路由 history base
 * - qiankun 环境：使用 __INJECTED_PUBLIC_PATH_BY_QIANKUN__ 的路径部分
 * - 独立运行：使用根路径 '/'
 */
function getRouterBase(props?: any): string {
  // 从 props 获取基座下发的信息
  if (props?.appInfo?.appKey) {
    // 如果基座传递了 appKey，说明在 qiankun 环境
    const appKey = props.appInfo.appKey
    const basePath = `/${AppKeyEnum.SIVIEW_BASE}/${appKey}`
    console.log('[Router] 从 props 获取路由 base:', basePath)
    return basePath
  }

  if (isInQiankun() && window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__) {
    const injectedPath = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__
    console.log('[Router] __INJECTED_PUBLIC_PATH_BY_QIANKUN__:', injectedPath)

    if (injectedPath.startsWith('http://') || injectedPath.startsWith('https://')) {
      try {
        const urlObj = new URL(injectedPath)
        return urlObj.pathname
      } catch (e) {
        console.warn('[Router] 无法解析 URL:', injectedPath)
        return '/'
      }
    }
    return injectedPath
  }

  // 独立运行使用根路径
  console.log('[Router] 独立运行，使用根路径')
  return '/'
}

/**
 * 获取子应用路由前缀（用于构建路由 path）
 * - qiankun 环境：路由前缀由 qiankun 的 activeRule 控制，子应用路由使用相对路径
 * - 独立运行时：使用默认路由前缀 /siview-base/siview-admin
 */
function getRoutePrefix(props?: any): string {
  // 从 props 获取基座下发的 appKey
  if (props?.appInfo?.appKey) {
    console.log('[Router] qiankun 环境，路由使用相对路径')
    return ''  // qiankun 环境使用相对路径
  }
  if (isInQiankun()) {

    console.log('[Router] qiankun 环境，路由使用相对路径')
    return ''  // qiankun 环境使用相对路径
  }

  // 独立运行时，使用完整的路由前缀
  const prefix = `/${AppKeyEnum.SIVIEW_BASE}/${AppKeyEnum.SIVIEW_ADMIN}`
  console.log('[Router] 独立运行，路由前缀:', prefix)
  return prefix
}

/**
 * 创建路由配置
 * @param props qiankun 传递的 props
 */
function createRoutes(props?: any): RouteRecordRaw[] {
  const prefix = getRoutePrefix(props)

  console.log('[Router] 创建路由11111, prefix:', prefix)
  const routes: RouteRecordRaw[] = [
    // 项目卡片根路由，独立路由, 所有角色用户都自动可以进入该页面
    ProjectCardRoute,
    // 项目详情根路由，需要角色配置才可以进入
    ProjectDetailRoute,
    // 项目管理根路由，需要角色配置才可以进入
    {
      path: '/project-admin',
      name: PROJECT_ADMIN_ROOT_ROUTE_NAME,
      component: () => import('@/layout/project-admin/BaseLayout.vue'),
      meta: {
        title: 'SiView Admin',
      },
      children: [
        // 动态路由会通过 router.addRoute 添加
      ],
    },
    // 错误页面
    NotFoundErrorRoute as RouteRecordRaw,
    // UnauthorizedRoute as RouteRecordRaw,
    // ForbiddenRoute as RouteRecordRaw,
    // ServerErrorRoute as RouteRecordRaw,
    // RedirectRoute as RouteRecordRaw,
  ]
  return routes
}

// ============================================
// 预加载动态路由
// ============================================

/**
 * 将菜单树转换为 Vue Router 路由配置
 * 关键：目录类型菜单使用 RouterView 作为组件，确保子路由能正确渲染和匹配
 */
function buildRoutesFromMenus(menus: MenuTree[]): RouteRecordRaw[] {
  return menus
    // .filter(menu => menu.menuType !== 2 && menu.visible == 1)
    .filter(menu => menu.menuType !== 2)
    .map(menu => {
      const hasChildren = menu.children && menu.children.length > 0

      // 动态加载组件
      let routeComponent: (() => Promise<unknown>) | undefined = undefined
      if (menu.component) {
        const viewsModules = import.meta.glob('../views/**/*.{vue,tsx}')
        let componentPath = menu.component.startsWith('/') ? menu.component.slice(1) : menu.component
        const matchKey = Object.keys(viewsModules).find(key => {
          const normalizedKey = key.replace('../views/', '').replace(/\.(vue|tsx)$/, '')
          return normalizedKey === componentPath || normalizedKey === `${componentPath}/index`
        })
        if (matchKey) {
          routeComponent = viewsModules[matchKey]
        } else {
          console.warn('[Router] 组件未找到:', menu.component)
        }
      }

      // 目录类型：使用 RouterView 作为组件（确保子路由能正确匹配和渲染）
      if (!routeComponent && hasChildren) {
        routeComponent = () => Promise.resolve({ default: RouterView })
      }

      // 叶子路由没有组件时使用 ComponentNotFound
      if (!routeComponent && !hasChildren) {
        routeComponent = () => import('@/views/exception/ComponentNotFound.vue')
      }

      const route: RouteRecordRaw = {
        path: menu.path.startsWith('/') ? menu.path.slice(1) : menu.path,
        name: menu.name || `menu_${menu.id}`,
        component: routeComponent!,
        meta: {
          title: menu.menuName,
          icon: menu.icon,
          menuId: menu.id,
          isCache: menu.isCache === 0,
        },
        children: hasChildren ? buildRoutesFromMenus(menu.children!) : undefined,
      }
      return route
    })
}

/**
 * 在 createRouter 之前预加载动态路由
 * 通过修改 routes 数组，将动态路由作为添加到不同根路由模块的children中
 * 这样 createRouter 时路由树已经完整，初始导航就能正确匹配
 */
async function preloadDynamicRoutes(routes: RouteRecordRaw[]): Promise<void> {
  try {
    const asyncRouteStore = useAsyncRouteStoreWithOut()

    // 清除旧菜单数据，避免显示其他子应用的菜单
    asyncRouteStore.clear()

    // requestMenus 内部会处理 appToken 获取和菜单请求
    const menuTree = await asyncRouteStore.requestMenus()

    if (isEmpty(menuTree)) {
      console.warn('[Router] 预加载：菜单数据为空')
      return
    }

    console.log('[Router] 预加载：获取到菜单:', menuTree)
    // 将菜单树转换为路由配置
    const dynamicRoutes = buildRoutesFromMenus(menuTree as MenuTree[])

    if (isEmpty(dynamicRoutes)) {
      console.warn('[Router] 预加载：生成的动态路由为空')
      return
    }


    // routes.push(dynamicRoutes.find(route => route.path.startsWith('project-admin')) as RouteRecordRaw)
    // routes.push(dynamicRoutes.find(route => route.path.startsWith('project-core')) as RouteRecordRaw)



    // 将动态路由中项目管理等部分添加到  '项目管理 project-admin' 的 children 中
    const projectAdminRouteRoot = routes.find(r => r.name === PROJECT_ADMIN_ROOT_ROUTE_NAME)
    if (projectAdminRouteRoot) {
      projectAdminRouteRoot.children = dynamicRoutes.find(route => route.path.startsWith('project-admin'))?.children || []
    } else {
      console.warn('[Router] 预加载：未找到 projectAdminRouteRoot 路由部分')
    }

    // 将动态路由中项目详情部分添加到 '项目详情路由 project-core' 的 children 中
    const ProjectDetailRouteRoot = routes.find(r => r.name === PROJECT_CORE_ROOT_ROUTE_NAME)
    if (ProjectDetailRouteRoot) {
      ProjectDetailRouteRoot.children = dynamicRoutes.find(route => route.path.startsWith('project-core'))?.children || []

      // // 静态子路由：产品类型属性管理（非菜单页面，通过表格操作按钮进入）
      // ProjectDetailRouteRoot.children.push({
      //   path: 'product-type/attribute/:typeId',
      //   name: 'product-type-attribute',
      //   component: () => import('@/views/project-core/product-type/attribute/index.vue'),
      //   meta: {
      //     title: '产品类型属性',
      //     hideBreadcrumb: true,
      //   },
      // })

      // 静态子路由：产品详情（非菜单页面，通过产品列表操作按钮进入）
      // ProjectDetailRouteRoot.children.push({
      //   path: 'product/detail/:productId',
      //   name: 'product-detail',
      //   component: () => import('@/views/project-core/product/detail/index.vue'),
      //   meta: {
      //     title: '产品详情',
      //     hideBreadcrumb: true,
      //   },
      // })

      // 静态子路由：设备详情（非菜单页面，通过设备列表操作按钮进入）
      // ProjectDetailRouteRoot.children.push({
      //   path: 'device/detail/:deviceId',
      //   name: 'device-detail',
      //   component: () => import('@/views/project-core/device/detail/index.vue'),
      //   meta: {
      //     title: '设备详情',
      //     hideBreadcrumb: true,
      //   },
      // })
    } else {
      console.warn('[Router] 预加载：未找到 ProjectDetailRouteRoot 路由部分')
    }

    console.log('[Router] 预加载：动态路由生成完成, routes:', routes)
  } catch (error) {
    console.error('[Router] 预加载动态路由失败:', error)
  }
}

// ============================================
// Router 实例创建
// ============================================

/** 全局 router 实例 */
let router: ReturnType<typeof createRouter> | null = null

/**
 * 安装路由
 * @param app Vue 应用实例
 * @param props qiankun 传递的 props（可选）
 */
export async function setupRouter(app: App, props?: any) {
  const base = getRouterBase(props)
  const routes = createRoutes(props)

  // 1. 预加载动态路由（修改 routes 数组，将动态路由添加到 sub-app-root.children）
  //    必须在 createRouter 之前完成，这样路由树在创建时就包含动态路由
  await preloadDynamicRoutes(routes)


  // 2. 创建 Router 实例（此时 routes 已包含动态路由）
  router = createRouter({
    history: createWebHistory(base),
    routes,
  })

  // 3. 安装路由守卫（必须在 app.use(router) 之前，否则初始导航时守卫不生效）
  createRouterGuards(router)

  // 4. 安装路由到 Vue 应用
  app.use(router)

  // 在 qiankun 环境下，不要覆盖 window.$router（它是基座应用的 router）
  // 子应用使用自己的全局变量 window.$subAppRouter
  // 判断 qiankun 环境：如果有 props.appInfo 说明是 mount 时传入的
  const isQiankunEnv = props?.appInfo || isInQiankun()
  if (isQiankunEnv) {
    window.$subAppRouter = router
    console.log('[Router] qiankun 环境，使用 window.$subAppRouter, props.appInfo:', props?.appInfo?.appKey)
  } else {
    window.$router = router
    console.log('[Router] 独立运行，使用 window.$router')
  }

  console.log('[Router] 路由安装完成')
}

// ============================================
// 导出工具函数
// ============================================

export const toLoginPage = (_message?: string) => {
  if (!router) return
  if (LoginRoute.name === unref(router.currentRoute).name) return
  useUserInfo().clear()
  router.replace(LoginRoute)
}

export const toRootPage = (openWindow = false) => {
  if (!router) return
  const routeStore = useAsyncRouteStoreWithOut()
  const firstPath = routeStore.getFirstRoutePath
  if (!firstPath) return
  const currentPath = unref(router.currentRoute).path
  if (currentPath.endsWith(firstPath)) return
  if (openWindow) window.open(firstPath, '_blank')
  else router.replace(firstPath)
}

export const reloadPage = () => {
  if (!router) return
  const currentRoute = unref(router.currentRoute)
  console.log('reloadPage', currentRoute.name)
  const next = {
    ...RedirectRoute,
    params: {
      redirect: currentRoute.name,
    },
  }
  router.replace(next)
}

export const jumpRoute = (
  route: Partial<{ fullPath: string; name: string; replace: boolean }>,
  params?: Recordable,
  query?: Recordable
) => {
  if (!router) return
  if (route.name === unref(router.currentRoute).name) return
  if (route) {
    const { name, fullPath, replace } = route
    const target: Recordable = name
      ? { name }
      : fullPath
        ? { path: fullPath }
        : { name: NotFoundErrorRoute.name }
    !isEmpty(params) && (target.params = params)
    !isEmpty(query) && (target.query = query)
    replace ? router.replace(target) : router.push(target)
  } else {
    router.push({
      name: NotFoundErrorRoute.name,
    })
  }
}

/**
 * 根据菜单树动态创建路由配置
 * @param menus 菜单树
 * @param router 路由实例
 * @param parentRouteName 父路由名称（默认为 'sub-app-root'）
 */
// export function createDynamicRoutesFromMenus(
//   menus: MenuTree[],
//   routerInstance: ReturnType<typeof createRouter>,
//   parentRouteName: string = 'sub-app-root'
// ): void {
//   if (!menus || menus.length === 0) {
//     console.warn('[Router] 菜单数据为空，不创建动态路由')
//     return
//   }

//   console.log('[Router] 开始创建动态路由, 菜单数量:', menus.length)

//   // 使用 import.meta.glob 预加载所有视图组件
//   const viewsModules = import.meta.glob('../views/**/*.{vue,tsx}')
//   menus.forEach(menu => {
//     // 过滤掉按钮类型（menuType === 2）和隐藏菜单（visible === 1）
//     if (menu.menuType === 2 || menu.visible === 1) {
//       console.log('[Router] 跳过菜单:', menu.menuName, 'menuType:', menu.menuType, 'visible:', menu.visible)
//       return
//     }

//     // 检查路由是否已存在
//     const routeName = menu.name || `menu-${menu.id}`
//     if (routerInstance.hasRoute(routeName)) {
//       console.warn('[Router] 路由已存在:', routeName)
//       return
//     }

//     // 动态加载组件
//     let routeComponent: (() => Promise<unknown>) | null = null
//     if (menu.component) {
//       // 处理组件路径格式
//       let componentPath = menu.component
//       if (componentPath.startsWith('/')) {
//         componentPath = componentPath.slice(1)
//       }

//       // 尝试匹配组件
//       const matchKeys = Object.keys(viewsModules).filter(key => {
//         const normalizedKey = key.replace('../views/', '').replace(/\.(vue|tsx)$/, '')
//         return normalizedKey === componentPath || normalizedKey === `${componentPath}/index`
//       })

//       if (matchKeys.length > 0) {
//         routeComponent = viewsModules[matchKeys[0]]
//         console.log('[Router] 组件匹配成功:', menu.component, '->', matchKeys[0])
//       } else {
//         console.warn('[Router] 组件未找到:', menu.component, '可用组件:', Object.keys(viewsModules).slice(0, 5).join(', '), '...')
//       }
//     }

//     // 创建路由配置
//     const route: RouteRecordRaw = {
//       path: menu.path.startsWith('/') ? menu.path.slice(1) : menu.path, // 去掉前导斜杠，因为是子路由
//       name: routeName,
//       component: routeComponent || (() => import('@/views/exception/ComponentNotFound.vue')),
//       meta: {
//         title: menu.menuName,
//         icon: menu.icon,
//         menuId: menu.id,
//         appKey: menu.appKey,
//         isCache: menu.isCache === 0, // 0缓存 1不缓存
//       },
//       children: undefined, // 子路由会在下一步递归处理
//     }

//     // 添加路由到父路由
//     try {
//       routerInstance.addRoute(parentRouteName, route)
//       console.log('[Router] 添加路由成功:', route.name, 'path:', route.path)
//     } catch (error) {
//       console.error('[Router] 添加路由失败:', route.name, error)
//     }
//     alert(1212)
//     // 递归处理子菜单
//     if (menu.children && menu.children.length > 0) {

//       createDynamicRoutesFromMenus(menu.children, routerInstance, route.name as string)
//     }
//   })

//   console.log('[Router] 动态路由创建完成')
// }

export default router