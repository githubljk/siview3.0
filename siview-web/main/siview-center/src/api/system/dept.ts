import type { Dept, SysDeptVO } from '/#/type/system/dept'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/platform/dept'

export function updateDept(data: SysDeptVO) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

export function updateDeptStatus(id: Dept['id'], status: Dept['status']) {
  return http.request<boolean>({
    url: `${PREFIX}/updateStatus`,
    method: 'POST',
    params: { id, status },
  })
}

export function getDeptTree(params?: { deptName?: string; status?: number | null }) {
  return http.request<Dept[]>({
    url: `${PREFIX}/tree`,
    method: 'POST',
    data: params,
  })
}

export function getDeptList() {
  return http.request<Dept[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
  })
}

export function getAllDepts() {
  return http.request<Dept[]>({
    url: `${PREFIX}/listAll`,
    method: 'GET',
  })
}

export function getDeptDetail(id: number) {
  return http.request<Dept>({
    url: `${PREFIX}/${id}`,
    method: 'GET',
  })
}

export function createDept(data: SysDeptVO) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

export function deleteDept(id: number) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

export function deleteDeptBatch(ids: number[]) {
  return http.request<boolean>({
    url: `${PREFIX}/deleteBatch`,
    method: 'POST',
    data: ids,
  })
}

export function getDeptChildren(parentId: number) {
  return http.request<Dept[]>({
    url: `${PREFIX}/children/${parentId}`,
    method: 'GET',
  })
}

export function checkDeptNameUnique(deptName: string, parentId?: number) {
  return http.request<boolean>({
    url: `${PREFIX}/checkDeptNameUnique`,
    method: 'GET',
    params: { deptName, parentId },
  })
}
