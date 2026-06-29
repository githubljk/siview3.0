import type { SysUserDTO } from './app'

/** SysServiceVO 微服务信息 */
export interface Service {
  /** ID */
  id?: number

  /** 服务编码 */
  serviceCode: string

  /** 服务名称 */
  serviceName: string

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
  createUser?: SysUserDTO

  /** 更新用户 */
  updateUser?: SysUserDTO
}

/** ServicePageQuery 微服务分页查询参数 */
export interface ServicePageQuery extends Partial<Service> {
  pageNum?: number
  pageSize?: number
}