/** 用户基础信息 */
import type { User } from './user'

/** 部门信息 */
export interface Dept {
  /** 状态 */
  status: number

  /** 备注 */
  remark: string

  /** 排序 */
  sort: number

  /** 创建时间 */
  createTime: string

  /** 更新时间 */
  updateTime: string

  /** 创建人 */
  createBy: string

  /** 更新人 */
  updateBy: string

  /** 创建用户信息 */
  createUser: User

  /** 更新用户信息 */
  updateUser: User

  /** 父级ID */
  parentId: number

  /** 子级ID列表 */
  childIds: number[]

  /** 部门ID */
  id: number

  /** 部门名称 */
  deptName: string

  /** 负责人ID */
  leaderId: number

  /** 联系电话 */
  phone: string

  /** 邮箱 */
  email: string
}


/** 部门树节点 - 用于树形展示 */
export interface DeptTreeNode extends Dept {
  /** 子部门列表 */
  children?: DeptTreeNode[]

  /** 展开状态（前端状态） */
  expanded?: boolean
}

/** 部门表单VO - 用于新增/编辑 */
export interface SysDeptVO {
  /** 部门ID（编辑时必填） */
  id?: number

  /** 部门名称 */
  deptName: string

  /** 父级ID */
  parentId: number

  /** 负责人ID */
  leaderId?: number

  /** 联系电话 */
  phone?: string

  /** 邮箱 */
  email?: string

  /** 状态 */
  status: number

  /** 备注 */
  remark?: string

  /** 排序 */
  sort: number
}
