/**
 * 角色管理
 */
import type { Role } from '/#/type/system/role'
import { http } from '@/utils/http/axios'
import { createPagingQueryUrl } from '@/utils/url'

const PREFIX = '/siview/platform/role'

/**
 * 分页查询角色
 *
 * @description 根据条件分页查询角色列表
 * @param data - 查询条件（不包含分页参数）
 * @param pageInfo - 分页参数
 * @returns 分页结果
 */
export function getRolePage(data: Partial<Role>, pageInfo: PageHelperPageParams) {
  return http.request<PageHelperPageInfo<Role>>({
    url: createPagingQueryUrl(`${PREFIX}/page`, pageInfo),
    method: 'POST',
    data,
  })
}

/**
 * 列表查询角色
 *
 * @description 根据条件查询角色列表（不分页）
 * @param data - 查询条件
 * @returns 角色列表
 */
export function listAllRoles(data: Partial<Role> = {}) {
  return http.request<Role[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * @description 获取系统中所有有效角色列表
 * @returns 角色列表
 */
export function getAllRoles() {
  return http.request<Role[]>({
    url: `${PREFIX}/listAll`,
    method: 'GET',
  })
}

/**
 * 根据ID查询角色详情
 *
 * @description 获取指定角色的详细信息
 * @param id - 角色ID
 * @returns 角色详情
 */
export function getRoleDetail(id: number) {
  return http.request<Role>({
    url: `${PREFIX}/detail/${id}`,
    method: 'GET',
  })
}

/**
 * 新增角色
 *
 * @description 创建新角色
 * @param data - 角色信息
 * @returns 新增角色的ID
 */
export function createRole(data: Role) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/**
 * 修改角色
 *
 * @description 更新角色信息
 * @param data - 角色信息（必须包含id）
 * @returns 无返回数据
 */
export function updateRole(data: Role) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/**
 * 删除角色
 *
 * @description 删除指定角色
 * @param id - 角色ID
 * @returns 无返回数据
 */
export function deleteRole(id: number) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

/**
 * 批量删除角色
 *
 * @description 批量删除多个角色
 * @param ids - 角色ID数组
 * @returns 无返回数据
 */
export function deleteRoleBatch(ids: number[]) {
  return http.request<boolean>({
    url: `${PREFIX}/deleteBatch`,
    method: 'POST',
    data: ids,
  })
}

/**
 * 更新角色状态
 *
 * @description 启用或禁用角色
 * @param id - 角色ID
 * @param status - 状态值（0正常，1禁用）
 * @returns 无返回数据
 */
export function updateRoleStatus(id: number, status: number) {
  return http.request<boolean>({
    url: `${PREFIX}/updateStatus`,
    method: 'POST',
    params: { id, status },
  })
}

/**
 * 查询用户的权限标识集合
 *
 * @description 获取指定用户的角色权限标识列表
 * @param userName - 用户名
 * @returns 权限标识字符串数组
 */
export function getUserRoleKeys(userName: string) {
  return http.request<string[]>({
    url: `${PREFIX}/roleKeys/${userName}`,
    method: 'GET',
  })
}

/**
 * @description 根据用户名查询角色列表
 * @param userName - 用户名
 * @returns 角色列表
 */
export function getRolesByUserName(userName: string) {
  return http.request<Role[]>({
    url: `${PREFIX}/listByUserName/${userName}`,
    method: 'GET',
  })
}

/**
 * 校验角色名称唯一
 *
 * @description 检查角色名称是否已存在
 * @param roleName - 角色名称
 * @returns 是否唯一（true表示唯一，false表示已存在）
 */
export function checkRoleNameUnique(roleName: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkRoleNameUnique`,
    method: 'GET',
    params: { roleName },
  })
}

/**
 * 校验角色权限字符串唯一
 *
 * @description 检查角色权限字符串是否已存在
 * @param roleKey - 角色权限字符串
 * @returns 是否唯一（true表示唯一，false表示已存在）
 */
export function checkRoleKeyUnique(roleKey: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkRoleKeyUnique`,
    method: 'GET',
    params: { roleKey },
  })
}

// ============ 从 role-menu.ts 和 role-api.ts 导入的兼容性函数 ============
// 这些函数已移至独立的 API 文件，此处保留导入以维持兼容性

export { assignRoleMenus, getRoleMenuIds } from './role-menu'
// 注意: getRolePermissionIds 已在 role-api.ts 中导出，此处不再重复导出
export { assignRolePermissions } from './role-api'
export { assignRoleApps, getRoleAppKeys } from './role-app'

// 旧函数名兼容性导出
// export { assignMenus, getRoleMenus } from './role-menu'
export { assignPermissions, getRolePermissions } from './role-api'
export { rolesBindApps, getAppsByRoleId } from './role-app'