import type { User } from '../system/user'
import type { AttrDataType } from './product-type'
import type { ParamSchema, ProductVO } from './product'

/** 设备属性 VO */
export interface DeviceAttributeVO {
  /** 设备属性ID（null 表示继承自产品） */
  id?: string

  /** 属性标识 */
  attrKey: string

  /** 显示名称 */
  name: string

  /** 数据类型 */
  dataType: AttrDataType

  /** 单位 */
  unit?: string

  /** 来源类型 */
  source?: number

  /** 排序 */
  sort?: number

  /** 是否继承自产品（true=只读, false=设备自己的） */
  inherit?: boolean
}

/** 设备指令 VO */
export interface DeviceCommandVO {
  /** 设备指令ID */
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

  /** 是否继承自产品 */
  inherit?: boolean
}

/** 设备事件 VO */
export interface DeviceEventVO {
  /** 设备事件ID */
  id?: string

  /** 事件标识 */
  eventKey: string

  /** 显示名称 */
  name: string

  /** 排序 */
  sort?: number

  /** 事件类型 */
  eventType?: number

  /** 事件参数(JSON) */
  params?: ParamSchema

  /** 是否继承自产品 */
  inherit?: boolean
}

/** 设备 VO */
export interface DeviceVO {
  /** 设备ID */
  id?: number

  /** 设备名称 */
  name: string

  /** 业务标识(不可修改) */
  sign: string

  /** 来源产品ID */
  productId: number

  /** 嵌套产品 */
  product?: ProductVO

  /** 设备类型(0-DIRECT 1-GATEWAY 2-SUB) */
  deviceType?: number

  /** 父设备ID */
  parentId?: number

  /** 父设备 */
  parent?: DeviceVO

  /** 子设备列表 */
  children?: DeviceVO[]

  /** 子设备ID列表 */
  childIds?: number[]

  /** 所属项目节点ID */
  nodeId?: number

  /** 描述 */
  description?: string

  /** 设备全部属性（含继承，key=attrKey） */
  attributes?: Record<string, DeviceAttributeVO>

  /** 设备全部指令（含继承，key=cmdKey） */
  commands?: Record<string, DeviceCommandVO>

  /** 设备全部事件（含继承，key=eventKey） */
  events?: Record<string, DeviceEventVO>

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
