import type { User } from '../system/user'
import type { AttrDataType, ProductTypeVO } from './product-type'

/** 产品属性 VO */
export interface ProductAttributeVO {
  /** 属性ID */
  id?: string

  /** 属性标识 */
  attrKey: string

  /** 显示名称 */
  name: string

  /** 数据类型 */
  dataType: AttrDataType

  /** 单位 */
  unit?: string

  /** 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) */
  source?: number

  /** 深拷贝时的产品类型版本 */
  typeVersion?: number

  /** 排序 */
  sort?: number
}

/** 产品指令输入/输出参数（JSON 对象） */
export type ParamSchema = Record<string, any>

/** 产品指令 VO */
export interface ProductCommandVO {
  /** 指令ID */
  id?: string

  /** 指令标识 */
  cmdKey: string

  /** 显示名称 */
  name: string

  /** 排序 */
  sort?: number

  /** 输入参数(JSON) */
  inputParams?: ParamSchema

  /** 输出参数(JSON) */
  outputParams?: ParamSchema
}

/** 产品事件 VO */
export interface ProductEventVO {
  /** 事件ID */
  id?: string

  /** 事件标识 */
  eventKey: string

  /** 显示名称 */
  name: string

  /** 排序 */
  sort?: number

  /** 事件类型(0-INFO 1-WARNING 2-ERROR) */
  eventType?: number

  /** 事件参数(JSON) */
  params?: ParamSchema
}

/** 产品 VO */
export interface ProductVO {
  /** 产品ID */
  id?: number

  /** 产品名称 */
  name: string

  /** 业务标识(不可修改) */
  sign: string

  /** 来源产品类型ID */
  productTypeId: number

  /** 嵌套产品类型 */
  productType?: ProductTypeVO

  /** 描述 */
  description?: string

  /** 属性列表（key=attrKey） */
  attributes?: Record<string, ProductAttributeVO>

  /** 指令列表（key=cmdKey） */
  commands?: Record<string, ProductCommandVO>

  /** 事件列表（key=eventKey） */
  events?: Record<string, ProductEventVO>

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
