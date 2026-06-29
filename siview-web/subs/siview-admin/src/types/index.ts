/**
 * 设备类型定义
 * 用于描述物联网设备的各种属性
 */
export interface Device {
  id: string
  name: string
  code: string
  type: 'sensor' | 'actuator' | 'gateway' | 'controller'
  status: 'online' | 'offline' | 'maintenance'
  location: string
  battery: number
  lastActiveTime: string
  description?: string
  temperature?: number
  humidity?: number
}

/**
 * 告警类型定义
 * 用于描述设备告警信息
 */
export interface Alarm {
  id: string
  title: string
  level: 'critical' | 'warning' | 'info'
  deviceId: string
  deviceName: string
  description: string
  status: 'pending' | 'processed' | 'ignored'
  createTime: string
}

/**
 * 运维工单类型定义
 * 用于描述设备运维工单信息
 */
export interface WorkOrder {
  id: string
  title: string
  deviceId: string
  deviceName: string
  type: 'inspection' | 'maintenance' | 'repair' | 'replace'
  status: 'pending' | 'processing' | 'completed'
  priority: 'high' | 'medium' | 'low'
  createTime: string
}

/**
 * 用户类型定义
 * 用于描述登录用户信息
 */
export interface User {
  id: string
  username: string
  email: string
  roles: string[]
  token?: string
}

/**
 * 登录表单类型定义
 */
export interface LoginForm {
  username: string
  password: string
}

/**
 * 设备统计数据类型定义
 */
export interface DeviceStats {
  total: number
  online: number
  offline: number
  maintenance: number
}

/**
 * 图表数据类型定义
 */
export interface ChartData {
  name: string
  value: number
}

/**
 * 时间序列数据点类型定义
 */
export interface DataPoint {
  time: string
  value: number
}
