// @ts-ignore - moment is not installed, but used for array-to-date conversion
import moment from 'moment'
import { format } from 'date-fns'
import { clone } from 'lodash-es'

const DATE_TIME_FORMAT = 'yyyy-MM-dd HH:mm:ss'
const DATE_FORMAT = 'yyyy-MM-dd '

export function datetime2String(date: Date, formatStr = DATE_TIME_FORMAT): string {
  return format(date, formatStr)
}

export function date2String(date: Date, formatStr = DATE_FORMAT): string {
  return format(date, formatStr)
}

export function timestamp2String(timstamp: number, formatStr = DATE_TIME_FORMAT): string {
  return format(new Date(timstamp), formatStr)
}

export function array2String(array?: Array<number>): string {
  if (!array || array.length == 0) {
    return ''
  }
  const arr = clone(array)
  arr[1]--
  const date = moment(arr).toDate()
  return date.toLocaleString()
}
