/**
 * 设备管理 API
 * 含设备属性、指令、事件子资源（含继承合并视图）
 */
import type {
  DeviceVO,
  DeviceAttributeVO,
  DeviceCommandVO,
  DeviceEventVO,
} from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/core/device'

/** 设备树（全量条件树） */
export function listDeviceTree(data: Partial<DeviceVO> = {}) {
  return http.request<DeviceVO[]>({
    url: `${PREFIX}/tree`,
    method: 'POST',
    data,
  })
}

/** 设备树（分页根级树） */
export function pageDeviceTree(data: Partial<DeviceVO> = {}) {
  return http.request<PageHelperPageInfo<DeviceVO>>({
    url: `${PREFIX}/tree/page`,
    method: 'POST',
    data,
  })
}

/** 设备列表 */
export function listDevice(data: Partial<DeviceVO> = {}) {
  return http.request<DeviceVO[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/** 设备详情（含设备自有物模型） */
export function getDeviceDetail(id: number) {
  return http.request<DeviceVO>({
    url: `${PREFIX}/detail/${id}`,
    method: 'GET',
  })
}

/** 新增设备 */
export function createDevice(data: DeviceVO) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/** 修改设备 */
export function updateDevice(data: DeviceVO) {
  return http.request<void>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/** 删除设备 */
export function deleteDevice(id: number) {
  return http.request<void>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

// ===== 设备属性 =====

/** 设备属性列表（仅设备自有） */
export function listDeviceAttribute(deviceId: number) {
  return http.request<DeviceAttributeVO[]>({
    url: `${PREFIX}/${deviceId}/attribute/list`,
    method: 'GET',
  })
}

/** 设备属性合并视图（设备自有 + 产品继承） */
export function getMergedDeviceAttribute(deviceId: number) {
  return http.request<Record<string, DeviceAttributeVO>>({
    url: `${PREFIX}/${deviceId}/attribute/merged`,
    method: 'GET',
  })
}

/** 新增设备属性 */
export function createDeviceAttribute(deviceId: number, data: DeviceAttributeVO) {
  return http.request<DeviceAttributeVO>({
    url: `${PREFIX}/${deviceId}/attribute/insert`,
    method: 'POST',
    data,
  })
}

/** 修改设备属性 */
export function updateDeviceAttribute(deviceId: number, data: DeviceAttributeVO) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/attribute/update`,
    method: 'POST',
    data,
  })
}

/** 删除设备属性 */
export function deleteDeviceAttribute(deviceId: number, attrKey: string) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/attribute/delete/${attrKey}`,
    method: 'POST',
  })
}

/** 批量删除设备属性 */
export function batchDeleteDeviceAttribute(deviceId: number, attrKeys: string[]) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/attribute/delete`,
    method: 'POST',
    data: attrKeys,
  })
}

// ===== 设备指令 =====

/** 设备指令列表（仅设备自有） */
export function listDeviceCommand(deviceId: number) {
  return http.request<DeviceCommandVO[]>({
    url: `${PREFIX}/${deviceId}/command/list`,
    method: 'GET',
  })
}

/** 设备指令合并视图（设备自有 + 产品继承） */
export function getMergedDeviceCommand(deviceId: number) {
  return http.request<Record<string, DeviceCommandVO>>({
    url: `${PREFIX}/${deviceId}/command/merged`,
    method: 'GET',
  })
}

/** 新增设备指令 */
export function createDeviceCommand(deviceId: number, data: DeviceCommandVO) {
  return http.request<DeviceCommandVO>({
    url: `${PREFIX}/${deviceId}/command/insert`,
    method: 'POST',
    data,
  })
}

/** 修改设备指令 */
export function updateDeviceCommand(deviceId: number, data: DeviceCommandVO) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/command/update`,
    method: 'POST',
    data,
  })
}

/** 删除设备指令 */
export function deleteDeviceCommand(deviceId: number, cmdKey: string) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/command/delete/${cmdKey}`,
    method: 'POST',
  })
}

/** 批量删除设备指令 */
export function batchDeleteDeviceCommand(deviceId: number, cmdKeys: string[]) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/command/delete`,
    method: 'POST',
    data: cmdKeys,
  })
}

// ===== 设备事件 =====

/** 设备事件列表（仅设备自有） */
export function listDeviceEvent(deviceId: number) {
  return http.request<DeviceEventVO[]>({
    url: `${PREFIX}/${deviceId}/event/list`,
    method: 'GET',
  })
}

/** 设备事件合并视图（设备自有 + 产品继承） */
export function getMergedDeviceEvent(deviceId: number) {
  return http.request<Record<string, DeviceEventVO>>({
    url: `${PREFIX}/${deviceId}/event/merged`,
    method: 'GET',
  })
}

/** 新增设备事件 */
export function createDeviceEvent(deviceId: number, data: DeviceEventVO) {
  return http.request<DeviceEventVO>({
    url: `${PREFIX}/${deviceId}/event/insert`,
    method: 'POST',
    data,
  })
}

/** 修改设备事件 */
export function updateDeviceEvent(deviceId: number, data: DeviceEventVO) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/event/update`,
    method: 'POST',
    data,
  })
}

/** 删除设备事件 */
export function deleteDeviceEvent(deviceId: number, eventKey: string) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/event/delete/${eventKey}`,
    method: 'POST',
  })
}

/** 批量删除设备事件 */
export function batchDeleteDeviceEvent(deviceId: number, eventKeys: string[]) {
  return http.request<void>({
    url: `${PREFIX}/${deviceId}/event/delete`,
    method: 'POST',
    data: eventKeys,
  })
}
