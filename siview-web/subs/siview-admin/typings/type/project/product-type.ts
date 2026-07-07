import type { User } from '../system/user'

/** 产品类型属性数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE) */
export type AttrDataType = number

/** 产品类型属性 VO */
export interface ProductTypeAttributeVO {
  /** 属性ID */
  id?: string

  /** 属性标识 */
  attrKey: string

  /** 显示名称 */
  name: string

  /** 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE) */
  dataType: AttrDataType

  /** 单位 */
  unit?: string

  /** 排序 */
  sort?: number
}

/** 产品类型 VO */
export interface ProductTypeVO {
  /** 产品类型ID */
  id?: number

  /** 类型名称 */
  name: string

  /** 业务标识(不可修改) */
  sign: string

  /** 父级ID */
  parentId?: number

  /** 描述 */
  description?: string

  /** 版本号（属性变更递增） */
  version?: number

  /** 子类型列表 */
  children?: ProductTypeVO[]

  /** 父类型 */
  parent?: ProductTypeVO

  /** 属性列表（key=attrKey） */
  attributes?: Record<string, ProductTypeAttributeVO>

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
