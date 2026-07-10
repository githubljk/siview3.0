/**
 * 子应用 props 与 token 构建工具
 * URL 处理已迁出到 url-utils.ts，注册流程迁出到 microAppService.ts
 */

import type { App } from '/#/type/system/app'
import { AppKeyEnum } from '@/enums'
import { buildBaseAppPath } from '@/utils/router-helper'
import { DEAFAULT_ROUTE_PATH_AFTER_LOGIN, BaseAppRoute } from '@/router/constant'
import { DEFAULT_MICRO_APP_CONFIG } from '@/plugins/micro-frontend/const'
import { useUserStore } from '@/store/modules/user'
import {
  getAppToken as readAppToken,
  hasAppToken,
  saveAppToken,
} from '@/utils/token-storage'
import { getAppToken as requestAppToken } from '@/api/system/token'

/** 基座应用标识（向后兼容导出） */
export const BASE_APP_KEY = AppKeyEnum.SIVIEW_BASE

/**
 * 按需获取子应用 appToken：localStorage 命中直接返回，否则调 /token 接口请求
 */
export async function getAppToken(appKey: string): Promise<string> {
  if (hasAppToken(appKey)) return readAppToken(appKey)

  try {
    const resp = await requestAppToken({ appKey })
    if (resp?.success && resp.data?.baseTokenInfo) {
      const { baseTokenInfo } = resp.data
      saveAppToken(appKey, baseTokenInfo.token, baseTokenInfo.expiresIn)
      return baseTokenInfo.token
    }
    console.warn('[config] appToken 请求失败:', resp)
  } catch (e) {
    console.error('[config] appToken 请求异常:', e)
  }
  return ''
}

/**
 * 构建传给子应用的 props（不含容器、entry —— 那两个由 service 拼接）
 */
export function buildMicroAppProps(
  app: App,
  baseToken: string,
  appToken: string,
): Record<string, any> {
  const { getUserInfo, requestUserInfo } = useUserStore()
  return {
    ...DEFAULT_MICRO_APP_CONFIG,
    appInfo: app,
    appName: app.appName,
    baseToken,
    appToken,
    userInfo: getUserInfo,
    requestUserInfo,
    getIsDark: () => !document.documentElement.classList.contains('light'),
    onThemeChange: (isDark: boolean) => {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
      const html = document.documentElement
      if (isDark) html.classList.remove('light')
      else html.classList.add('light')
      window.dispatchEvent(
        new CustomEvent('base-app:theme-change', { detail: { isDark } }),
      )
    },
    goToHomePage: () => {
      window.$baseRouter?.push(DEAFAULT_ROUTE_PATH_AFTER_LOGIN)
    },
    goToProfile: () => {
      window.$baseRouter?.push(buildBaseAppPath(BaseAppRoute.PROFILE))
    },
    logout: async () => {
      await useUserStore().logout()
    },
  }
}
