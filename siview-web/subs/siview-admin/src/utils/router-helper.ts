import { AppKeyEnum } from '@/enums'

/**
 * 路由跳转辅助工具
 * 用于构建带有基座应用路径前缀的路由
 */

/** 基座应用路径前缀 */
const BASE_PATH = `/${AppKeyEnum.SIVIEW_BASE}`

/**
 * 构建基座应用路径
 * @param path 相对路径（如 '/system/role'）
 * @returns 完整路径（如 '/siview-base/system/role'）
 */
export function buildBaseAppPath(path: string): string {
  // 如果路径已经是完整路径（包含基座前缀），直接返回
  if (path.startsWith(BASE_PATH)) {
    return path
  }
  // 否则添加基座前缀
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${BASE_PATH}${normalizedPath}`
}

/**
 * 构建子应用路径
 * @param appKey 子应用标识
 * @param childPath 子应用内部路径
 * @returns 完整路径
 */
export function buildChildAppPath(appKey: string, childPath: string = '/'): string {
  const normalizedPath = childPath.startsWith('/') ? childPath : `/${childPath}`
  return `${BASE_PATH}/${appKey}${normalizedPath}`
}

/**
 * 获取基座应用路径前缀
 * @returns 基座路径前缀
 */
export function getBasePath(): string {
  return BASE_PATH
}

/**
 * 判断路径是否为基座应用路径
 * @param path 路径
 * @returns 是否为基座应用路径
 */
export function isBaseAppPath(path: string): boolean {
  return path.startsWith(BASE_PATH)
}

/**
 * 从完整路径中提取相对路径
 * @param fullPath 完整路径
 * @returns 相对路径
 */
export function extractRelativePath(fullPath: string): string {
  if (fullPath.startsWith(BASE_PATH)) {
    return fullPath.slice(BASE_PATH.length) || '/'
  }
  return fullPath
}