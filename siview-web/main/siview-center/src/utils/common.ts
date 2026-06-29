import type { App, Plugin } from 'vue'
import { isObject } from './is/index'
import {
  type DebouncedFunc,
  throttle as _throttle,
  ThrottleSettings,
  reduce,
  isEmpty,
} from 'lodash-es'
import { BooleanEnum } from '@/enums'

export const withInstall = <T>(component: T, alias?: string) => {
  const comp = component as any
  comp.install = (app: App) => {
    app.component(comp.name || comp.displayName, component as Component)
    if (alias) {
      app.config.globalProperties[alias] = component
    }
  }
  return component as T & Plugin
}

// dynamic use hook props
export function getDynamicProps<T, U>(props: T): Partial<U> {
  const ret: Recordable = {}

  Object.keys(props as object).map(key => {
    ret[key] = unref((props as Recordable)[key])
  })

  return ret as Partial<U>
}

export function deepMerge<T = any>(src: any = {}, target: any = {}): T {
  let key: string
  for (key in target) {
    src[key] = isObject(src[key]) ? deepMerge(src[key], target[key]) : (src[key] = target[key])
  }
  return src
}

/**
 * Sums the passed percentage to the R, G or B of a HEX color
 * @param {string} color The color to change
 * @param {number} amount The amount to change the color by
 * @returns {string} The processed part of the color
 */
function addLight(color: string, amount: number) {
  const cc = parseInt(color, 16) + amount
  const c = cc > 255 ? 255 : cc
  return c.toString(16).length > 1 ? c.toString(16) : `0${c.toString(16)}`
}

/**
 * Lightens a 6 char HEX color according to the passed percentage
 * @param {string} color The color to change
 * @param {number} amount The amount to change the color by
 * @returns {string} The processed color represented as HEX
 */
export function lighten(color: string, amount: number) {
  color = color.indexOf('#') >= 0 ? color.substring(1, color.length) : color
  amount = Math.trunc((255 * amount) / 100)
  return `#${addLight(color.substring(0, 2), amount)}${addLight(
    color.substring(2, 4),
    amount
  )}${addLight(color.substring(4, 6), amount)}`
}

/**
 * 去重
 * @param arrays
 * @returns
 */
export const removeDuplicate = (arrays: Array<string | number>) => {
  const result: Array<string | number> = []
  for (let index = 0; index < arrays.length; index++) {
    const item = arrays[index]
    !result.includes(item) && result.push(item)
  }
  return result
}

export function throttle<T extends (...args: any) => any>(
  func: T,
  wait = 300,
  options: ThrottleSettings = { trailing: false }
): DebouncedFunc<T> {
  return _throttle(func, wait, options)
}

/**
 * 字符串里的多重斜杠替换成单斜杠
 * @param value 需要替换字符串
 * @returns
 */
export function removeMultipleSlash(value: string): string {
  if (value) {
    return removeDoubleSlash(value)
  }
  return ''

  function removeDoubleSlash(value: string): string {
    let res = value.replace('//', '/')
    if (res.indexOf('//') >= 0) {
      return removeDoubleSlash(res)
    }
    return res
  }
}

/**
 * 添加字符串头的单斜杠
 * @param value 需要替换字符串
 * @returns
 */
export function addStartSlash(value: string): string {
  if (!value) {
    return '/'
  }
  if (!value.startsWith('/')) {
    value = `/${value}`
  }
  return value
}

/**
 * 除去字符串头的单斜杠
 * @param value 需要替换字符串
 * @returns
 */
export function removeStartSlash(value: string): string {
  if (!value) {
    return ''
  }
  if (value === '/') {
    return value
  }
  while (value.startsWith('/')) {
    value = value.substring(1, value.length)
  }
  return value
}

/**
 * 除去字符串尾的单斜杠
 * @param value 需要替换字符串
 * @returns
 */
export function removeEndSlash(value: string): string {
  if (!value) {
    return ''
  }
  if (value === '/') {
    return value
  }
  while (value.endsWith('/')) {
    value = value.substring(0, value.length - 1)
  }
  return value
}

/**
 * 特殊符号加上转义字符
 * @param s
 * @returns
 */
export const quote = (s: string): string => {
  return s.replace(/([.?*+^$'"/%[\]\\(){}|-])/g, '\\$1')
}

export const replaceAll = (source: string, oldStr: string, newStr: string) => {
  return source.replace(new RegExp(quote(oldStr), 'gm'), newStr)
}

export const enum2Bool = (value: BooleanEnum) => {
  if (BooleanEnum.TRUE == value) {
    return true
  }
  return false
}

export const map2Record = (map?: Map<string, any>): Recordable => {
  if (!map || !map.size) return {}
  return reduce(
    Array.from(map.entries()),
    (acc, [key, value]) => {
      acc[`${key}`] = value
      return acc
    },
    {}
  )
}

export const record2Map = (record?: Recordable): Map<string, any> => {
  if (!record || !Object.keys(record).length) return new Map()
  return reduce(
    record,
    (acc, curr, key) => {
      acc.set(key, curr)
      return acc
    },
    new Map<string, any>()
  )
}

export const record2Array = <T>(record?: Recordable): T[] => {
  if (isEmpty(record)) return []
  return Object.values(record)
}

export const array2Record = <T>(keyField: string, array?: T[]): Recordable => {
  if (isEmpty(array)) return {}
  return reduce(
    array,
    (acc, cur) => {
      acc[`${cur[`${keyField}`]}`] = cur
      return acc
    },
    {}
  )
}

export const hasKey = (record: Recordable, key: string): boolean => {
  return Object.prototype.hasOwnProperty.call(record, key)
}
