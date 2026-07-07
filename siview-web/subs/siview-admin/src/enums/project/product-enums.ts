import { TagProps } from 'naive-ui'

/** 属性数据类型 */
export enum DataTypeEnum {
  INT = 0,
  LONG = 1,
  FLOAT = 2,
  DOUBLE = 3,
  STRING = 4,
  BOOLEAN = 5,
  DATE = 6,
}

/** 数据类型选项（for NSelect） */
export const DATA_TYPE_OPTIONS = [
  { label: 'INT', value: DataTypeEnum.INT },
  { label: 'LONG', value: DataTypeEnum.LONG },
  { label: 'FLOAT', value: DataTypeEnum.FLOAT },
  { label: 'DOUBLE', value: DataTypeEnum.DOUBLE },
  { label: 'STRING', value: DataTypeEnum.STRING },
  { label: 'BOOLEAN', value: DataTypeEnum.BOOLEAN },
  { label: 'DATE', value: DataTypeEnum.DATE },
]

/** 数据类型标签映射 */
export const DATA_TYPE_LABEL: Record<number, string> = {
  [DataTypeEnum.INT]: 'INT',
  [DataTypeEnum.LONG]: 'LONG',
  [DataTypeEnum.FLOAT]: 'FLOAT',
  [DataTypeEnum.DOUBLE]: 'DOUBLE',
  [DataTypeEnum.STRING]: 'STRING',
  [DataTypeEnum.BOOLEAN]: 'BOOLEAN',
  [DataTypeEnum.DATE]: 'DATE',
}

/** 属性来源类型 */
export enum SourceEnum {
  DB = 0,
  CONSTANT = 1,
  ACQUISITION = 2,
  CALCULATION = 3,
  STATISTICS = 4,
  BUSINESS = 5,
  ALARM = 6,
}

/** 来源类型选项 */
export const SOURCE_OPTIONS = [
  { label: '数据库', value: SourceEnum.DB },
  { label: '常量', value: SourceEnum.CONSTANT },
  { label: '采集', value: SourceEnum.ACQUISITION },
  { label: '计算', value: SourceEnum.CALCULATION },
  { label: '统计', value: SourceEnum.STATISTICS },
  { label: '业务', value: SourceEnum.BUSINESS },
  { label: '告警', value: SourceEnum.ALARM },
]

/** 来源类型标签映射 */
export const SOURCE_LABEL: Record<number, string> = {
  [SourceEnum.DB]: '数据库',
  [SourceEnum.CONSTANT]: '常量',
  [SourceEnum.ACQUISITION]: '采集',
  [SourceEnum.CALCULATION]: '计算',
  [SourceEnum.STATISTICS]: '统计',
  [SourceEnum.BUSINESS]: '业务',
  [SourceEnum.ALARM]: '告警',
}

/** 来源类型 Tag 映射 */
export const SOURCE_TAG_TYPE: Record<number, TagProps['type']> = {
  [SourceEnum.DB]: 'default',
  [SourceEnum.CONSTANT]: 'info',
  [SourceEnum.ACQUISITION]: 'success',
  [SourceEnum.CALCULATION]: 'warning',
  [SourceEnum.STATISTICS]: 'info',
  [SourceEnum.BUSINESS]: 'success',
  [SourceEnum.ALARM]: 'error',
}

/** 事件类型 */
export enum EventTypeEnum {
  INFO = 0,
  WARNING = 1,
  ERROR = 2,
}

/** 事件类型选项 */
export const EVENT_TYPE_OPTIONS = [
  { label: '信息', value: EventTypeEnum.INFO },
  { label: '警告', value: EventTypeEnum.WARNING },
  { label: '错误', value: EventTypeEnum.ERROR },
]

/** 事件类型标签映射 */
export const EVENT_TYPE_LABEL: Record<number, string> = {
  [EventTypeEnum.INFO]: '信息',
  [EventTypeEnum.WARNING]: '警告',
  [EventTypeEnum.ERROR]: '错误',
}

/** 事件类型 Tag 映射 */
export const EVENT_TYPE_TAG_TYPE: Record<number, TagProps['type']> = {
  [EventTypeEnum.INFO]: 'info',
  [EventTypeEnum.WARNING]: 'warning',
  [EventTypeEnum.ERROR]: 'error',
}

/** 设备类型 */
export enum DeviceTypeEnum {
  DIRECT = 0,
  GATEWAY = 1,
  SUB = 2,
}

/** 设备类型选项 */
export const DEVICE_TYPE_OPTIONS = [
  { label: '直连设备', value: DeviceTypeEnum.DIRECT },
  { label: '网关设备', value: DeviceTypeEnum.GATEWAY },
  { label: '子设备', value: DeviceTypeEnum.SUB },
]

/** 设备类型标签映射 */
export const DEVICE_TYPE_LABEL: Record<number, string> = {
  [DeviceTypeEnum.DIRECT]: '直连设备',
  [DeviceTypeEnum.GATEWAY]: '网关设备',
  [DeviceTypeEnum.SUB]: '子设备',
}

/** 设备类型 Tag 映射 */
export const DEVICE_TYPE_TAG_TYPE: Record<number, TagProps['type']> = {
  [DeviceTypeEnum.DIRECT]: 'success',
  [DeviceTypeEnum.GATEWAY]: 'info',
  [DeviceTypeEnum.SUB]: 'warning',
}
