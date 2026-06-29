import type { AppMethod } from '/#/type/system/app'
import { http } from '@/utils/http/axios'
import { createPagingQueryUrl } from '@/utils/url'
import { QueryTypeEnum } from '@/enums'

const PREFIX = '/sium/center/app/method'

/**
 * @description: 新增数据
 */
export function addAppMethod(
  data: Pick<
    AppMethod,
    | 'name'
    | 'sign'
    | 'type'
    | 'async'
    | 'httpUrl'
    | 'httpMethod'
    | 'withToken'
    | 'sort'
    | 'status'
    | 'remark'
  >
) {
  return http.request<number>({
    url: `${PREFIX}`,
    method: 'POST',
    data,
  })
}

/**
 * @description: 删除数据
 */
export function deleteAppMethod(...ids: number[]) {
  return http.request<boolean>({
    url: `${PREFIX}`,
    method: 'DELETE',
    data: ids,
  })
}

/**
 * @description: 修改数据
 */
export function updateAppMethod(
  data: Pick<AppMethod, 'id'> &
    Partial<
      Pick<
        AppMethod,
        | 'name'
        | 'sign'
        | 'type'
        | 'async'
        | 'httpUrl'
        | 'httpMethod'
        | 'withToken'
        | 'sort'
        | 'status'
        | 'remark'
      >
    >
) {
  return http.request<boolean>({
    url: `${PREFIX}`,
    method: 'PUT',
    data,
  })
}

/**
 * @description: 获取分页数据
 */
export function pagingQueryAppMethod(
  data: Partial<Pick<AppMethod, 'name' | 'sign' | 'type' | 'status'>>,
  pageParams: PageHelperPageParams
) {
  return http.request<PageHelperPageInfo<AppMethod>>({
    url: createPagingQueryUrl(`${PREFIX}/get/page`, { ...pageParams, isFuzzy: true }),
    method: 'POST',
    data,
  })
}
/**
 * @description: 根据条件查询数据列表
 */
export function listAppMethod(
  data: Partial<Pick<AppMethod, 'name' | 'sign' | 'type' | 'status'>>,
  isFuzzy: boolean
) {
  return http.request<AppMethod[]>({
    url: `${PREFIX}/get/list/${isFuzzy ? QueryTypeEnum.FUZZY : QueryTypeEnum.PRECISE}`,
    method: 'POST',
    data,
  })
}

/**
 * @description: 获取数据信息
 */
export async function getAppMethodInfo(id: number) {
  return http.request<AppMethod>({
    url: `${PREFIX}/get/info/${id}`,
    method: 'GET',
  })
}
