
import { RouteRecordName } from 'vue-router'
import {
  RedirectPage,
  LoginPage,
  // MainLayout,
  // ProjectLayout,
  UnauthorizedPage,
  NotFoundErrorPage,
  ForbiddenPage,
  ServerErrorPage,
  // AppLayout
} from './component'
import { AppKeyEnum } from "@/enums";


/**
 * 基座应用路由路径枚举
 * 定义基座应用内部的所有路由路径
 */
export enum BaseAppRoute {
  /** 应用卡片页面 - 登录后首页 */
  APP_CARD = '/app-card',
  /** 系统管理 - 角色管理 */
  ROLE = '/system/role',
  /** 系统管理 - 角色应用权限 */
  ROLE_APP = '/system/role-app',
  /** 系统管理 - 角色菜单权限 */
  ROLE_MENU = '/system/role-menu',
  /** 系统管理 - 角色API权限 */
  ROLE_API = '/system/role-api',
  /** 系统管理 - 用户管理 */
  USER = '/system/user',
  /** 系统管理 - 部门管理 */
  DEPT = '/system/dept',
  /** 系统管理 - 字典类型 */
  DICT_TYPE = '/system/dict-type',
  /** 系统管理 - 字典数据 */
  DICT_DATA = '/system/dict-data',
  /** 系统管理 - 菜单管理 */
  MENU = '/system/menu',
  /** 应用管理 */
  APP = '/app/app',
  /** 应用分支管理 */
  APP_BRANCH = '/app/app-branch',
  /** 应用绑定微服务 */
  APP_SERVICE = '/app/app-service',
  /** 微服务管理 */
  SERVICE = '/service/service',
  /** 权限管理 */
  PERMISSION = '/service/permission',
  /** 个人中心 */
  PROFILE = '/profile',
}

export const RedirectRoute: AppRouteRecordRaw = {
  path: '/redirect',
  name: 'redirect',
  component: RedirectPage,
  meta: {
    title: 'Redirect',
    hideBreadcrumb: true,
  },
}

export const LoginRoute: AppRouteRecordRaw = {
  path: '/login',
  name: 'login',
  component: LoginPage,
  meta: {
    title: '登录 | SiView',
  },
}

export const BranchLoginRoute: AppRouteRecordRaw = {
  path: '/login/:appKey/:branchKey',
  name: 'branchLogin',
  component: () => import('@/views/branch-login.vue'),
  meta: {
    title: '分支登录 | SiView',
  },
}

// export const AppRoute: AppRouteRecordRaw = {
//   path: `/${BasePathEnum.APP}/:appName`,
//   name: 'app-frame',
//   // component: AppLayout,
//   component: () => import('@/views/login.vue'),
//   meta: {
//     title: 'Siview',
//   },
//   children: [
//     {
//       path: `/${BasePathEnum.APP}/:appName/:path(.*)*`,
//       name: 'app-frame-child',
//       // component: AppLayout,
//       component: () => import('@/views/login.vue'),
//       meta: {
//         title: 'Siview',
//       },
//     },
//   ],
// }

export const NotFoundErrorRoute: AppRouteRecordRaw = {
  path: '/404',
  name: 'not-found',
  hidden: true,
  component: NotFoundErrorPage,
  meta: {
    title: 'NOT FOUND',
    hideBreadcrumb: true,
  },
}

export const UnauthorizedRoute: AppRouteRecordRaw = {
  path: '/401',
  name: 'unauthorized',
  hidden: true,
  component: UnauthorizedPage,
  meta: {
    title: 'UNAUTHORIZED',
    hideBreadcrumb: true,
  },
}

export const ForbiddenRoute: AppRouteRecordRaw = {
  path: '/403',
  name: 'forbidden',
  hidden: true,
  component: ForbiddenPage,
  meta: {
    title: 'FORBIDDEN',
    hideBreadcrumb: true,
  },
}

export const ServerErrorRoute: AppRouteRecordRaw = {
  path: '/500',
  name: 'server-error',
  hidden: true,
  component: ServerErrorPage,
  meta: {
    title: 'SERVER ERROR',
    hideBreadcrumb: true,
  },
}

// export const ProjectChildRoute: AppRouteRecordRaw = {
//   path: `/${BasePathEnum.PROJECT}/:projectSign/:deploySign/:path`,
//   name: 'project-frame-child',
//   component: ProjectLayout,
//   meta: {
//     title: 'Siview',
//   }
// }

// export const ProjectRoute: AppRouteRecordRaw = {
//   path: `/${BasePathEnum.PROJECT}/:projectSign/:deploySign`,
//   name: 'project-frame',
//   component: ProjectLayout,
//   meta: {
//     title: 'Siview',
//   },
//   children: [
//     ProjectChildRoute
//   ]
// };

// export const MainRoute: AppRouteRecordRaw = {
//   path: '/dashboard',
//   name: 'dashboard',
//   component: Dashboard,
//   meta: {
//     title: 'SiView',
//   },
// }

// export const MatchAllRoute: AppRouteRecordRaw = {
//   path: '/:pathMatch(.*)*',
//   name: 'match-all',
//   redirect: '/404',
//   meta: {

//   }
// };

// export const RootRoute: AppRouteRecordRaw = {
//   path: '/',
//   name: 'root',
//   redirect: '/main',
//   meta: {
//     title: 'Siview',
//   },
//   children: [
//     // MainRoute,
//     LoginRoute,
//     AppRoute,
//     // ProjectRoute,
//     // ProjectChildRoute,
//     NotFoundErrorRoute,
//     UnauthorizedRoute,
//     ForbiddenRoute,
//     ServerErrorRoute,
//   ],
// }

// 路由白名单
export const whiteList: RouteRecordName[] = [LoginRoute.name, BranchLoginRoute.name]

/**
 * 基座应用路径前缀
 * 所有基座应用路由都以此为前缀
 */
export const BASE_APP_ROUTE_PREFIX = `/${AppKeyEnum.SIVIEW_BASE}`

/**
 * 系统管理默认入口路由
 * 点击系统管理按钮后跳转的页面
 */
export const SYSTEM_MANAGE_ENTRY_ROUTE = `${BASE_APP_ROUTE_PREFIX}${BaseAppRoute.USER}`

/**
 * 子应用路由前缀
 * 子应用路由格式: /siview-base/:appKey/*
 */
export const CHILD_APP_ROUTE_PREFIX = BASE_APP_ROUTE_PREFIX

/**
 * 登录后默认跳转页面
 * 即应用卡片页面,静态路由
 */
export const DEAFAULT_ROUTE_PATH_AFTER_LOGIN = `${BASE_APP_ROUTE_PREFIX}${BaseAppRoute.APP_CARD}`

// 基座应用根路由名称
export const BASE_ROOT_NAME = "base-root";
export const MICRO_APP_CATCHALL_NAME = 'micro-app-catchall'


