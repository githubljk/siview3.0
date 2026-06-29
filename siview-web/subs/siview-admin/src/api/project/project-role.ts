/**
 * 项目角色管理 API
 */
import type { ProjectRole } from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/core/project/role'

/**
 * 角色列表查询
 */
export function listProjectRole(data: Partial<ProjectRole> = {}) {
  return http.request<ProjectRole[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * 新增角色
 */
export function createProjectRole(data: ProjectRole) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/**
 * 修改角色
 */
export function updateProjectRole(data: ProjectRole) {
  return http.request<void>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/**
 * 删除角色
 */
export function deleteProjectRole(id: number) {
  return http.request<void>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

/**
 * 批量删除角色
 */
export function deleteProjectRoleBatch(ids: number[]) {
  return http.request<void>({
    url: `${PREFIX}/delete`,
    method: 'POST',
    data: ids,
  })
}

/**
 * 角色详情
 */
export function getProjectRoleDetail(id: number) {
  return http.request<ProjectRole>({
    url: `${PREFIX}/detail/${id}`,
    method: 'GET',
  })
}
