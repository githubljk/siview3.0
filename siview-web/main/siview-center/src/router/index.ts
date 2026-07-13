import type { App } from "vue";

import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import { createRouterGuards } from "./router-guards";
import { createMicroAppGuard } from "./guards/microAppGuard";
import {
  LoginRoute,
  BranchLoginRoute,
  RedirectRoute,
  NotFoundErrorRoute,
  UnauthorizedRoute,
  ForbiddenRoute,
  ServerErrorRoute,
} from "./constant";
import { isEmpty } from "lodash-es";
import { BASE_APP_ROUTE_PREFIX, DEAFAULT_ROUTE_PATH_AFTER_LOGIN, BASE_ROOT_NAME, MICRO_APP_CATCHALL_NAME } from './constant'

// hooks
import { useUserInfo } from "@/hooks";

// enums
import { AppKeyEnum } from "@/enums";


export * from "./constant";
export * from "./component";




// 基础路由 - 包含布局组件
const routes: RouteRecordRaw[] = [
  // 独立路由, 登录页面 - 不需要布局
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/login.vue"),
    meta: {
      title: "登录 | SiView",
      requiresAuth: false,
    },
  },
  // 分支登录路由 - /login/:appKey/:branchKey
  BranchLoginRoute as RouteRecordRaw,
  // 独立路由 - 应用卡片页面
  {
    path: BASE_APP_ROUTE_PREFIX,
    name: "appCardRoot",
    component: () => import("@/layout/AppCardLayout.vue"),
    redirect: BASE_APP_ROUTE_PREFIX + '/app-card',
    meta: {
      title: "我的应用",
      appKey: AppKeyEnum.SIVIEW_BASE,
    },
    children: [
      // 应用卡片页面
      {
        path: "app-card",
        name: "appCard",
        component: () => import("@/views/app-card/index.vue"),
        meta: {
          title: "我的应用",
          appKey: AppKeyEnum.SIVIEW_BASE,
        },
      },
    ]
  },
  // 基座应用根路由 - 包含布局组件和动态子路由
  {
    path: BASE_APP_ROUTE_PREFIX,
    name: BASE_ROOT_NAME,
    component: () => import("@/layout/BaseLayout.vue"),
    redirect: `${BASE_APP_ROUTE_PREFIX}/app-card`,
    meta: {
      title: "SiView",
      appKey: AppKeyEnum.SIVIEW_BASE,
    },
    children: [
      // 动态路由会通过 router.addRoute 添加到这里

      // 静态路由, 个人中心页面 - 包含布局组件
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/profile/index.vue'),
        meta: {
          title: '个人中心',
          appKey: AppKeyEnum.SIVIEW_BASE,
          requiresAuth: true,
        },
      },
      // 子应用通配路由 - 必须放在最后，确保基座应用路由优先匹配
      // 子应用的实际渲染由 BaseLayout 根据路由判断处理
      {
        path: ":appKey/:pathMatch(.*)*",
        name: MICRO_APP_CATCHALL_NAME,
        component: () => import("@/views/micro-app/EmptyMicroApp.vue"),
        props: true,
        meta: {
          title: "子应用",
          isMicroApp: true,
        },
      },
    ],
  },
  // 根路径重定向到基座应用（应用卡片页面）
  {
    path: "/",
    redirect: DEAFAULT_ROUTE_PATH_AFTER_LOGIN,
  },
  // 错误页面
  NotFoundErrorRoute as RouteRecordRaw,
  UnauthorizedRoute as RouteRecordRaw,
  ForbiddenRoute as RouteRecordRaw,
  ServerErrorRoute as RouteRecordRaw,
  RedirectRoute as RouteRecordRaw,
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export function setupRouter(app: App) {
  app.use(router);
  createRouterGuards(router);
  createMicroAppGuard(router);
  // 基座应用的 router，使用两个全局变量确保子应用不会覆盖
  window.$router = router;
  window.$baseRouter = router; // 备用变量，专门用于基座应用
}

export const toLoginPage = (_message?: string) => {
  if (LoginRoute.name === unref(router.currentRoute).name) return;
  useUserInfo().clear();
  router.replace(LoginRoute);
};

export const toRootPage = (openWindow = false) => {
  const mainPath = "/";
  if (mainPath === unref(router.currentRoute).path) return;
  if (openWindow) window.open(mainPath, "_blank");
  else router.replace(mainPath);
};

export const reloadPage = () => {
  const currentRoute = unref(router.currentRoute);
  console.log("reloadPage", currentRoute.name);
  const next = {
    ...RedirectRoute,
    params: {
      redirect: currentRoute.name,
    },
  };
  router.replace(next);
};

export const jumpRoute = (
  route: Partial<{ fullPath: string; name: string; replace: boolean }>,
  params?: Recordable,
  query?: Recordable,
) => {
  if (route.name === unref(router.currentRoute).name) return;
  if (route) {
    const { name, fullPath, replace } = route;
    const target: Recordable = name
      ? { name }
      : fullPath
        ? { path: fullPath }
        : { name: NotFoundErrorRoute.name };
    !isEmpty(params) && (target.params = params);
    !isEmpty(query) && (target.query = query);
    replace ? router.replace(target) : router.push(target);
  } else {
    router.push({
      name: NotFoundErrorRoute.name,
    });
  }
};

export default router;
