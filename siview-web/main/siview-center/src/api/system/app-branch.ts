import type { AppBranchVO, AppBranchListVO, AppVO } from "/#/type/system/app";
import { http } from "@/utils/http/axios";
import { appendUrlQueryParams } from "@/utils/url";

const PREFIX = "/siview/platform/app";

/**
 * @description: 获取分支详情
 * @param id 分支唯一id
 */
export function getAppBranchDetail(id: number) {
  return http.request<AppBranchVO>({
    url: `/siview/platform/branch/${id}`,
    method: "GET",
  });
}

/**
 * @description: 新增分支
 */
export function insertAppBranch(appKey: string, data: Partial<AppBranchVO>) {
  return http.request<number>({
    url: `/siview/platform/branch/${appKey}/insert`,
    method: "POST",
    data,
  });
}

/**
 * @description: 修改分支
 */
export function updateAppBranch(appKey: string, data: Partial<AppBranchVO>) {
  return http.request<boolean>({
    url: `/siview/platform/branch/${appKey}/update`,
    method: "POST",
    data,
  });
}

/**
 * @description: 删除分支
 */
export function deleteAppBranch(appKey: string, branchId: string) {
  return http.request<boolean>({
    url: `/siview/platform/branch/${appKey}/delete/${branchId}`,
    method: "POST",
  });
}

/**
 * @description: 获取分支列表（含应用信息）
 */
export function getAppBranchList(data: Pick<AppBranchVO, "isMain" | "status">) {
  console.log('appendUrlQueryParams(`${PREFIX}/branches`, data)', appendUrlQueryParams(`${PREFIX}/branches`, data))
  return http.request<AppBranchListVO[]>({
    url: appendUrlQueryParams(`${PREFIX}/branches`, data),
    method: "GET",
  });
}

/**
 * @description: 根据应用标识获取分支列表
 */
export function getAppBranchListByAppKey(appKey: string) {
  return http.request<AppVO>({
    url: `${PREFIX}/${appKey}`,
    method: "GET",
  });
}

/**
 * @description: 获取分支预览图
 */
export function getBranchPreview(appKey: string, branchId: string) {
  return http.request<Blob>({
    url: `${PREFIX}/${appKey}/branch/${branchId}/preview`,
    method: "GET",
    responseType: "blob",
  });
}

/**
 * @description: 上传分支预览图
 */
export function uploadBranchPreview(appKey: string, branchId: string, file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return http.request<boolean>({
    url: `${PREFIX}/${appKey}/branch/${branchId}/preview`,
    method: "POST",
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

/**
 * @description: 设置分支开发人员
 */
export function setBranchDevelopers(appKey: string, branchId: string, developers: string[]) {
  return http.request<boolean>({
    url: `${PREFIX}/${appKey}/branch/${branchId}/developers`,
    method: "POST",
    data: developers,
  });
}
