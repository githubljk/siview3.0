/**
 * 格式化日期时间
 * @param date 日期对象或日期字符串
 * @param format 格式化模板
 * @returns 格式化后的字符串
 */
export function formatDateTime(
  date: string | Date,
  format: string = 'YYYY-MM-DD HH:mm:ss'
): string {
  const d = typeof date === 'string' ? new Date(date) : date

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 格式化相对时间
 * @param date 日期对象或日期字符串
 * @returns 相对时间字符串
 */
export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diff = now.getTime() - d.getTime()

  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return `${days}天前`
  if (hours > 0) return `${hours}小时前`
  if (minutes > 0) return `${minutes}分钟前`
  return '刚刚'
}

/**
 * 获取设备状态文本
 * @param status 设备状态
 * @returns 状态文本
 */
export function getDeviceStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    online: '在线',
    offline: '离线',
    maintenance: '维护中',
  }
  return statusMap[status] || status
}

/**
 * 获取设备类型文本
 * @param type 设备类型
 * @returns 类型文本
 */
export function getDeviceTypeText(type: string): string {
  const typeMap: Record<string, string> = {
    sensor: '传感器',
    actuator: '执行器',
    gateway: '网关',
    controller: '控制器',
  }
  return typeMap[type] || type
}

/**
 * 获取告警级别文本
 * @param level 告警级别
 * @returns 级别文本
 */
export function getAlarmLevelText(level: string): string {
  const levelMap: Record<string, string> = {
    critical: '严重',
    warning: '警告',
    info: '普通',
  }
  return levelMap[level] || level
}

/**
 * 获取工单类型文本
 * @param type 工单类型
 * @returns 类型文本
 */
export function getWorkOrderTypeText(type: string): string {
  const typeMap: Record<string, string> = {
    inspection: '巡检',
    maintenance: '维护',
    repair: '维修',
    replace: '更换',
  }
  return typeMap[type] || type
}

/**
 * 获取工单优先级文本
 * @param priority 工单优先级
 * @returns 优先级文本
 */
export function getPriorityText(priority: string): string {
  const priorityMap: Record<string, string> = {
    high: '高',
    medium: '中',
    low: '低',
  }
  return priorityMap[priority] || priority
}

/**
 * 生成设备编号
 * @returns 设备编号字符串
 */
export function generateDeviceCode(): string {
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0')
  return `DEV${timestamp}${random}`
}

/**
 * 防抖函数
 * @param fn 要执行的函数
 * @param delay 延迟时间（毫秒）
 * @returns 防抖后的函数
 */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 300
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null

  return function (this: any, ...args: Parameters<T>) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

/**
 * 节流函数
 * @param fn 要执行的函数
 * @param delay 延迟时间（毫秒）
 * @returns 节流后的函数
 */
export function throttle<T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 300
): (...args: Parameters<T>) => void {
  let last = 0

  return function (this: any, ...args: Parameters<T>) {
    const now = Date.now()
    if (now - last >= delay) {
      last = now
      fn.apply(this, args)
    }
  }
}
