import type { User } from '../user'

/** ProjectPermission 项目权限 */
export interface ProjectPermission {
  /** 权限ID */
  id?: number

  /** 权限名称 */
  name: string

  /** 权限唯一标识（不可修改） */
  sign: string

  /** 父级权限标识（不可修改） */
  parentSign?: string

  /** 子权限列表 */
  children?: ProjectPermission[]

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
