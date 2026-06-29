import type { SysDictType, DictTypePageQuery } from '/#/type/system/dict-type'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/platform/dict/type'

export function getDictTypePage(data: DictTypePageQuery) {
  return http.request<PageHelperPageInfo<SysDictType>>({
    url: `${PREFIX}/page`,
    method: 'POST',
    data: {
      ...data,
      pageNum: data.pageNum || 1,
      pageSize: data.pageSize || 10,
    },
  })
}

export function listAllDictTypes(data: Partial<SysDictType> = {}) {
  return http.request<SysDictType[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

export function getDictTypeDetail(dictType: string) {
  return http.request<SysDictType>({
    url: `${PREFIX}/${dictType}`,
    method: 'GET',
  })
}

export function getAllDictTypes() {
  return http.request<SysDictType[]>({
    url: `${PREFIX}/listAll`,
    method: 'GET',
  })
}

export function createDictType(data: SysDictType) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

export function updateDictType(data: SysDictType) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

export function deleteDictType(id: number) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

export function updateDictTypeStatus(id: number, status: number) {
  return http.request<boolean>({
    url: `${PREFIX}/updateStatus`,
    method: 'POST',
    params: { id, status },
  })
}

export function checkDictTypeUnique(dictType: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkDictTypeUnique`,
    method: 'GET',
    params: { dictType },
  })
}

export function checkDictNameUnique(dictName: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkDictNameUnique`,
    method: 'GET',
    params: { dictName },
  })
}
