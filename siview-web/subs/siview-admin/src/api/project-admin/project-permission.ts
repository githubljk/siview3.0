/**
 * 项目权限管理 API
 */
import type { ProjectPermission } from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/project/permission'

/**
 * 权限列表查询
 */
export function listProjectPermission(data: Partial<ProjectPermission> = {}) {
  return http.request<ProjectPermission[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * 权限树查询
 */
export function getPermissionTree() {
  return http.request<ProjectPermission[]>({
    url: `${PREFIX}/tree`,
    method: 'POST',
  })
}

/**
 * 新增权限
 */
export function createProjectPermission(data: ProjectPermission) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/**
 * 修改权限
 */
export function updateProjectPermission(data: ProjectPermission) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/**
 * 删除权限
 */
export function deleteProjectPermission(sign: string) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${sign}`,
    method: 'POST',
  })
}

/**
 * 权限详情
 */
export function getPermissionDetail(sign: string) {
  return http.request<ProjectPermission>({
    url: `${PREFIX}/${sign}`,
    method: 'GET',
  })
}

/**
 * 校验权限标识唯一性
 */
export function checkPermissionSignUnique(sign: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkSignUnique`,
    method: 'GET',
    params: { sign },
  })
}
