import type { User } from '../system/user'

/** ProjectRole 项目角色 */
export interface ProjectRole {
  /** 角色ID */
  id?: number

  /** 角色名称 */
  name: string

  /** 角色类型 */
  type?: number

  /** 权限标识列表 */
  permissionSigns?: string[]

  /** 用户名列表 */
  userNames?: string[]

  /** 节点ID列表 */
  nodeIds?: number[]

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
