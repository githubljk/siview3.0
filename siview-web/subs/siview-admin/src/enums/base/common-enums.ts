import { TagProps } from 'naive-ui'

export enum BooleanEnum {
  FALSE = 0,
  TRUE = 1,
}

export enum BooleanStrEnum {
  FALSE = '0',
  TRUE = '1',
}

export enum QueryTypeEnum {
  PRECISE = 0,
  FUZZY = 1,
}

export enum IsValidEnum {
  VALID = 0,
  INVALID = 1,
}

export enum IsAscEnum {
  ASC = 'asc',
  DESC = 'desc',
}

export enum StatusEnum {
  NORMAL = 0,
  FORBIDDEN = 1,
}

/** 通用状态选项（for NSelect） */
export const STATUS_OPTIONS = [
  { label: '正常', value: StatusEnum.NORMAL },
  { label: '停用', value: StatusEnum.FORBIDDEN },
]

/** 通用状态 Tag 类型映射 */
export const STATUS_TAG_TYPE: Record<number, TagProps['type']> = {
  [StatusEnum.NORMAL]: 'success',
  [StatusEnum.FORBIDDEN]: 'error',
}

/** 通用状态标签映射 */
export const STATUS_LABEL: Record<number, string> = {
  [StatusEnum.NORMAL]: '正常',
  [StatusEnum.FORBIDDEN]: '停用',
}

export enum StatusStrEnum {
  NORMAL = '0',
  FORBIDDEN = '1',
}

export enum IsDefaultEnum {
  YES = 'Y',
  NO = 'N',
}
