/**
 * 微前端相关枚举定义
 * @module enums/micro-app-enums
 */

/** 子应用加载状态 */
export enum MicroAppLoadStatusEnum {
  /** 未加载 */
  NOT_LOADED = 'NOT_LOADED',
  /** 加载中 */
  LOADING = 'LOADING',
  /** 已加载 */
  LOADED = 'LOADED',
  /** 加载失败 */
  LOAD_ERROR = 'LOAD_ERROR',
  /** 已卸载 */
  UNLOADED = 'UNLOADED',
}

/** 子应用生命周期钩子类型 */
export enum MicroAppLifecycleEnum {
  /** 子应用加载前 */
  BEFORE_LOAD = 'beforeLoad',
  /** 子应用挂载前 */
  BEFORE_MOUNT = 'beforeMount',
  /** 子应用挂载后 */
  AFTER_MOUNT = 'afterMount',
  /** 子应用卸载前 */
  BEFORE_UNLOAD = 'beforeUnmount',
  /** 子应用卸载后 */
  AFTER_UNLOAD = 'afterUnmount',
}

/** 路由模式 */
export enum MicroAppRouteModeEnum {
  /** 基座应用路由 */
  BASE = 'base',
  /** 子应用路由 */
  CHILD = 'child',
}

/** 应用分支类型 */
export enum AppBranchTypeEnum {
  /** 主分支 */
  MAIN = 1,
  /** 普通分支 */
  NORMAL = 0,
}

/** 子应用容器ID前缀 */
export const MICRO_APP_CONTAINER_PREFIX = 'micro-app-container-'

/** 默认子应用配置 */
export const DEFAULT_MICRO_APP_CONFIG = {
  /** 是否开启严格样式隔离 */
  strictStyleIsolation: false,
  /** 是否开启实验性样式隔离 */
  experimentalStyleIsolation: true,
  /** 是否预加载 */
  prefetch: true,
  /** 沙箱配置 */
  sandbox: {
    /** 是否开启js沙箱 */
    strictStyleIsolation: false,
    /** 是否开启实验性样式隔离 */
    experimentalStyleIsolation: true,
  },
}