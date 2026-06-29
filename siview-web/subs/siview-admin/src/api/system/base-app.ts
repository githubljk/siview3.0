/**
 * 基础应用相关 API
 */
import { http } from '@/utils/http/axios'
import type { App } from '../../../typings/type/system/app'

const PREFIX = '/siview/platform/base-app'

export function getBaseAppList() {
  return http.request<App[]>({
    url: `${PREFIX}/list`,
    method: 'GET',
  })
}

export function getBaseAppDetail(appKey: string) {
  return http.request<App>({
    url: `${PREFIX}/${appKey}`,
    method: 'GET',
  })
}