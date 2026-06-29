/*
 * Project: SiRisk
 * Author: Xing Likun
 * Created Date: 2023/08/03 22:07:40
 * -----
 * Last Modified: 2024/10/22 11:18:37
 * Modified By: Xing Likun
 * -----
 * Copyright (c) 2023-2024 Saic
 */
import type { RouteMeta, RouteRecordRaw } from 'vue-router'

export type AppRouteRecordRaw = Omit<RouteRecordRaw, 'meta' | 'children'> & {
  /** 路由名称 */
  name: string
  /** 路由地址 */
  path: string
  /** 是否隐藏路由,当设置为 true 时,路由不会在侧边栏出现 */
  hidden?: boolean
  /** 重定向地址,当设置 noRedirect 时,该路由在面包屑导航中不可被点击 */
  redirect?: string
  /** 组件类型 */
  component?: Component | string
  /** 其他元素 */
  meta: RouteMeta
  /** 当一个路由下面的 children 声明的路由大于1个时,自动会变成嵌套模式 */
  alwaysShow?: boolean
  /** 子路由 */
  children?: Array<AppRouteRecordRaw>
  components?: Component
  props?: Recordable
  fullPath?: string
}

export type TagView = {
  name: string
  path?: string
  fullPath?: string
  title?: string
  affix?: boolean
  query?: Recordable
  params?: Recordable
}

// export type ActionEvent = {
//   name: ActionEventNameEnum
//   data: Recordable
// }

export type SchemaItem = {
  key: string | number
  tagType: 'primary' | 'error' | 'success' | 'warning' | 'info' | 'default'
}
