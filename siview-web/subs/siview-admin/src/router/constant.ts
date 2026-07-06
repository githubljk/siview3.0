import { RouteRecordName, RouteRecordRaw } from 'vue-router'
import {
  RedirectPage,
  LoginPage,
  ProjectCardPage,
  ProjectCorePage,
  // ProjectRolePage,
  // ProjectNodePage,
  // MainLayout,
  // ProjectLayout,
  UnauthorizedPage,
  NotFoundErrorPage,
  ForbiddenPage,
  ServerErrorPage,

  // AppLayout
} from './component'




// component
// import Dashboard from '@/views/Dashboard.vue'

// enums
import { BasePathEnum, AppKeyEnum } from '@/enums'


export const DEFAULT_ROUTE_PREFIX = `/${AppKeyEnum.SIVIEW_BASE}/${AppKeyEnum.SIVIEW_ADMIN}`
// 项目管理根部路由名
export const PROJECT_ADMIN_ROOT_ROUTE_NAME = 'project-admin-route-root'
// 项目详情根部路由名
export const PROJECT_CORE_ROOT_ROUTE_NAME = 'project-core-route-root'
// 项目卡片根路由名
export const PROJECT_CARD_ROOT_ROUTE_NAME = 'project-card-route-root'

export const RedirectRoute: AppRouteRecordRaw = {
  path: '/redirect',
  name: 'redirect',
  component: RedirectPage,
  meta: {
    title: 'Redirect',
    hideBreadcrumb: true,
  },
}


export const ProjectCardRoute: RouteRecordRaw = {
  path: '/project-card',
  name: PROJECT_CARD_ROOT_ROUTE_NAME,
  component: ProjectCardPage,
  meta: {
    title: 'project-card',
    hideBreadcrumb: true,
  },
}

// 项目详情路由
export const ProjectDetailRoute: RouteRecordRaw = {
  path: '/project-core',
  name: PROJECT_CORE_ROOT_ROUTE_NAME,
  component: ProjectCorePage,
  meta: {
    title: 'project-core',
    hideBreadcrumb: true,
  },
  children: [],
  // children: [{
  //   path: 'role',
  //   name: 'role',
  //   component: ProjectRolePage,
  //   meta: {
  //     title: 'role',
  //     hideBreadcrumb: true,
  //   }
  // },
  // {
  //   path: 'node',
  //   name: 'node',
  //   component: ProjectNodePage,
  //   meta: {
  //     title: 'node',
  //     hideBreadcrumb: true,
  //   }
  // }]
}


export const LoginRoute: AppRouteRecordRaw = {
  path: '/login',
  name: 'login',
  component: LoginPage,
  meta: {
    title: '登录 | SiView',
  },
}

export const AppRoute: AppRouteRecordRaw = {
  path: `/${BasePathEnum.APP}/:appName`,
  name: 'app-frame',
  // component: AppLayout,
  component: () => import('@/views/login.vue'),
  meta: {
    title: 'Siview',
  },
  children: [
    {
      path: `/${BasePathEnum.APP}/:appName/:path(.*)*`,
      name: 'app-frame-child',
      // component: AppLayout,
      component: () => import('@/views/login.vue'),
      meta: {
        title: 'Siview',
      },
    },
  ],
}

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
//   path: '/',
//   name: 'home',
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

export const RootRoute: AppRouteRecordRaw = {
  path: '/',
  name: 'root',
  redirect: '/main',
  meta: {
    title: 'Siview',
  },
  children: [
    // MainRoute,
    // LoginRoute,
    // AppRoute,
    // // ProjectRoute,
    // // ProjectChildRoute,
    // NotFoundErrorRoute,
    // UnauthorizedRoute,
    // ForbiddenRoute,
    // ServerErrorRoute,
  ],
}

// // 静态路由
// export const constantRoutes: AppRouteRecordRaw[] = [RootRoute, RedirectRoute]

// // 路由白名单
export const whiteList: RouteRecordName[] = [LoginRoute.name]
