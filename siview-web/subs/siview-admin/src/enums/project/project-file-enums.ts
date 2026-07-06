/** 文件类型枚举 */
export enum FileTypeEnum {
  /** 普通 */
  GENERAL = 0,
  /** 图片 */
  IMAGE = 1,
  /** 文档 */
  DOCUMENT = 2,
  /** 视频 */
  VIDEO = 3,
  /** 音频 */
  AUDIO = 4,
  /** 压缩包 */
  ARCHIVE = 5,
}

export const FILE_TYPE_LABEL: Record<number, string> = {
  [FileTypeEnum.GENERAL]: '普通',
  [FileTypeEnum.IMAGE]: '图片',
  [FileTypeEnum.DOCUMENT]: '文档',
  [FileTypeEnum.VIDEO]: '视频',
  [FileTypeEnum.AUDIO]: '音频',
  [FileTypeEnum.ARCHIVE]: '压缩包',
}

export const FILE_TYPE_OPTIONS = Object.entries(FILE_TYPE_LABEL).map(([value, label]) => ({
  label,
  value: Number(value),
}))

export const FILE_TYPE_TAG_TYPE: Record<number, 'default' | 'info' | 'success' | 'warning' | 'error'> = {
  [FileTypeEnum.GENERAL]: 'default',
  [FileTypeEnum.IMAGE]: 'success',
  [FileTypeEnum.DOCUMENT]: 'info',
  [FileTypeEnum.VIDEO]: 'warning',
  [FileTypeEnum.AUDIO]: 'warning',
  [FileTypeEnum.ARCHIVE]: 'error',
}
