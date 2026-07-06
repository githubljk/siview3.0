// import { AppKeyEnum } from '@/enums'
import type { MenuTree } from '/#/type/menu'
import { http } from '@/utils/http/axios'

// const PREFIX = '/siview/platform/menu'

/**
 * @description: 获取当前用用户拥有的菜单树
 */
export function getMenuTree() {
    return http.request<MenuTree[]>({
        url: `/user/menus`,
        method: 'GET',
    })
}


/**
 * @description: 获取菜单列表
*/
// export function getMenuList() {
//     // debugger
//     return http.request<Menu[]>({
//         url: `${PREFIX}/list`,
//         method: 'POST',
//     })
// }

// export function getMenusByAppKey(appKey: AppKeyEnum) {
//     return http.request<Partial<Menu>[]>({
//         url: `/siview/platform/menu/list`,
//         method: 'POST',
//         data: { appKey },
//     })
// }

// /** 
//  * @description: 根据角色id获取菜单树
// */
// export function getMenusTreeByRoleId(roleId: number) {
//     return http.request<Partial<Menu>[]>({
//         url: `/siview/platform/menu/roleMenuTreeselect/${roleId}`,
//         method: 'GET',
//     })
// }

// /** 
//  * @description: 获取菜单树
// */
// export function getMenusTree() {
//     return http.request<Partial<Menu>[]>({
//         url: `/siview/platform/menu/treeselect`,
//         method: 'GET',
//     })
// }

// /** 
//  * @description: 根据菜单id获取菜单详情
// */
// export function getMenuDetail(id: number) {
//     return http.request<Menu>({
//         url: `${PREFIX}/${id}`,
//         method: 'GET',
//     })
// }

// /** 
//  * @description: 新增菜单
// */
// export function createMenu(data: Menu) {
//     return http.request<number>({
//         url: `${PREFIX}/insert`,
//         method: 'POST',
//         data,
//     })
// }

// /** 
//  * @description: 修改菜单
// */
// export function updateMenu(data: Menu) {
//     return http.request({
//         url: `${PREFIX}/update`,
//         method: 'POST',
//         data,
//     })
// }

// /** 
//  * @description: 删除菜单
// */
// export function deleteMenu(id: number) {
//     return http.request({
//         url: `${PREFIX}/delete/${id}`,
//         method: 'POST',
//     })
// }

// export function deleteMenuBatch(ids: number[]) {
//     return http.request({
//         url: `${PREFIX}/deleteBatch`,
//         method: 'POST',
//         data: ids,
//     })
// }

// export function updateMenuStatus(id: number, status: number) {
//     return http.request({
//         url: `${PREFIX}/updateStatus`,
//         method: 'POST',
//         params: { id, status },
//     })
// }
