
import type { User } from './user'
export interface Permission {
  id?: number
  /** 权限名称 */
  permName: string
  /** 服务编码（对应应用标识） */
  serviceCode?: string
  /** 模块分组（URL第一段，用于分组显示） */
  module?: string
  /** 接口路径 */
  url?: string
  /** URI匹配模式（Ant风格） */
  uriPattern?: string
  /** HTTP方法（空=全部） */
  method?: string
  /** 状态 */
  status?: number
  /** 显示顺序 */
  sort?: number
  /** 备注 */
  remark?: string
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



export interface PermissionPageQuery extends Partial<Permission> {
  pageNum?: number
  pageSize?: number
}