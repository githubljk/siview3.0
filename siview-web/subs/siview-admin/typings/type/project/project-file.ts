import type { User } from '../system/user'

/** ProjectFile 项目文件 */
export interface ProjectFile {
  /** 文件ID */
  id?: number

  /** 文件显示名 */
  fileName: string

  /** 文件存储名 */
  saveName?: string

  /** MinIO 对象键 */
  savePath?: string

  /** 文件后缀 */
  suffix?: string

  /** 文件大小（字节） */
  fileSize?: number

  /** MIME 类型 */
  mimeType?: string

  /** 文件 SHA512 */
  sha512?: string

  /** 文件类型 */
  type?: number

  /** 查询-文件名（模糊） */
  fileNameLike?: string

  /** 查询-上传起始时间 */
  startTime?: string

  /** 查询-上传截止时间 */
  endTime?: string

  /** 状态 */
  status?: number

  /** 备注 */
  remark?: string

  /** 显示顺序 */
  sort?: number

  /** 创建时间 */
  createTime?: string

  /** 更新时间 */
  updateTime?: string

  /** 创建者 */
  createBy?: string

  /** 更新者 */
  updateBy?: string

  /** 创建用户 */
  createUser?: User

  /** 更新用户 */
  updateUser?: User
}
