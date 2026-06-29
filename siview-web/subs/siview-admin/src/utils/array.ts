/**
 * 数组工具函数
 */
export function arrayEqualsIgnoreSort(arr1: any[], arr2: any[]): boolean {
  if (arr1.length !== arr2.length) return false
  const sorted1 = [...arr1].sort()
  const sorted2 = [...arr2].sort()
  return sorted1.every((val, idx) => val === sorted2[idx])
}

export function isEqualIgnoreSort(a: any[], b: any[]): boolean {
  return arrayEqualsIgnoreSort(a, b)
}

export function uniqueArray<T>(arr: T[]): T[] {
  return [...new Set(arr)]
}

export function flattenArray<T>(arr: T[][]): T[] {
  return arr.flat()
}