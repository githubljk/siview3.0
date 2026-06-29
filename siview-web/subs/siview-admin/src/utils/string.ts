import { isInteger } from 'lodash-es'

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
    const res = value.replace('//', '/')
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
export function quote(s: string): string {
  return s.replace(/([.?*+^$'"/%[\]\\(){}|-])/g, '\\$1')
}

export function replaceAll(source: string, oldStr: string, newStr: string) {
  return source.replace(new RegExp(quote(oldStr), 'gm'), newStr)
}

export function noSideSpace(value: string) {
  return !value.startsWith(' ') && !value.endsWith(' ')
}

export function splitAndGetFirst(value: string, separator: string): string {
  if (!value?.length) return ''
  const temp = value.split(separator)
  return temp[0]
}

export function splitAndGetLast(value: string, separator: string) {
  if (!value?.length) return ''
  const temp = value.split(separator)
  return temp[temp.length - 1]
}

export function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function toExponential(num?: number): string {
  if (num === undefined) return ''
  return isInteger(num) ? num.toString() : num.toExponential()
}
