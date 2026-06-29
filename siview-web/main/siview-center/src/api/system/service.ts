/**
 * 微服务管理 API
 */
import type { Service, ServicePageQuery } from '/#/type/system/service'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/platform/service'

/**
 * 微服务分页查询
 */
export function getServicePage(data: ServicePageQuery) {
  return http.request<PageHelperPageInfo<Service>>({
    url: `${PREFIX}/page`,
    method: 'POST',
    data: {
      ...data,
      pageNum: data.pageNum || 1,
      pageSize: data.pageSize || 10,
    },
  })
}

/**
 * 微服务列表查询
 */
export function getServiceList(data: Partial<Service> = {}) {
  return http.request<Service[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * 根据服务编码获取详情
 */
export function getServiceDetail(serviceCode: string) {
  return http.request<Service>({
    url: `${PREFIX}/${serviceCode}`,
    method: 'GET',
  })
}

/**
 * 新增微服务
 */
export function createService(data: Service) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/**
 * 修改微服务
 */
export function updateService(data: Service) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/**
 * 删除微服务
 */
export function deleteService(serviceCode: string) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${serviceCode}`,
    method: 'POST',
  })
}