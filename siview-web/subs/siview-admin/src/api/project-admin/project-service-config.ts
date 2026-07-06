/**
 * 项目服务配置管理 API
 */
import type { ProjectServiceConfig } from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/project/serviceConfig'

/**
 * 配置列表查询
 */
export function listServiceConfig(data: Partial<ProjectServiceConfig> = {}) {
  return http.request<ProjectServiceConfig[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * 新增配置
 */
export function createServiceConfig(data: ProjectServiceConfig) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/**
 * 修改配置
 */
export function updateServiceConfig(data: ProjectServiceConfig) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/**
 * 删除配置
 */
export function deleteServiceConfig(id: number) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

/**
 * 配置详情
 */
export function getServiceConfigDetail(id: number) {
  return http.request<ProjectServiceConfig>({
    url: `${PREFIX}/${id}`,
    method: 'GET',
  })
}

/**
 * 修改配置状态
 */
export function updateServiceConfigStatus(data: ProjectServiceConfig) {
  return http.request<boolean>({
    url: `${PREFIX}/updateStatus`,
    method: 'POST',
    data,
  })
}
