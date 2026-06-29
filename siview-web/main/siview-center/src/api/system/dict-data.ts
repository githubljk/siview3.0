import { DictTypeEnum } from '@/enums'
import type { DictData, DictDataPageQuery, SysDictData } from '/#/type/system/dict-data'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/platform/dict/data'

export function getDictDataPage(data: DictDataPageQuery) {
  return http.request<PageHelperPageInfo<DictData>>({
    url: `${PREFIX}/page`,
    method: 'POST',
    data,
  })
}

export function listAllDictData(data: Partial<DictData> = {}) {
  return http.request<DictData[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

export function getDictDataDetail(id: number) {
  return http.request<DictData>({
    url: `${PREFIX}/${id}`,
    method: 'GET',
  })
}

export function createDictData(data: DictData) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

export function updateDictData(data: DictData) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

export function deleteDictData(id: number) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

export function deleteDictDataBatch(ids: number[]) {
  return http.request<boolean>({
    url: `${PREFIX}/deleteBatch`,
    method: 'POST',
    data: ids,
  })
}

export function updateDictDataStatus(id: number, status: number) {
  return http.request<boolean>({
    url: `${PREFIX}/updateStatus`,
    method: 'POST',
    params: { id, status },
  })
}

export function pagingQueryDictData(data: Partial<SysDictData>, pageParams: PageHelperPageParams) {
  const queryData = {
    ...data,
    pageNum: pageParams.pageNum,
    pageSize: pageParams.pageSize,
  }
  return http.request<PageHelperPageInfo<SysDictData>>({
    url: `${PREFIX}/list`,
    method: 'GET',
    params: queryData,
  })
}

export function getDictDataInfo(id: number) {
  return http.request<SysDictData>({
    url: `${PREFIX}/${id}`,
    method: 'GET',
  })
}

export function addDictData(
  data: Pick<
    SysDictData,
    | 'dictLabel'
    | 'dictValue'
    | 'dictType'
    | 'dictSort'
    | 'isDefault'
    | 'status'
    | 'componentType'
    | 'color'
  >
) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

export function batchDeleteDictData(ids: number[]) {
  return http.request<boolean>({
    url: `${PREFIX}/deleteBatch`,
    method: 'POST',
    data: ids,
  })
}

export function modifyDictData(
  data: Pick<SysDictData, 'dictCode'> &
    Partial<
      Pick<
        SysDictData,
        | 'dictLabel'
        | 'dictValue'
        | 'dictType'
        | 'dictSort'
        | 'isDefault'
        | 'status'
        | 'componentType'
        | 'color'
      >
    >
) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}


/**
 * 根据字典类型获取字典值列表
 **/
export function getDictListByDictType(dictType: DictTypeEnum[]) {
  return http.request<Recordable<SysDictData[]>>({
    url: `${PREFIX}/listByType/${dictType}`,
    method: 'GET',
  })
}


/**
 * 根据字典类型获取 label-value Map
 **/
export function getDictMap(dictType: DictTypeEnum[]) {
  return http.request<Recordable<SysDictData[]>>({
    url: `${PREFIX}/dictMap/${dictType}`,
    method: 'GET',
  })
}


/**
 * 根据字典类型数组获取字典值map列表
 **/
export function getDictMapListByDictTypes(dictTypes: DictTypeEnum[]) {
  return http.request<Recordable<SysDictData[]>>({
    url: `${PREFIX}/listByType/batch`,
    method: 'POST',
    data: dictTypes
  })
}

