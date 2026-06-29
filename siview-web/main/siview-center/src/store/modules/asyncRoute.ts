import type { Menu, MenuTree } from '/#/type/system/menu'
import type { AppRouteRecordRaw } from '/#/type/common'
import { defineStore } from 'pinia'
import { store } from '@/store'
import { getMenuTree } from '@/api/system/menu'
import { AppKeyEnum } from '@/enums'
import { flatten } from '@/utils/tree'
import { generateRoutes, menus2Options } from '@/utils/route'
import { LoginRoute } from '@/router'
import { loadIcon } from '@/utils/icon'
import { isEmpty } from 'lodash-es'

// 基座应用路径前缀
const BASE_PATH = `/${AppKeyEnum.SIVIEW_BASE}`

export interface IAsyncRouteState {
  menus: Partial<Menu>[]
  menuTree: MenuTree[]
  menuOptions: any[]
  toUpdateMenus: boolean
  rawMenuData: Partial<Menu>[]
}

export const useAsyncRouteStore = defineStore({
  id: 'async-route',
  state: (): IAsyncRouteState => ({
    menus: [],
    menuTree: [],
    menuOptions: [],
    toUpdateMenus: true,
    rawMenuData: [], // 后端菜单数据
  }),
  getters: {
    getHost(): string {
      const origin = window.origin
      return origin.substring(0, origin.lastIndexOf(':')).substring(origin.indexOf('//') + 2)
    },
    getLoginRoute(): AppRouteRecordRaw {
      return LoginRoute
    },
    getRoutes(): AppRouteRecordRaw[] {
      return generateRoutes(this.menuTree || [])
    },
    getFlattenMenus(): Partial<Menu>[] {
      return flatten(this.menuTree || []) as Partial<Menu>[]
    },
    getMenuTree(): MenuTree[] {
      return this.menuTree || []
    },
    getMenuOptions(): any[] {
      return this.menuOptions || []
    },
    getToUpdateMenus(): boolean {
      return this.toUpdateMenus
    },
    getMenus(): Partial<Menu>[] {
      return this.menus
    },
    hasRawMenus(): boolean {
      return this.rawMenuData.length > 0
    },
  },
  actions: {
    setMenus(mappings: Partial<Menu>[]) {
      this.menus = mappings
    },
    setMenuTree(tree: MenuTree[]) {
      this.menuTree = tree
    },
    setMenuOptions(options: any[]) {
      this.menuOptions = options
    },

    async requestMenus() {
      this.toUpdateMenus = false

      console.log('requestMenus 开始...')

      // 根据当前用户请求对应的菜单树
      const res = await getMenuTree()
      console.log('getMenuTree API 返回', res)
      const { data } = res
      console.log('菜单数据', data)

      // 备份原始菜单数据，用于判断是否显示系统管理按钮等
      this.rawMenuData = (data || []) as Partial<Menu>[]

      // 菜单为空时允许访问，不再抛出异常（app-card 等静态路由仍可正常加载）
      if (isEmpty(data)) {
        console.log('用户菜单为空，跳过动态路由生成')
        this.setMenus([])
        this.setMenuTree([])
        this.setMenuOptions([])
        return []
      }

      // 递归过滤按钮类型(menuType===2)，只保留目录(0)和菜单(1)
      const menuTree = this.filterMenuTree(data || [])

      // 构建完整路径
      this.buildFullPaths(menuTree, '')

      // 设置Icon组件
      await this.loadIcons(menuTree)

      // 保存菜单数据
      this.setMenus((data || []) as Partial<Menu>[])
      this.setMenuTree(menuTree)

      // 转换为菜单选项用于渲染（同步调用）
      const options = menus2Options(menuTree as any)
      console.log('菜单选项生成完成', options)
      this.setMenuOptions(options)

      return menuTree
    },

    /**
     * 递归过滤菜单树，移除按钮类型
     */
    filterMenuTree(menus: MenuTree[]): MenuTree[] {
      return menus
        .filter(menu => menu.menuType !== 2) // 过滤按钮类型
        .map(menu => {
          // 递归处理子菜单
          if (menu.children && menu.children.length > 0) {
            menu.children = this.filterMenuTree(menu.children)
          }
          return menu
        })
    },

    /**
     * 递归构建完整路径
     * 所有路径都需要加上基座应用前缀 /siview-base
     */
    buildFullPaths(menus: MenuTree[], parentPath: string) {
      menus.forEach(menu => {
        // 构建当前菜单的完整路径（包含基座路径前缀）
        const currentPath = parentPath + (menu.path.startsWith('/') ? menu.path : '/' + menu.path)
        // 基座路径前缀 + 当前路径，确保以基座路径开头
        menu.fullPath = BASE_PATH + currentPath.replace(/\/+/g, '/')

        // 设置菜单名称和标签
        menu.name = menu.menuName || `menu_${menu.id}`
        menu.label = menu.menuName

        // 递归处理子菜单
        if (menu.children && menu.children.length > 0) {
          // 子菜单的 parentPath 应是去掉基座前缀的路径，因为基座前缀只在根层级添加
          this.buildFullPaths(menu.children, currentPath.replace(/\/+/g, '/'))
        }
      })
    },

    /**
     * 排序菜单
     */
    sortMenus(menus: MenuTree[]) {
      menus.sort((a, b) => (a.sort || 0) - (b.sort || 0))
      menus.forEach(menu => {
        if (menu.children?.length) {
          this.sortMenus(menu.children)
        }
      })
    },

    /**
     * 加载图标组件
     */
    async loadIcons(menus: MenuTree[]) {
      await Promise.all(
        menus.map(
          (menu) =>
            new Promise<void>(async (resolve) => {
              menu.iconComp = await loadIcon(menu.icon)
              if (menu.children?.length) await this.loadIcons(menu.children)
              resolve()
            })
        )
      )
    },

    async requestRoutes() {
      const menuTree = await this.requestMenus()
      if (isEmpty(menuTree)) return []
      return generateRoutes(menuTree)
    },

    getMenuByName(name: string): Undefinable<Partial<Menu>> {
      return this.getFlattenMenus.find(menu => menu?.menuName === name)
    },
    getMenuByFullPath(fullPath: string): Undefinable<Partial<Menu>> {
      return this.getFlattenMenus.find(menu => menu.fullPath === fullPath)
    },
    gotoUpdateMenu() {
      this.toUpdateMenus = true
    },
    clear() {
      this.setMenus([])
      this.setMenuTree([])
      this.setMenuOptions([])
      this.rawMenuData = []
      this.gotoUpdateMenu()
    },
    isLeaf(name: string) {
      const res = this.getFlattenMenus.find(menu => menu.name === name)
      return res && (!res.children || !res.children.length)
    },
    findMenusByClientId(clientId: string, menuPath?: string) {
      const menus = this.menus?.filter?.((menu: Partial<Menu>) => (menu as any).clientId === clientId)
      return (menuPath ? menus?.find(({ path }) => path === menuPath) : menus) || []
    },
  },
})

// Need to be used outside the setup
export function useAsyncRouteStoreWithOut() {
  return useAsyncRouteStore(store)
}