/**
 * Token localStorage 管理工具
 *
 * 统一管理基座 baseToken 和各子应用 appToken 的存取
 * 使用 createStorage 的 set/get 方法，存储格式与基座一致：{ value, expire }
 *
 * @module utils/token-storage
 */

import { toUpper } from 'lodash-es'
import { AppKeyEnum } from '@/enums'
import { createStorage } from '@/utils/storage'

const Storage = createStorage({ storage: localStorage })

/**
 * 创建 token 存储 key
 * 规则：${大写APPKEY}__ACCESS_TOKEN，其中 - 替换为 _
 * @param appKey 应用标识
 * @returns localStorage key
 */
export function createTokenKey(appKey: string): string {
  return `${toUpper(appKey)}__ACCESS_TOKEN`.replaceAll('-', '_')
}

/**
 * 获取指定应用的 token
 * @param appKey 应用标识
 * @returns token 字符串，不存在返回空字符串
 */
export function getToken(appKey: string): string {
  return Storage.get(createTokenKey(appKey)) || ''
}

/**
 * 保存指定应用的 token
 * @param appKey 应用标识
 * @param token token 值
 * @param expiresIn 有效时长（秒），默认 7 天
 */
export function saveToken(appKey: string, token: string, expiresIn?: number): void {
  if (!appKey || !token) return
  Storage.set(createTokenKey(appKey), token, expiresIn)
}

/**
 * 移除指定应用的 token
 * @param appKey 应用标识
 */
export function removeToken(appKey: string): void {
  Storage.remove(createTokenKey(appKey))
}

/**
 * 获取基座 baseToken
 * @returns baseToken 字符串
 */
export function getBaseToken(): string {
  return getToken(AppKeyEnum.SIVIEW_BASE)
}

/**
 * 获取子应用 appToken
 * @param appKey 子应用标识
 * @returns appToken 字符串，不存在返回空字符串
 */
export function getAppToken(appKey: string): string {
  return getToken(appKey)
}

/**
 * 保存子应用 appToken
 * @param appKey 子应用标识
 * @param token appToken 值
 * @param expiresIn 有效时长（秒），默认 7 天
 */
export function saveAppToken(appKey: string, token: string, expiresIn?: number): void {
  saveToken(appKey, token, expiresIn)
}

/**
 * 检查指定应用是否有有效的 token
 * @param appKey 应用标识
 * @returns 是否存在有效 token
 */
export function hasToken(appKey: string): boolean {
  return !!getToken(appKey)
}

/**
 * 检查子应用是否有有效的 appToken
 * @param appKey 子应用标识
 * @returns 是否存在有效 appToken
 */
export function hasAppToken(appKey: string): boolean {
  return hasToken(appKey)
}
