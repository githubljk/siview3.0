import type { AppVO } from '/#/type/system/app'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/platform/app'

/**
 * @description: 新增 App 应用
 */
export function insertApp(data: Partial<AppVO>) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/**
 * @description: 修改 App 应用
 */
export function updateApp(data: Partial<AppVO>) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/**
 * @description: 删除 App 应用
 */
export function deleteApp(appKey: string) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${appKey}`,
    method: 'POST',
  })
}

/**
 * @description: 获取 App 详情
 */
export function getAppDetail(appKey: string) {
  return http.request<AppVO>({
    url: `${PREFIX}/detail/${appKey}`,
    method: 'GET',
  })
}

/**
 * @description: 获取 App 列表
 */
export function getAppList() {
  return http.request<AppVO[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    params: {}
  })
}

/**
 * @description: 设置应用依赖的微服务（保存时调用）
 */
export function setAppServices(appKey: string, serviceCodes: string[]) {
  return http.request<boolean>({
    url: `${PREFIX}/${appKey}/services`,
    method: 'POST',
    data: serviceCodes,
  })
}