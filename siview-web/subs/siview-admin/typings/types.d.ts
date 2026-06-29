/*
 * Project: SiRisk
 * Author: Xing Likun
 * Created Date: 2024/02/24 20:05:53
 * -----
 * Last Modified: 2024/06/30 15:32:20
 * Modified By: Xing Likun
 * -----
 * Copyright (c) 2024 Saic
 */
declare type RefType<T> = T | null

declare type LabelValueOption = {
  label: string
  value: any
  disabled: boolean
  [key: string]: string | number | boolean
}

declare type LabelKeyOption = {
  label: string
  key: string | number
  disabled: boolean
  children?: LabelKeyOptions
  [key: string]: string | number | boolean
}

declare type EmitType<T = any> = (event: T, ...args: any[]) => void

declare type TargetContext = '_self' | '_blank'

declare type ComponentRef<T extends HTMLElement = HTMLDivElement> = ComponentElRef<T> | null

declare type ElRef<T extends HTMLElement = HTMLDivElement> = Nullable<T>

declare type PropType<T> = VuePropType<T>

declare type Component<T extends any = any> =
  | ReturnType<typeof defineComponent>
  | (() => Promise<typeof import('*.vue')>)
  | (() => Promise<T>)

declare type CustomPartial<T, K extends keyof T> = {
  [P in K]: T[P]
} & { [P in keyof T]?: T[P] }

declare type BaseEntity = {
  createTime: number
  createBy: number | string
  updateTime: number
  updateBy: number | string
}

declare type PageHelperPageInfo<T> = {
  total: number
  list: T[]
  pageNum: number
  pageSize: number
  size: number
  startRow: number
  endRow: number
  pages: number
  prePage: number
  nextPage: number
  isFirstPage: boolean
  isLastPage: boolean
  hasPreviousPage: boolean
  hasNextPage: boolean
  navigatePages: number
  navigatepageNums: number[]
  navigateFirstPage: number
  navigateLastPage: number
}

declare type PageHelperPageParams = {
  pageNum: number
  pageSize: number
  orderByColumn?: string
  isAsc?: boolean
  total?: number
  isFuzzy?: boolean
}

declare type PaginationSchemaType = 'PageHelper'

declare type DynamicProps<T> = {
  [P in keyof T]: Ref<T[P]> | T[P] | ComputedRef<T[P]>
}
