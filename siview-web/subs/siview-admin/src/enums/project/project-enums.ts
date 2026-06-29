import { TagProps } from 'naive-ui'

/** 项目任务状态 */
export enum TaskStatusEnum {
  CHECKING = 'CHECKING',
  EXECUTING = 'EXECUTING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}

/** 任务状态选项 */
export const TASK_STATUS_OPTIONS = [
  { label: '检查中', value: TaskStatusEnum.CHECKING },
  { label: '执行中', value: TaskStatusEnum.EXECUTING },
  { label: '成功', value: TaskStatusEnum.SUCCESS },
  { label: '失败', value: TaskStatusEnum.FAILED },
]

/** 任务状态 Tag 类型映射 */
export const TASK_STATUS_TAG_TYPE: Record<string, TagProps['type']> = {
  [TaskStatusEnum.CHECKING]: 'warning',
  [TaskStatusEnum.EXECUTING]: 'info',
  [TaskStatusEnum.SUCCESS]: 'success',
  [TaskStatusEnum.FAILED]: 'error',
}

/** 任务状态标签映射 */
export const TASK_STATUS_LABEL: Record<string, string> = {
  [TaskStatusEnum.CHECKING]: '检查中',
  [TaskStatusEnum.EXECUTING]: '执行中',
  [TaskStatusEnum.SUCCESS]: '成功',
  [TaskStatusEnum.FAILED]: '失败',
}
