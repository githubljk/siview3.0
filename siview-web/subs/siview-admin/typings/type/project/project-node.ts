import type { User } from '../system/user'

/** ProjectNode 项目节点 */
export interface ProjectNode {
  /** 节点ID */
  id?: number

  /** 节点名称 */
  name: string

  /** 节点唯一标识（不可修改） */
  sign: string

  /** 父级节点ID（0 表示根节点） */
  parentId?: number

  /** 节点类型 */
  type?: number

  /** 子节点列表 */
  children?: ProjectNode[]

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
