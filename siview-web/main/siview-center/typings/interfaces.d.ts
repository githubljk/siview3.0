/*
 * Project: SiRisk
 * Author: Xing Likun
 * Created Date: 2024/02/24 20:00:15
 * -----
 * Last Modified: 2024/10/22 10:35:55
 * Modified By: Xing Likun
 * -----
 * Copyright (c) 2024 Saic
 */
declare interface Fn<T = any, R = void> {
  (...arg: T[]): R
}

declare interface NoArguFn<R = void> {
  (): R
}

declare interface PromiseFn<T = any, R = void> {
  (...arg: T[]): Promise<R>
}

declare interface NoArguPromiseFn<R = void> {
  (): Promise<R>
}

declare interface ComponentElRef<T extends HTMLElement = HTMLDivElement> {
  $el: T
}

declare interface BasicResponseModel<T = void> {
  code: number | string
  message?: string
  data?: T
  success: boolean
  [key: string]: any
}

declare interface ISchemaItem {
  key: string | number
  tagType: 'primary' | 'error' | 'success' | 'warning' | 'info' | 'default'
}

declare interface AppRouteRecordRaw extends Omit<RouteRecordRaw, 'meta' | 'children'> {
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
  meta: {
    title: string
    icon?: string
    keepAlive?: boolean
    affix?: boolean
    isRoot?: boolean
    hideBreadcrumb?: boolean
  }
  /** 当一个路由下面的 children 声明的路由大于1个时,自动会变成嵌套模式 */
  alwaysShow?: boolean
  /** 子路由 */
  children?: AppRouteRecordRaw[]
  components?: Component
  props?: Recordable
  fullPath?: string
}

declare interface Meta {
  /** 名称 */
  title: string
  /** tab上的图标 */
  icon?: string
  /** 设置为true,则不会被<keep-alive>缓存 */
  noCache?: boolean
  /** 是否忽略权限 */
  ignoreAuth?: boolean
  /** 权限 */
  permissions?: string[]
  /** 是否固定在tab上 */
  affix?: boolean
  /** 跳转地址 */
  frameSrc?: string
  /** 外链跳转地址 */
  externalLink?: string
  /** 隐藏 */
  hidden?: boolean
}

declare interface MicroAppApi {
  getData: () => Recordable
  addDataListener(dataListener: Function, autoTrigger?: boolean)
  removeDataListener(dataListener: Function)
  clearDataListener()
  dispatch(data: Recordable)
}

declare interface ILoading {
  start: Fn<string>
  stop: NoArguFn
}
