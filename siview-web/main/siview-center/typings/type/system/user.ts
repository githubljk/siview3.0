import { SexEnum, StatusEnum } from '@/enums'

export type User = {
  /** 用户ID */
  id: number
  /** 用户ID (别名，与id相同) */
  userId?: number
  /** 部门ID */
  deptId: number
  /** 用户名 */
  userName: string
  /** 用户昵称 */
  nickName: string
  /** 用户类型 */
  userType: string
  /** 郵箱 */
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
  /** 角色列表 */
  roles?: { roleKey: string; admin?: boolean }[]
} & BaseEntity

// export type Role = {
//   /** 角色ID */
//   roleId: number
//   /** 角色名称 */
//   roleName: string
//   /** 角色权限字符串 */
//   roleKey: string
//   /** 显示顺序 */
//   roleSort?: number
//   /** 菜单树是否关联显示(0否 1是) */
//   menuCheckStrictly?: boolean
//   /** 角色状态(0正常 1停用) */
//   status?: StatusEnum | string
//   /** 删除标志(0代表存在 2代表删除) */
//   delFlag?: string
//   /** 客户端组 */
//   clientIds?: Array<string>
//   /** 菜单组 */
//   menuIds?: number[]
//   /** 权限组 */
//   permissionIds?: number[]
//   /** 部门组 */
//   deptIds?: number[]
//   /** 备注 */
//   remark?: string
// }


// export interface SysUserDTO {
//   id?: number
//   deptId?: number
//   userName?: string
//   nickName?: string
//   userType?: string
//   email?: string
//   phoneNumber?: string
//   sex?: number
//   status?: number
//   remark?: string
//   sort?: number
//   createBy?: string
//   updateBy?: string
//   createTime?: string
//   updateTime?: string
// }