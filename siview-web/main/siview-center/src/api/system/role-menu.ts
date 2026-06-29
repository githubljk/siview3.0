/**
 * 角色菜单权限 API
 */
import type { RoleAssignVO } from '/#/type/system/role'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/platform/role'

/**
 * 分配角色菜单权限
 *
 * @description 为指定角色分配菜单访问权限
 * @param data - 角色权限分配请求体
 * @param data.roleId - 角色ID
 * @param data.menuIds - 菜单ID列表
 * @returns 无返回数据
 *
 * @example
 * ```ts
 * await assignRoleMenus({
 *   roleId: 1,
 *   menuIds: [100, 101, 102]
 * })
 * ```
 */
export function assignRoleMenus(data: RoleAssignVO) {
  return http.request<boolean>({
    url: `${PREFIX}/assignMenus`,
    method: 'POST',
    data,
  })
}

/**
 * 查询角色的菜单ID列表
 *
 * @description 获取指定角色已分配的菜单ID列表
 * @param roleId - 角色ID
 * @returns 菜单ID数组
 *
 * @example
 * ```ts
 * const { data } = await getRoleMenuIds(1)
 * // data: [100, 101, 102]
 * ```
 */
export function getRoleMenuIds(roleId: number) {
  return http.request<number[]>({
    url: `${PREFIX}/menuIds/${roleId}`,
    method: 'GET',
  })
}