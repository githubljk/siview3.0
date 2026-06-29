/**
 * 项目任务相关类型定义
 */

/** 服务范围 */
export interface ServiceScope {
  /** 执行服务标识 */
  executorCode: string
  /** 模块列表 */
  modules: string[]
}

/** 任务执行记录 */
export interface TaskExecutionVO {
  /** 执行记录 ID */
  id: string
  /** 关联的任务定义 ID */
  definitionId: string
  /** 目标项目标识 */
  targetSign: string
  /** 参考项目标识 */
  referSign: string
  /** 任务编码 */
  taskCode: string
  /** 发布服务标识 */
  publisherCode: string
  /** 执行服务标识列表 */
  executors: string[]
  /** 服务范围 */
  scopes: ServiceScope[]
  /** 序列化的任务载荷 */
  payload: Record<string, any>
  /** 操作人 */
  operator: string
  /** 执行开始时间 */
  startTime: string
  /** 完成时间 */
  finishTime: string
  /** 各服务状态 */
  statusMap: Record<string, string>
  /** 各服务错误信息 */
  errorMap: Record<string, string>
  /** 各服务执行结果 */
  resultMap: Record<string, any>
}

/** 任务请求参数 */
export interface TaskRequest {
  /** 目标项目标识 */
  targetSign: string
  /** 参考项目标识 */
  referSign: string
  /** 服务范围（可选） */
  scopes?: ServiceScope[]
}
