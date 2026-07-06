/**
 * 项目文件管理 API
 */
import type { ProjectFile } from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/core/project/file'

/**
 * 文件分页查询
 */
export function getProjectFilePage(
  data: Partial<ProjectFile> = {},
  page: { pageNum: number; pageSize: number }
) {
  return http.request<PageHelperPageInfo<ProjectFile>>({
    url: `${PREFIX}/page`,
    method: 'POST',
    data: {
      ...data,
      pageNum: page.pageNum,
      pageSize: page.pageSize,
    },
  })
}

/**
 * 文件列表查询
 */
export function listProjectFile(data: Partial<ProjectFile> = {}) {
  return http.request<ProjectFile[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * 上传文件
 * @param file 文件对象
 */
export function uploadProjectFile(file: File) {
  return http.uploadFile(
    { url: `${PREFIX}/upload`, method: 'POST' },
    { file, name: 'file' }
  )
}

/**
 * 下载文件
 * @param id 文件ID
 * @returns Blob 数据
 */
export function downloadProjectFile(id: number) {
  return http.request<Blob, Blob>({
    url: `${PREFIX}/download/${id}`,
    method: 'GET',
    responseType: 'blob',
  }, {
    transformResponse: false,
  })
}

/**
 * 重命名文件
 */
export function renameProjectFile(id: number, fileName: string) {
  return http.request<void>({
    url: `${PREFIX}/rename`,
    method: 'POST',
    data: { id, fileName },
  })
}

/**
 * 删除文件
 * @param ids 文件ID列表
 */
export function deleteProjectFile(ids: number[]) {
  return http.request<void>({
    url: `${PREFIX}/delete`,
    method: 'POST',
    data: ids,
  })
}

/**
 * 绑定文件到节点
 */
export function bindFilesToNode(nodeId: number, fileIds: number[]) {
  return http.request<void>({
    url: `${PREFIX}/bind/${nodeId}`,
    method: 'POST',
    data: fileIds,
  })
}

/**
 * 解绑节点文件
 */
export function unbindFilesFromNode(nodeId: number, fileIds: number[]) {
  return http.request<void>({
    url: `${PREFIX}/unbind/${nodeId}`,
    method: 'POST',
    data: fileIds,
  })
}

/**
 * 获取节点关联文件ID列表
 */
export function getNodeFileIds(nodeId: number) {
  return http.request<number[]>({
    url: `${PREFIX}/ids/${nodeId}`,
    method: 'GET',
  })
}
