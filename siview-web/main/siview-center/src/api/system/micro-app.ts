// import type {
//   AppDataSubscription,
//   AppMethodSubscription,
//   MicroAppExt,
//   MicroAppInfo,
// } from '/#/type/system/app'
// import { http } from '@/utils/http/axios'
// import { createPagingQueryUrl } from '@/utils/url'
// import { StatusEnum, QueryTypeEnum } from '@/enums'

// const PREFIX = '/sium/center//app/micro'

// /**
//  * @description: 新增数据
//  */
// export function addApp(
//   data: Pick<
//     MicroAppInfo,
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
//   } & Partial<MicroAppExt>,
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
//   data: Pick<MicroAppInfo, 'id'> &
//     Partial<
//       Pick<
//         MicroAppInfo,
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
//       } & MicroAppExt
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
//   data: Partial<Pick<MicroAppInfo, 'name' | 'status' | 'type' | 'title'>>,
//   pageParams: PageHelperPageParams
// ) {
//   return http.request<PageHelperPageInfo<MicroAppInfo>>({
//     url: createPagingQueryUrl(`${PREFIX}/get/page`, { ...pageParams, isFuzzy: true }),
//     method: 'POST',
//     data,
//   })
// }

// /**
//  * @description: 获取所有数据列表
//  */
// export function listAllApp() {
//   return http.request<MicroAppInfo[]>({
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
//   data: Partial<Pick<MicroAppInfo, 'name' | 'status' | 'type' | 'title'>>,
//   isFuzzy: boolean
// ) {
//   return http.request<MicroAppInfo[]>({
//     url: `${PREFIX}/get/list/${isFuzzy ? QueryTypeEnum.FUZZY : QueryTypeEnum.PRECISE}`,
//     method: 'POST',
//     data,
//   })
// }

// /**
//  * @description: 根据名称获取数据
//  */
// export async function getAppInfo(id: number) {
//   return http.request<MicroAppInfo>({
//     url: `${PREFIX}/get/info/${id}`,
//     method: 'GET',
//   })
// }
