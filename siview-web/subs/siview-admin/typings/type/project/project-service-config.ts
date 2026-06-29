import type { User } from '../user'

/** ProjectServiceConfig 项目服务配置 */
export interface ProjectServiceConfig {
  /** 配置ID */
  id?: number

  /** 服务标识（对齐 sys_service） */
  serviceCode: string

  /** 模块列表 */
  modules?: string[]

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
