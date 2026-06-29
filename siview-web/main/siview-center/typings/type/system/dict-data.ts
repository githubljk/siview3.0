import type { User } from './user'
export interface DictData {
  id?: number
  dictLabel: string
  dictValue: string
  dictType: string
  isDefault?: number
  status?: number
  remark?: string
  sort?: number
  createTime?: string
  updateTime?: string
  createBy?: string
  updateBy?: string
  createUser?: User
  updateUser?: User
}

export interface DictDataPageQuery extends Partial<DictData> {
  pageNum?: number
  pageSize?: number
}

export interface SysDictData {
  dictCode?: number
  dictLabel?: string
  dictValue?: string
  dictType?: string
  dictSort?: number
  isDefault?: number
  status?: number
  componentType?: string
  componentName?: string
  color?: string
}