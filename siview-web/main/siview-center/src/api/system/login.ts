import { http } from '@/utils/http/axios'
import type { LoginParams, LoginResponse } from '/#/type/system/login'
import type { User } from '/#/type/system/user'
import type { App } from '/#/type/system/app'
/**
 * @description: 用户登录
 */
export async function login(
  params: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'>
) {
  return http.request<LoginResponse>(
    {
      url: `/login`,
      method: 'POST',
      data: params,
    },
    {
      withToken: false,
    }
  )
}

/**
 * @description: 分支登录 — 一次登录直接进入特定应用分支
 * @param params 用户名密码
 * @param pathParams appKey 和 branchKey
 */
export async function branchLogin(
  params: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'>,
  pathParams: { appKey: string; branchKey: string },
) {
  return http.request<LoginResponse>(
    {
      url: `/login/${pathParams.appKey}/${pathParams.branchKey}`,
      method: 'POST',
      data: params,
    },
    {
      withToken: false,
    }
  )
}

/**
 * @description: 用户登出
 */
export function logout() {
  return http.request<boolean>({
    url: `/logout`,
    method: 'POST',
  })
}

/**
 * @description: 获取用户基座应用令牌
 */
export function getUserToken() {
  return http.request<{ baseToken: string }>(
    {
      url: `/user/token`,
      method: 'POST',
    },
    {
      withToken: false,
    }
  )
}

/**
 * @description: 获取用户中心令牌
 */
export function getSiviewToken() {
  return http.request<{ baseToken: string }>(
    {
      url: `/sium/center/token`,
      method: 'POST',
    },
    {
      withToken: false,
    }
  )
}

/**
 * @description: 获取当前用户信息
 */
export function getUserInfo() {
  return http.request<User>({
    url: '/user/info',
    method: 'GET',
  })
}


/**
 * @description: 获取当前用户拥有的应用列表
 */
export function getUserApps() {
  return http.request<App[]>({
    url: '/user/apps',
    method: 'GET',
  })
}
