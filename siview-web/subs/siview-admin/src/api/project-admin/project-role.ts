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

/**
 * 角色绑定用户（全量覆盖，空列表清空）
 */
export function bindRoleUsers(roleId: number, userNames: string[]) {
  return http.request<void>({
    url: `${PREFIX}/bindUsers`,
    method: 'POST',
    data: { roleId, userNames },
  })
}

/**
 * 角色绑定权限（全量覆盖，空列表清空）
 */
export function bindRolePermissions(roleId: number, permissionSigns: string[]) {
  return http.request<void>({
    url: `${PREFIX}/bindPermissions`,
    method: 'POST',
    data: { roleId, permissionSigns },
  })
}

/**
 * 角色绑定节点（全量覆盖，空列表清空）
 */
export function bindRoleNodes(roleId: number, nodeIds: number[]) {
  return http.request<void>({
    url: `${PREFIX}/bindNodes`,
    method: 'POST',
    data: { roleId, nodeIds },
  })
}
