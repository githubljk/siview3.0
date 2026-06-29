import type { User } from './user'
import type { SysDictData } from './dict-data'
export interface SysDictType {
  id?: number
  dictName: string
  dictType: string
  status?: number
  remark?: string
  sort?: number
  createTime?: string
  updateTime?: string
  createBy?: string
  updateBy?: string
  createUser?: User
  updateUser?: User
  datas?: SysDictData[]
}

export interface DictTypePageQuery extends Partial<SysDictType> {
  pageNum?: number
  pageSize?: number
}


// DictTreeData is a local type for tree data
export interface DictTreeData {
  sign: string
  label: string
  value: string
  type: string
  dictType?: string
  isDefault?: number | string
  status?: number
  sort?: number | string
  children?: DictTreeData[]
}