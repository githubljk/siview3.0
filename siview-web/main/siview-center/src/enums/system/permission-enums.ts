/**
 * 权限管理相关枚举
 */

/** HTTP 方法枚举 */
export enum HttpMethodEnum {
  /** 全部方法 */
  ALL = 'ALL',
  /** GET 请求 */
  GET = 'GET',
  /** POST 请求 */
  POST = 'POST',
  /** PUT 请求 */
  PUT = 'PUT',
  /** DELETE 请求 */
  DELETE = 'DELETE',
  /** PATCH 请求 */
  PATCH = 'PATCH',
}

/** HTTP 方法选项（用于表单编辑，不包含"全部"选项） */
export const HTTP_METHOD_OPTIONS = [
  { label: 'GET', value: HttpMethodEnum.GET },
  { label: 'POST', value: HttpMethodEnum.POST },
  { label: 'PUT', value: HttpMethodEnum.PUT },
  { label: 'DELETE', value: HttpMethodEnum.DELETE },
  { label: 'PATCH', value: HttpMethodEnum.PATCH },
]

/** HTTP 方法选项（用于表单编辑，包含"全部"选项） */
export const HTTP_METHOD_OPTIONS_WITH_ALL = [
  { label: '全部', value: HttpMethodEnum.ALL },
  ...HTTP_METHOD_OPTIONS,
]

/** HTTP 方法搜索过滤选项（用于搜索栏，包含"全部"选项，value为undefined） */
export const HTTP_METHOD_FILTER_OPTIONS: Array<{ label: string; value: string | undefined }> = [
  { label: '全部方法', value: undefined },
  ...HTTP_METHOD_OPTIONS,
]

/** 权限状态枚举 */
export enum PermissionStatusEnum {
  /** 正常 */
  NORMAL = 0,
  /** 禁用 */
  DISABLED = 1,
}

/** 权限状态选项（用于下拉选择） */
export const PERMISSION_STATUS_OPTIONS: Array<{ label: string; value: number | undefined }> = [
  { label: '全部状态', value: undefined },
  { label: '正常', value: PermissionStatusEnum.NORMAL },
  { label: '禁用', value: PermissionStatusEnum.DISABLED },
]

/** 权限状态文本映射 */
export const PERMISSION_STATUS_TEXT_MAP = {
  [PermissionStatusEnum.NORMAL]: '正常',
  [PermissionStatusEnum.DISABLED]: '禁用',
}

/** 获取权限状态标签类型 */
export function getPermissionStatusTagType(status: number): 'success' | 'error' | 'warning' {
  if (status === PermissionStatusEnum.NORMAL) return 'success'
  if (status === PermissionStatusEnum.DISABLED) return 'error'
  return 'warning'
}

/** 获取权限状态文本 */
export function getPermissionStatusText(status: number): string {
  return PERMISSION_STATUS_TEXT_MAP[status] || '未知'
}