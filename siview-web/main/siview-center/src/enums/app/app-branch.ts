/** 应用分支类型 */
export enum AppBranchTypeEnum {
    MAIN = 1, // 主分支
    NORMAL = 0, //普通分支
}

/** 分支预览图限制与允许类型 */
export const BRANCH_PREVIEW = {
  /** 允许的 MIME 类型 */
  ACCEPT: 'image/png,image/jpeg,image/webp',
  /** 最大文件大小（字节）5MB */
  MAX_SIZE: 5 * 1024 * 1024,
} as const

/** 分支预览图校验/上传结果文案 */
export const BRANCH_PREVIEW_MESSAGE = {
  OVER_SIZE: '预览图大小不能超过 5MB',
  INVALID_TYPE: '仅支持 PNG/JPEG/WebP 格式',
  UPLOAD_SUCCESS: '预览图上传成功',
  UPLOAD_FAIL: '预览图上传失败',
  LOAD_FAIL: '预览图加载失败',
} as const

/** 校验预览图文件，通过返回 null，否则返回错误文案 */
export function validateBranchPreviewFile(file: File): string | null {
  const allowed = BRANCH_PREVIEW.ACCEPT.split(',')
  if (!allowed.includes(file.type)) {
    return BRANCH_PREVIEW_MESSAGE.INVALID_TYPE
  }
  if (file.size > BRANCH_PREVIEW.MAX_SIZE) {
    return BRANCH_PREVIEW_MESSAGE.OVER_SIZE
  }
  return null
}

/** 应用卡片分支过滤模式 */
export enum BranchFilterModeEnum {
  /** 主分支 */
  MAIN = 'main',
  /** 普通分支 */
  NORMAL = 'normal',
}