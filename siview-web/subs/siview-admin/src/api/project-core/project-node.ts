/**
 * 项目节点管理 API
 */
import type { ProjectNode } from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/core/project/node'

/**
 * 节点列表（树形）
 */
export function listProjectNode(data: Partial<ProjectNode> = {}) {
  return http.request<ProjectNode[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * 新增节点
 */
export function createProjectNode(data: ProjectNode) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/**
 * 修改节点
 */
export function updateProjectNode(data: ProjectNode) {
  return http.request<void>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/**
 * 删除节点
 */
export function deleteProjectNode(id: number) {
  return http.request<void>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

/**
 * 批量删除节点
 */
export function deleteProjectNodeBatch(ids: number[]) {
  return http.request<void>({
    url: `${PREFIX}/delete`,
    method: 'POST',
    data: ids,
  })
}

/**
 * 节点详情
 */
export function getProjectNodeDetail(id: number) {
  return http.request<ProjectNode>({
    url: `${PREFIX}/detail/${id}`,
    method: 'GET',
  })
}

/**
 * 校验节点标识唯一性
 */
export function checkNodeSignUnique(sign: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkSignUnique`,
    method: 'GET',
    params: { sign },
  })
}

/**
 * 绑定文件到节点
 */
export function bindFilesToNode(nodeId: number, fileIds: number[]) {
  return http.request<void>({
    url: `${PREFIX}/bindFiles`,
    method: 'POST',
    data: { nodeId, fileIds },
  })
}

/**
 * 解绑节点文件
 */
export function unbindFilesFromNode(nodeId: number, fileIds: number[]) {
  return http.request<void>({
    url: `${PREFIX}/unbindFiles`,
    method: 'POST',
    data: { nodeId, fileIds },
  })
}
