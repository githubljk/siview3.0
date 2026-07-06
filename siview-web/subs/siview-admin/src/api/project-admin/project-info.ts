/**
 * 项目信息管理 API
 */
import type { ProjectInfo } from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/project/info'


/**
 * 当前用户可以访问的项目列表
 */
export function listCurrentUserProject() {
  return http.request<ProjectInfo[]>({
    url: `${PREFIX}/accessible`,
    method: 'GET',
  })
}

/**
 * 项目分页查询
 */
export function getProjectInfoPage(
  data: Partial<ProjectInfo> = {},
  page: { pageNum: number; pageSize: number }
) {
  return http.request<PageHelperPageInfo<ProjectInfo>>({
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
 * 项目列表查询
 */
export function listProjectInfo(data: Partial<ProjectInfo> = {}) {
  return http.request<ProjectInfo[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * 新增项目
 */
export function createProjectInfo(data: ProjectInfo) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/**
 * 修改项目
 */
export function updateProjectInfo(data: ProjectInfo) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/**
 * 删除项目
 */
export function deleteProjectInfo(sign: string) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${sign}`,
    method: 'POST',
  })
}

/**
 * 项目详情
 */
export function getProjectInfoDetail(sign: string) {
  return http.request<ProjectInfo>({
    url: `${PREFIX}/detail/${sign}`,
    method: 'GET',
  })
}

/**
 * 修改项目状态
 */
export function updateProjectInfoStatus(data: ProjectInfo) {
  return http.request<boolean>({
    url: `${PREFIX}/updateStatus`,
    method: 'POST',
    data,
  })
}

/**
 * 校验项目标识唯一性
 */
export function checkProjectSignUnique(sign: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkSignUnique`,
    method: 'GET',
    params: { sign },
  })
}

/**
 * 上传项目预览图
 * @param sign 项目标识
 * @param file 图片文件
 */
export function uploadProjectPreviewImage(sign: string, file: File) {
  return http.uploadFile(
    { url: `${PREFIX}/${sign}/preview`, method: 'POST' },
    { file, name: 'file' }
  )
}

/**
 * 获取项目预览图（Blob）
 * 用于需要鉴权的图片展示场景：通过 http.request 拉取 Blob，
 * 再用 URL.createObjectURL() 转为可绑定到 <img src> 的地址。
 * @param sign 项目标识
 * @returns 预览图 Blob 数据；失败或无图时返回 null（静默处理，不弹错误提示）
 */
export async function getProjectPreviewImage(sign: string): Promise<Blob | null> {
  try {
    const blob = await http.request<Blob, Blob>({
      url: `${PREFIX}/${sign}/preview`,
      method: 'GET',
      responseType: 'blob',
      // 预览图为动态数据，加时间戳防止浏览器缓存
      params: { _t: Date.now() },
    }, {
      showErrorMessage: false,
      transformResponse: false,
    })
    return blob instanceof Blob ? blob : null
  } catch {
    return null
  }
}


