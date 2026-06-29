/**
 * 微前端相关枚举定义
 * @module enums/micro-app-enums
 */

/** 子应用加载状态（错误后回到 NOT_LOADED，不保留持久错误态） */
export enum MicroAppLoadStatusEnum {
  /** 未加载 */
  NOT_LOADED = 'NOT_LOADED',
  /** 加载中 */
  LOADING = 'LOADING',
  /** 已加载 */
  LOADED = 'LOADED',
}

/** 子应用加载失败原因（统一文案） */
export enum MicroAppLoadFailReasonEnum {
  TIMEOUT = '加载超时',
  APP_KEY_MISMATCH = 'appKey 不一致',
  FETCH_FAILED = '资源加载失败',
  RUNTIME_ERROR = '运行时错误',
  USER_CANCELED = '用户取消',
  UNKNOWN = '加载失败',
}

/** 子应用生命周期钩子类型 */
export enum MicroAppLifecycleEnum {
  BEFORE_LOAD = 'beforeLoad',
  BEFORE_MOUNT = 'beforeMount',
  AFTER_MOUNT = 'afterMount',
  BEFORE_UNLOAD = 'beforeUnmount',
  AFTER_UNLOAD = 'afterUnmount',
}

/** 路由模式 */
export enum MicroAppRouteModeEnum {
  BASE = 'base',
  CHILD = 'child',
}

// /** 应用分支类型 */
// export enum AppBranchTypeEnum {
//   MAIN = 1, // 主分支
//   NORMAL = 0, //普通分支
// }
