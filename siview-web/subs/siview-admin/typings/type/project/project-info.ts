import type { User } from '../system/user'

/** ProjectInfo 项目信息 */
export interface ProjectInfo {
  /** 项目ID */
  id?: number

  /** 项目名称 */
  name: string

  /** 项目唯一标识（不可修改） */
  sign: string

  /** 开始时间 */
  startTime?: number

  /** 结束时间 */
  endTime?: number

  /** 任务状态（从 Redis 实时查询）: CHECKING / EXECUTING / SUCCESS / FAILED */
  taskStatus?: string

  /** 状态 */
  status?: number

  /** 备注 */
  remark?: string

  /** 项目预览图路径 */
  previewImage?: string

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
