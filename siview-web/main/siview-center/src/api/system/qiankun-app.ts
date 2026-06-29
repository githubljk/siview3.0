// import type {
//   AppDataSubscription,
//   AppMethodSubscription,
//   QiankunAppExt,
//   QiankunAppInfo,
// } from '/#/type/system/app'
// import { http } from '@/utils/http/axios'
// import { createPagingQueryUrl } from '@/utils/url'
// import { StatusEnum, QueryTypeEnum } from '@/enums'

// const PREFIX = '/sium/center//app/qiankun'

// /**
//  * @description: 新增数据
//  */
// export function addApp(
//   data: Pick<
//     QiankunAppInfo,
//     | 'name'
//     | 'title'
//     | 'type'
//     | 'frame'
//     | 'urls'
//     | 'baseRoute'
//     | 'container'
//     | 'clientId'
//     | 'menuPath'
//     | 'status'
//     | 'isPublic'
//     | 'remark'
//     | 'sort'
//     | 'scripts'
//   > & {
//     datas: Pick<AppDataSubscription, 'id' | 'permission'>[]
//     methods: Pick<AppMethodSubscription, 'id'>[]
//   } & Partial<QiankunAppExt>,
//   file?: File
// ) {
//   const formData = new FormData()
//   file && formData.append('file', file)
//   formData.append('data', new Blob([JSON.stringify(data)], { type: 'application/json' }))
//   return http.request({
//     url: `${PREFIX}`,
//     method: 'POST',
//     data: formData,
//   })
// }

// /**
//  * @description: 删除数据
//  */
// export function deleteApp(...ids: number[]) {
//   return http.request({
//     url: `${PREFIX}`,
//     method: 'DELETE',
//     data: ids,
//   })
// }

// /**
//  * @description: 修改数据
//  */
// export function updateApp(
//   data: Pick<QiankunAppInfo, 'id'> &
//     Partial<
//       Pick<
//         QiankunAppInfo,
//         | 'name'
//         | 'title'
//         | 'type'
//         | 'frame'
//         | 'urls'
//         | 'baseRoute'
//         | 'container'
//         | 'clientId'
//         | 'menuPath'
//         | 'status'
//         | 'isPublic'
//         | 'remark'
//         | 'sort'
//         | 'scripts'
//       > & {
//         datas: Pick<AppDataSubscription, 'id' | 'permission'>[]
//         methods: Pick<AppMethodSubscription, 'id'>[]
//       } & QiankunAppExt
//     >,
//   file?: File
// ) {
//   const formData = new FormData()
//   file && formData.append('file', file)
//   formData.append('data', new Blob([JSON.stringify(data)], { type: 'application/json' }))
//   return http.request({
//     url: `${PREFIX}`,
//     method: 'PUT',
//     data: formData,
//   })
// }

// /**
//  * @description: 获取分页数据
//  */
// export function pagingQueryApp(
//   data: Partial<Pick<QiankunAppInfo, 'name' | 'status' | 'type' | 'title'>>,
//   pageParams: PageHelperPageParams
// ) {
//   return http.request<PageHelperPageInfo<QiankunAppInfo>>({
//     url: createPagingQueryUrl(`${PREFIX}/get/page`, { ...pageParams, isFuzzy: true }),
//     method: 'POST',
//     data,
//   })
// }

// /**
//  * @description: 获取所有数据列表
//  */
// export function listAllApp() {
//   return http.request<QiankunAppInfo[]>({
//     url: `${PREFIX}/get/list/${QueryTypeEnum.PRECISE}`,
//     method: 'POST',
//     data: {
//       status: StatusEnum.NORMAL,
//     },
//   })
// }

// /**
//  * @description: 根据条件查询数据列表
//  */
// export function listApp(
//   data: Partial<Pick<QiankunAppInfo, 'name' | 'status' | 'type' | 'title'>>,
//   isFuzzy: boolean
// ) {
//   return http.request<QiankunAppInfo[]>({
//     url: `${PREFIX}/get/list/${isFuzzy ? QueryTypeEnum.FUZZY : QueryTypeEnum.PRECISE}`,
//     method: 'POST',
//     data,
//   })
// }

// /**
//  * @description: 根据id查询数据列表
//  */
// export function listAppByIds(ids: Array<number>) {
//   return http.request<QiankunAppInfo[]>({
//     url: `${PREFIX}/get/list/ids/${QueryTypeEnum.PRECISE}`,
//     method: 'POST',
//     data: ids,
//   })
// }

// /**
//  * @description: 根据id获取项目图纸信息
//  */
// export async function getAppInfo(id: number) {
//   return http.request<QiankunAppInfo>({
//     url: `${PREFIX}/get/info/${id}`,
//     method: 'GET',
//   })
// }
