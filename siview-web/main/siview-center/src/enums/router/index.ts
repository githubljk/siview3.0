// import { BaseAppRoute } from '@/router/constant'
// import { AppKeyEnum } from '@/enums'
// // import { extractChildAppKey } from '@/utils/router-helper'
// /**
//  * 路由路径枚举
//  * 统一管理基座应用的所有路由路径，避免硬编码
//  * @module enums/router-enums
//  */

// export const BASE_APP_ROUTE_PREFIX = `/${AppKeyEnum.SIVIEW_BASE}`

// /**
//  * 系统管理默认入口路由
//  * 点击系统管理按钮后跳转的页面
//  */
// export const SYSTEM_MANAGE_ENTRY_ROUTE = `${BASE_APP_ROUTE_PREFIX}${BaseAppRoute.USER}`

// /**
//  * 子应用路由前缀
//  * 子应用路由格式: /siview-base/:appKey/*
//  */
// export const CHILD_APP_ROUTE_PREFIX = BASE_APP_ROUTE_PREFIX

// // /**
// //  * 构建基座应用完整路径
// //  * @param path 相对路径（如 '/dashboard'）
// //  * @returns 完整路径（如 '/siview-base/dashboard'）
// //  */
// // export function buildBaseAppPath(path: string): string {
// //   // 如果路径已经是完整路径（包含基座前缀），直接返回
// //   if (path.startsWith(BASE_APP_ROUTE_PREFIX)) {
// //     return path
// //   }
// //   // 否则添加基座前缀
// //   const normalizedPath = path.startsWith('/') ? path : `/${path}`
// //   return `${BASE_APP_ROUTE_PREFIX}${normalizedPath}`
// // }



// // /**
// //  * 构建子应用完整路径
// //  * @param appKey 子应用标识
// //  * @param childPath 子应用内部路径（默认 '/'）
// //  * @returns 完整路径（如 '/siview-base/siview-alarm/list'）
// //  */
// // export function buildChildAppPath(appKey: string, childPath: string = '/'): string {
// //   const normalizedPath = childPath.startsWith('/') ? childPath : `/${childPath}`
// //   return `${CHILD_APP_ROUTE_PREFIX}/${appKey}${normalizedPath}`
// // }

// // /**
// //  * 从完整路径中提取子应用 appKey
// //  * @param fullPath 完整路径（如 '/siview-base/siview-alarm/list'）
// //  * @returns 子应用 appKey 或 null（如果不是子应用路径）
// //  */
// // export function extractChildAppKey(fullPath: string): string | null {
// //   if (!fullPath.startsWith(BASE_APP_ROUTE_PREFIX)) {
// //     return null
// //   }
// //   const remainingPath = fullPath.slice(BASE_APP_ROUTE_PREFIX.length)
// //   const segments = remainingPath.split('/').filter(Boolean)
// //   if (segments.length === 0) {
// //     return null
// //   }
// //   return segments[0]
// // }

// // /**
// //  * 判断路径是否为基座应用内部路由
// //  * @param fullPath 完整路径
// //  * @param baseAppRoutes 基座应用路由列表（用于判断是否为基座内部路由）
// //  * @returns 是否为基座应用路由
// //  */
// // export function isBaseAppInternalRoute(fullPath: string, baseAppRoutes: string[]): boolean {
// //   const appKey = extractChildAppKey(fullPath)
// //   if (!appKey) {
// //     return true // 根路径或无 appKey，是基座路由
// //   }
// //   // 检查 appKey 是否是基座应用的路由段（如 'dashboard', 'system' 等）
// //   const routeSegment = fullPath.slice(BASE_APP_ROUTE_PREFIX.length).split('/').filter(Boolean)[0]
// //   return baseAppRoutes.some(route => route.startsWith(`/${routeSegment}`))
// // }