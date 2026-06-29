import type { VNodeChild } from 'vue';
import type { User } from '/#/type/system/user'
import { AppKeyEnum } from '@/enums'

export type Menu = {
    /** 状态 */
    status: number;

    /** 备注 */
    remark: string;

    /** 排序 */
    sort: number;
    /** 创建用户信息 */
    createUser: User;

    /** 更新用户信息 */
    updateUser: User;

    /** 父级ID */
    parentId: number;

    /** 父级菜单引用 */
    parent?: Menu;

    /** 子级ID列表 */
    childIds: number[];

    /** 菜单ID */
    id: number;

    /** 菜单名称 */
    menuName: string;

    /** 路由地址 */
    path: string;

    /** 组件路径 */
    component: string;

    /** 菜单图标组件对象 */
    iconComp?: NoArguFn<Undefinable<VNodeChild>>;

    /** 路由参数 */
    query: string;

    /** 是否为外链 0是 1否 */
    isFrame: number;

    /** 是否缓存 0缓存 1 不缓存*/
    isCache: number;

    /** 菜单类型 0目录 1菜单 2按钮 */
    menuType: number;

    /** 是否可见 0显示 1隐藏 */
    visible: number;

    /** 权限标识 */
    perms: string;

    /** 图标 */
    icon: string;

    /** 应用标识 */
    appKey: AppKeyEnum;

    /** 路由名称 */
    name?: string;

    /** 菜单标签(用于显示) */
    label?: string;

    /** 完整路由路径 */
    fullPath?: string;

    /** 子菜单 */
    children?: Menu[];
} & BaseEntity


export interface MenuTree {
    /** 状态 */
    status: number;
    /** 排序 */
    sort: number;

    /** 父级ID */
    parentId: number;

    /** 父级菜单引用 */
    parent?: MenuTree;

    /** 菜单ID */
    id: number;

    /** 菜单名称 */
    menuName: string;

    /** 路由地址 */
    path: string;

    /** 组件路径 */
    component: string;

    children?: MenuTree[]

    /** 菜单图标组件对象 */
    iconComp?: NoArguFn<Undefinable<VNodeChild>>;

    /** 菜单类型 0目录 1菜单 2按钮 */
    menuType: number;

    /** 是否可见 0显示 1隐藏 */
    visible: number;

    /** 权限标识 */
    perms: string;

    /** 图标 */
    icon: string;

    /** 应用标识 */
    appKey: AppKeyEnum;

    /** 是否缓存 0缓存 1 不缓存 */
    isCache?: number;

    /** 路由名称 */
    name?: string;

    /** 菜单标签(用于显示) */
    label?: string;

    /** 完整路由路径 */
    fullPath?: string;

    /** 重定向路径 */
    redirect?: string;
}

export interface MenuPageQuery extends Partial<Menu> {
    pageNum?: number;
    pageSize?: number;
}