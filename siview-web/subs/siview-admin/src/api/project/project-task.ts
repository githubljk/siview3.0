/**
 * 项目任务管理 API
 */
import type { TaskExecutionVO, TaskRequest } from '/#/type/project/project-task'
import { http } from '@/utils/http/axios'
import { createPagingQueryUrl } from '@/utils/url'

const PREFIX = '/siview/project/task'

/**
 * 查询项目任务列表（分页）
 */
export function getTaskList(projectSign: string, pageInfo: PageHelperPageParams) {
  return http.request<PageHelperPageInfo<TaskExecutionVO>>({
    url: createPagingQueryUrl(`${PREFIX}/list/${projectSign}`, pageInfo),
    method: 'GET',
  })
}

/**
 * 查询任务执行记录详情
 */
export function getTaskDetail(executionId: string) {
  return http.request<TaskExecutionVO>({
    url: `${PREFIX}/${executionId}`,
    method: 'GET',
  })
}

/**
 * 重试任务
 */
export function retryTask(executionId: string) {
  return http.request<void>({
    url: `${PREFIX}/${executionId}/retry`,
    method: 'POST',
  })
}

/**
 * 启动恢复任务
 */
export function restoreTask(data: TaskRequest) {
  return http.request<string>({
    url: `${PREFIX}/restore`,
    method: 'POST',
    data,
  })
}

/**
 * 启动导入任务
 */
export function importTask(data: TaskRequest) {
  return http.request<string>({
    url: `${PREFIX}/import`,
    method: 'POST',
    data,
  })
}

/**
 * 启动导出任务
 */
export function exportTask(data: TaskRequest) {
  return http.request<string>({
    url: `${PREFIX}/export`,
    method: 'POST',
    data,
  })
}

/**
 * 启动复制任务
 */
export function copyTask(data: TaskRequest) {
  return http.request<string>({
    url: `${PREFIX}/copy`,
    method: 'POST',
    data,
  })
}

/**
 * 启动手动备份任务
 */
export function backupTask(data: TaskRequest) {
  return http.request<string>({
    url: `${PREFIX}/backup`,
    method: 'POST',
    data,
  })
}
