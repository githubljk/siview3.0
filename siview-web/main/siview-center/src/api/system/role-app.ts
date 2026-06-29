/**
 * 角色应用权限
 */

import type { RoleAssignVO } from '/#/type/system/role'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/platform/role'

/**
 * 分配角色应用权限
 *
 * @description 为指定角色分配应用访问权限
 * @param data - 角色权限分配请求体
 * @param data.roleId - 角色ID
 * @param data.appKeys - 应用标识列表
 * @returns 无返回数据
 *
 * @example
 * ```ts
 * await assignRoleApps({
 *   roleId: 1,
 *   appKeys: ['app-key-1', 'app-key-2']
 * })
 * ```
 */
export function assignRoleApps(data: RoleAssignVO) {
  return http.request<boolean>({
    url: `${PREFIX}/assignApps`,
    method: 'POST',
    data,
  })
}

/**
 * 查询角色的应用标识列表
 *
 * @description 获取指定角色已分配的应用标识列表
 * @param roleId - 角色ID
 * @returns 应用标识字符串数组
 *
 * @example
 * ```ts
 * const { data } = await getRoleAppKeys(1)
 * // data: ['app-key-1', 'app-key-2']
 * ```
 *
 * @note 此接口在 backend-api.md 文档中未记录，为项目中自定义接口
 */
export function getRoleAppKeys(roleId: number) {
  return http.request<string[]>({
    url: `${PREFIX}/appKeys/${roleId}`,
    method: 'GET',
  })
}

// 保持兼容性的旧函数名别名
export const rolesBindApps = assignRoleApps
export const getAppsByRoleId = getRoleAppKeys