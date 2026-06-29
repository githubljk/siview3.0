import { http } from '@/utils/http/axios'

/** 获取子应用 appToken 响应类型 */
export interface AppTokenResponse {
  accessToken: string
  expiresIn: number
}

/**
 * 使用 baseToken 请求子应用 appToken
 * @param data 包含子应用 appKey
 * @returns appToken 信息
 */
export function getAppToken(data: { appKey: string }) {
  return http.request<AppTokenResponse>({
    url: `/token/grant`,
    method: 'POST',
    data,
  })
}
