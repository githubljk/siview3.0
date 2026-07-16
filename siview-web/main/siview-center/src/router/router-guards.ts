import type { RouteRecordRaw, Router } from "vue-router";
import { useAsyncRouteStoreWithOut } from "@/store/modules/asyncRoute";
import { useMicroAppStoreWithOut } from "@/store/modules/microApp";
import { useUserStoreWithOut } from "@/store/modules/user";
import { whiteList, LoginRoute, NotFoundErrorRoute } from "@/router";
import { BranchLoginRoute } from '@/router/constant';
import { isEmpty } from "lodash-es";
import { useUserInfo } from "@/hooks";
import { startQiankun } from "@/plugins/micro-frontend/registerApps";
import { prepareBranchEntry } from '@/plugins/micro-frontend/microAppService'
import { AppKeyEnum } from "@/enums";
import { extractChildAppKey } from '@/utils/router-helper'
import { DEAFAULT_ROUTE_PATH_AFTER_LOGIN } from '@/router/constant'
import { BASE_ROOT_NAME, MICRO_APP_CATCHALL_NAME } from './index';

const routeStore = useAsyncRouteStoreWithOut();
const microAppStore = useMicroAppStoreWithOut();
const userStore = useUserStoreWithOut();

const BASE_PATH = `/${AppKeyEnum.SIVIEW_BASE}`;

function getChildAppKey(path: string): string | null {
  const potentialAppKey = extractChildAppKey(path);
  if (!potentialAppKey) return null;
  if (potentialAppKey === AppKeyEnum.SIVIEW_BASE) return null;
  if (userStore.getUserApps.some(app => app.appKey === potentialAppKey)) {
    return potentialAppKey;
  }
  return null;
}

async function loadMenuAndRoutes(router: Router) {
  const { needUpdateUserInfo, requestUserInfo } = useUserInfo();

  await Promise.all([
    unref(needUpdateUserInfo) ? requestUserInfo() : Promise.resolve(),
    userStore.getUserApps.length === 0 ? userStore.requestUserApps() : Promise.resolve(),
  ]);

  return loadRoutes(router);
}

async function loadRoutes(router: Router) {
  if (!routeStore.getToUpdateMenus) {
    return null;
  }
  const routes = await routeStore.requestRoutes();

  if (!isEmpty(routes)) {
    const catchallRoute = router.getRoutes().find((r) => r.name === MICRO_APP_CATCHALL_NAME);
    if (catchallRoute) {
      router.removeRoute(MICRO_APP_CATCHALL_NAME);
    }

    routes.forEach((route) => {
      router.addRoute(BASE_ROOT_NAME, route as RouteRecordRaw);
    });

    if (catchallRoute) {
      router.addRoute(BASE_ROOT_NAME, catchallRoute);
    }

    const firstRoute = routes[0];
    return firstRoute.fullPath || firstRoute.path;
  }
  return null;
}

export function createRouterGuards(router: Router) {
  const { checkToken, clear } = useUserInfo();

  router.beforeEach(async (to, _from) => {
    window.$loadingBar?.start();

    if (!checkToken()) {
      if (whiteList.includes(to.name as string)) {
        return true;
      }
      clear();
      return { path: LoginRoute.path, replace: true };
    }

    // 分支登录路由：已登录则直接进入子应用（未登录已在上方白名单放行）
    if (to.name === BranchLoginRoute.name) {
      const appKey = to.params.appKey as string
      const branchKey = to.params.branchKey as string
      try {
        const ok = await prepareBranchEntry(appKey, branchKey)
        if (ok) {
          return { path: `${BASE_PATH}/${appKey}/`, replace: true }
        }
      } catch (e) {
        console.warn('[路由守卫] prepareBranchEntry 失败:', e)
      }
      return { path: BASE_PATH, replace: true }
    }

    if (to.path === LoginRoute.path) {
      return { path: BASE_PATH, replace: true };
    }

    if (whiteList.includes(to.name as string)) {
      return true;
    }

    if (routeStore.getToUpdateMenus) {
      try {
        await loadMenuAndRoutes(router);

        if (to.path === "/" || to.path === BASE_PATH) {
          return { path: DEAFAULT_ROUTE_PATH_AFTER_LOGIN, replace: true };
        }

        const appKey = getChildAppKey(to.path);
        if (appKey) {
          await handleChildAppRoute(appKey);
          return true;
        }

        if (to.name === MICRO_APP_CATCHALL_NAME || to.matched.length === 0) {
          // 分离 path 和 query，避免 fullPath 中的 query 被当作 path 的一部分导致路由匹配失败
          return { path: to.path, query: to.query, hash: to.hash, replace: true };
        }

        return true;
      } catch (error) {
        console.error("加载菜单失败:", error);
        return { path: LoginRoute.path, replace: true };
      }
    }

    if (to.path === "/" || to.path === BASE_PATH) {
      return { path: DEAFAULT_ROUTE_PATH_AFTER_LOGIN, replace: true };
    }

    const appKey = getChildAppKey(to.path);
    if (appKey) {
      await handleChildAppRoute(appKey);
      return true;
    }

    if (to.matched.length === 0) {
      return { name: NotFoundErrorRoute.name, replace: true };
    }

    return true;
  });

  async function handleChildAppRoute(appKey: string): Promise<void> {
    console.log("[路由守卫] 处理子应用路由:", appKey);

    if (!(window as any).__QIANKUN_STARTED__) {
      await startQiankun({ prefetch: false });
    }

    microAppStore.setActiveApp(appKey);
  }

  router.afterEach((to) => {
    const title = to.meta?.title as string;
    if (title) {
      document.title = title + " | SiView";
    }
    window.$loadingBar?.finish();
  });

  router.onError((error) => {
    console.error("路由错误:", error);
    window.$loadingBar?.error();
  });
}
