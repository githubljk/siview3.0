import type { Permission } from '/#/type/system/permission'
import { http } from '@/utils/http/axios'
import { createPagingQueryUrl } from '@/utils/url'

const PREFIX = '/siview/platform/permission'

export function getPermissionPage(data: Partial<Permission>, pageInfo: PageHelperPageParams) {
  return http.request<PageHelperPageInfo<Permission>>({
    url: createPagingQueryUrl(`${PREFIX}/page`, pageInfo),
    method: 'POST',
    data,
  })
}

export function getPermissionList(data: Partial<Permission> = {}) {
  return http.request<Permission[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * 按服务编码获取API权限列表
 * @param serviceCode 服务编码（对应应用标识）
 */
export function getPermissionsByServiceCode(serviceCode: string) {
  return http.request<Permission[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data: { serviceCode },
  })
}

export function getPermissionDetail(id: number) {
  return http.request<Permission>({
    url: `${PREFIX}/${id}`,
    method: 'GET',
  })
}

export function createPermission(data: Permission) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

export function updatePermission(data: Permission) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

export function deletePermission(id: number) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

export function deletePermissionBatch(ids: number[]) {
  return http.request<boolean>({
    url: `${PREFIX}/deleteBatch`,
    method: 'POST',
    data: ids,
  })
}

export function updatePermissionStatus(id: number, status: number) {
  return http.request<boolean>({
    url: `${PREFIX}/updateStatus`,
    method: 'POST',
    params: { id, status },
  })
}

export function getRolePermissionIds(roleId: number) {
  return http.request<number[]>({
    url: `${PREFIX}/roleIds`,
    method: 'GET',
    params: { roleId },
  })
}