import { AppKeyEnum } from '@/enums'
import { BASE_APP_ROUTE_PREFIX } from '@/router/constant'

/**
 * 路由跳转辅助工具
 * 用于构建带有基座应用路径前缀的路由
 */

/** 基座应用路径前缀 */
const BASE_PATH = `/${AppKeyEnum.SIVIEW_BASE}`

/** 分支登录路由路径前缀 */
const BRANCH_LOGIN_PATH = '/login'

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

// /**
//  * 构建子应用路径
//  * @param appKey 子应用标识
//  * @param childPath 子应用内部路径
//  * @returns 完整路径
//  */
// export function buildChildAppPath(appKey: string, childPath: string = '/'): string {
//   const normalizedPath = childPath.startsWith('/') ? childPath : `/${childPath}`
//   return `${BASE_PATH}/${appKey}${normalizedPath}`
// }


/**
 * 从完整路径中提取子应用 appKey
 * @param fullPath 完整路径（如 '/siview-base/siview-alarm/list'）
 * @returns 子应用 appKey 或 null（如果不是子应用路径）
 */
export function extractChildAppKey(fullPath: string): string | null {
  if (!fullPath.startsWith(BASE_APP_ROUTE_PREFIX)) {
    return null
  }
  const remainingPath = fullPath.slice(BASE_APP_ROUTE_PREFIX.length)
  const segments = remainingPath.split('/').filter(Boolean)
  if (segments.length === 0) {
    return null
  }
  return segments[0]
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

// ============================================================
// 子应用新标签页打开
// ============================================================

/**
 * 构建分支登录入口 URL
 *
 * 格式: {origin}/login/{appKey}/{branchKey}
 *
 * 新标签页打开后会命中 BranchLoginRoute，路由守卫检测到已登录则
 * 自动调用 prepareBranchEntry 并重定向到 /siview-base/{appKey}/ 加载子应用。
 *
 * @param appKey 子应用标识
 * @param branchKey 分支标识
 * @returns 完整的分支登录 URL
 */
export function buildBranchEntryUrl(appKey: string, branchKey: string): string {
  const { origin } = window.location
  return `${origin}${BRANCH_LOGIN_PATH}/${appKey}/${branchKey}`
}

/**
 * 在新浏览器标签页中打开子应用
 *
 * 通过分支登录路由进入，已登录时由路由守卫自动引导至子应用页面。
 * 基座应用自身不通过此方式打开。
 *
 * @param appKey 子应用标识
 * @param branchKey 分支标识
 * @returns 打开成功返回 window 引用，被浏览器拦截则返回 null
 */
export function openChildAppInNewTab(appKey: string, branchKey: string): Window | null {
  if (!appKey || !branchKey) {
    window.$message?.warning('应用标识或分支标识缺失，无法打开子应用')
    return null
  }

  // 基座应用不需要在新标签页打开
  if (appKey === AppKeyEnum.SIVIEW_BASE) {
    window.$message?.warning('基座应用无需在新页面打开')
    return null
  }

  const url = buildBranchEntryUrl(appKey, branchKey)
  const win = window.open(url, '_blank')

  if (!win) {
    window.$message?.warning('新标签页被浏览器拦截，请允许弹出窗口后重试')
  }

  return win
}