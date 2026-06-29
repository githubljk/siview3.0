import Mock from 'mockjs'
// @ts-ignore - types exist but TypeScript resolution issue
import type { Device, Alarm, WorkOrder, User } from '@/types'

const Random = Mock.Random

/**
 * 生成设备列表 Mock 数据
 * @param count 生成数量
 * @returns 设备数组
 */
export function generateDeviceList(count: number = 50): Device[] {
  const deviceTypes = ['sensor', 'actuator', 'gateway', 'controller'] as const
  const deviceStatuses = ['online', 'offline', 'maintenance'] as const
  const locations = [
    '一楼展厅',
    '二楼办公区',
    '三楼会议室',
    '四楼实验室',
    '地下室',
    '室外花园',
    '停车场',
    '仓库',
  ]

  const list: Device[] = []
  for (let i = 0; i < count; i++) {
    const status = deviceStatuses[Random.integer(0, 2)]
    list.push({
      id: `device-${i + 1}`,
      name: `${Random.cword(2, 4)}传感器-${i + 1}`,
      code: `DEV${String(i + 1).padStart(4, '0')}`,
      type: deviceTypes[Random.integer(0, 3)],
      status,
      location: Random.pick(locations),
      battery: status === 'offline' ? Random.integer(0, 30) : Random.integer(50, 100),
      lastActiveTime: Random.datetime(),
      description: Random.cparagraph(1, 2),
      temperature: Random.float(18, 35, 1, 1),
      humidity: Random.float(30, 80, 1, 1),
    })
  }
  return list
}

/**
 * 生成告警列表 Mock 数据
 * @param count 生成数量
 * @returns 告警数组
 */
export function generateAlarmList(count: number = 30): Alarm[] {
  const alarmLevels = ['critical', 'warning', 'info'] as const
  const alarmStatuses = ['pending', 'processed', 'ignored'] as const
  const alarmTitles = [
    '设备离线告警',
    '电量低告警',
    '温度异常告警',
    '湿度异常告警',
    '设备故障告警',
    '通信异常告警',
    '固件升级提醒',
    '设备校准提醒',
  ]

  const devices = generateDeviceList(10)
  const list: Alarm[] = []
  for (let i = 0; i < count; i++) {
    const device = Random.pick(devices)
    list.push({
      id: `alarm-${i + 1}`,
      title: Random.pick(alarmTitles),
      level: alarmLevels[Random.integer(0, 2)],
      deviceId: device.id,
      deviceName: device.name,
      description: Random.cparagraph(1, 2),
      status: alarmStatuses[Random.integer(0, 2)],
      createTime: Random.datetime(),
    })
  }
  return list
}

/**
 * 生成运维工单列表 Mock 数据
 * @param count 生成数量
 * @returns 工单数组
 */
export function generateWorkOrderList(count: number = 20): WorkOrder[] {
  const workOrderTypes = ['inspection', 'maintenance', 'repair', 'replace'] as const
  const workOrderStatuses = ['pending', 'processing', 'completed'] as const
  const workOrderPriorities = ['high', 'medium', 'low'] as const
  const workOrderTitles = [
    '设备定期巡检',
    '设备维护保养',
    '设备故障维修',
    '设备更换安装',
    '设备参数调试',
    '设备软件升级',
  ]

  const devices = generateDeviceList(10)
  const list: WorkOrder[] = []
  for (let i = 0; i < count; i++) {
    const device = Random.pick(devices)
    list.push({
      id: `WO${String(i + 1).padStart(4, '0')}`,
      title: Random.pick(workOrderTitles),
      deviceId: device.id,
      deviceName: device.name,
      type: workOrderTypes[Random.integer(0, 3)],
      status: workOrderStatuses[Random.integer(0, 2)],
      priority: workOrderPriorities[Random.integer(0, 2)],
      createTime: Random.datetime(),
    })
  }
  return list
}

/**
 * 生成用户信息 Mock 数据
 * @returns 用户对象
 */
export function generateUserInfo(): User {
  return {
    id: 'user-001',
    username: 'admin',
    email: 'admin@iot-platform.com',
    roles: ['admin'],
    token: 'mock-token-' + Random.guid(),
  }
}

/**
 * 生成时间序列数据（温度/湿度）
 * @param hours 小时数
 * @param baseValue 基础值
 * @param variance 波动范围
 * @returns 数据点数组
 */
export function generateTimeSeriesData(
  hours: number = 24,
  baseValue: number = 25,
  variance: number = 5
): { time: string; value: number }[] {
  const data: { time: string; value: number }[] = []
  const now = new Date()

  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000)
    data.push({
      time: time.toLocaleString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      value: Number((baseValue + Random.float(-variance, variance)).toFixed(1)),
    })
  }
  return data
}

/**
 * 获取设备统计数据
 * @returns 设备统计数据
 */
export function getDeviceStats() {
  const devices = generateDeviceList(100)
  return {
    total: devices.length,
    online: devices.filter(d => d.status === 'online').length,
    offline: devices.filter(d => d.status === 'offline').length,
    maintenance: devices.filter(d => d.status === 'maintenance').length,
  }
}

export default {
  generateDeviceList,
  generateAlarmList,
  generateWorkOrderList,
  generateUserInfo,
  generateTimeSeriesData,
  getDeviceStats,
}
