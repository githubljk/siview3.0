import { SexEnum, StatusEnum } from '@/enums'

export type User = {
  /** 用户ID */
  id: number
  /** 部门ID */
  deptId: number
  /** 用户名 */
  userName: string
  /** 用户昵称 */
  nickName: string
  /** 用户类型 */
  userType: string
  /** 邮箱 */
  email: string
  /** 手机号码 */
  phoneNumber: string
  /** 性别(0男 1女 2未知) */
  sex: SexEnum
  /** 账号状态(0正常 1停用) */
  status: StatusEnum
  /** 备注 **/
  remark: string
  /**排序 */
  sort: number
  /** 角色ID列表 */
  roleIds?: number[]
} & BaseEntity