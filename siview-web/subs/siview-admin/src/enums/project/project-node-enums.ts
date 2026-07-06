/** 节点类型枚举 */
export enum NodeTypeEnum {
  /** 目录 */
  DIRECTORY = 0,
  /** 节点 */
  NODE = 1,
}

export const NODE_TYPE_LABEL: Record<number, string> = {
  [NodeTypeEnum.DIRECTORY]: '目录',
  [NodeTypeEnum.NODE]: '节点',
}

export const NODE_TYPE_OPTIONS = Object.entries(NODE_TYPE_LABEL).map(([value, label]) => ({
  label,
  value: Number(value),
}))

export const NODE_TYPE_TAG_TYPE: Record<number, 'info' | 'success'> = {
  [NodeTypeEnum.DIRECTORY]: 'info',
  [NodeTypeEnum.NODE]: 'success',
}
