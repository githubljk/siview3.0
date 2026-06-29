/**
 * 角色API权限
 */


import type { RoleAssignVO } from '/#/type/system/role'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/platform/role'




/**
 * 分配角色API权限
 *
 * @description 为指定角色分配后端API访问权限
 * @param data - 角色权限分配请求体
 * @param data.roleId - 角色ID
 * @param data.permissionIds - 权限ID列表（后端API权限标识）
 * @returns 无返回数据
 *
 * @example
 * ```ts
 * await assignRolePermissions({
 *   roleId: 1,
 *   permissionIds: [1001, 1002, 1003]
 * })
 * ```
 * todo: 参数有疑问
 */
export function assignRolePermissions(data: RoleAssignVO) {
  return http.request<boolean>({
    url: `${PREFIX}/assignPermissions`,
    method: 'POST',
    data,
  })
}

/**
 * 查询角色的API权限ID列表
 *
 * @description 获取指定角色已分配的后端API权限ID列表
 * @param roleId - 角色ID
 * @returns 权限ID数组
 *
 * @example
 * ```ts
 * const { data } = await getRolePermissionIds(1)
 * // data: [1001, 1002, 1003]
 * ```
 */
export function getRolePermissionIds(roleId: number) {
  return http.request<number[]>({
    url: `${PREFIX}/permissionIds/${roleId}`,
    method: 'GET',
  })
}

// 保持兼容性的旧函数名别名
export const assignPermissions = assignRolePermissions
export const getRolePermissions = getRolePermissionIds