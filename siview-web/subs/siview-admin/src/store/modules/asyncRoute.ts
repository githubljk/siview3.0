import type { Menu, MenuTree } from '/#/type/system/menu'
import type { AppRouteRecordRaw } from '/#/type/common'
import { defineStore } from 'pinia'
import { getMenuTree } from '@/api/system/menu'
import { flatten } from '@/utils/tree'
import { generateRoutes, menus2Options } from '@/utils/route'
import { LoginRoute } from '@/router'
import { loadIcon } from '@/utils/icon'
import { isEmpty } from 'lodash-es'
import { useUserStoreWithOut } from './user'
import { useSubAppInfoStoreWithOut } from './subAppInfo'

export interface IAsyncRouteState {
  menus: Partial<Menu>[]
  menuTree: MenuTree[]
  menuOptions: any[]
  toUpdateMenus: boolean
  firstRoutePath: string | null
  rawMenuData: Partial<Menu>[]
}

export const useAsyncRouteStore = defineStore({
  id: 'async-route',
  // 禁用全局持久化，避免切换子应用时加载到其他子应用的旧菜单
  persist: false,
  state: (): IAsyncRouteState => ({
    menus: [],
    menuTree: [],
    menuOptions: [],
    toUpdateMenus: true,
    firstRoutePath: null,
    rawMenuData: [],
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
    // 判断后端菜单数据
    hasRawMenus(): boolean {
      return this.rawMenuData.length > 0
    },
    getMenuOptions(): any[] {
      return this.menuOptions || []
    },
    getToUpdateMenus(): boolean {
      return this.toUpdateMenus
    },
    getFirstRoutePath(): string | null {
      return this.firstRoutePath
    },
    getMenus(): Partial<Menu>[] {
      return this.menus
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

      // 检查是否在 qiankun 环境下
      const subAppInfoStore = useSubAppInfoStoreWithOut()
      const userStore = useUserStoreWithOut()

      // 如果在 qiankun 环境下且还没有 appToken，先获取 appToken, (appKey -> appToken -> menu, 相互对应)
      if (subAppInfoStore.isInitialized && !subAppInfoStore.hasAppToken) {
        console.log('[AsyncRoute] 在 qiankun 环境下，先获取 appToken...')
        const success = await userStore.requestAppToken()
        if (!success) {
          console.warn('[AsyncRoute] appToken 获取失败，无法请求菜单')
          // 在 qiankun 环境下，appToken 获取失败不应该跳转到登录页
          // 直接返回空菜单，让子应用继续运行
          return []
        }
        console.log('[AsyncRoute] appToken 获取成功，继续请求菜单')
      }



      // 根据当前用户请求对应的菜单树
      const res = await getMenuTree()
      console.log('getMenuTree API 返回', res)
      const { data } = res
      console.log('菜单数据', data)
      // 备份原始菜单数据，用于判断是否显示系统管理按钮等
      this.rawMenuData = (data || []) as Partial<Menu>[]


      // 检查权限 - 在 qiankun 环境下允许空菜单
      if (isEmpty(data)) {
        if (subAppInfoStore.isInitialized) {
          console.log('[AsyncRoute] qiankun 环境，菜单为空，允许继续运行')
          // 清除旧菜单数据，避免显示其他子应用的菜单
          this.clear()
          return []
        }
        throw new Error('您没有权限访问本系统')
      }

      // 递归过滤按钮类型(menuType===2)，只保留目录(0)和菜单(1)
      const rawMenuCount = this.countMenus(data || [])
      const menuTree = this.filterMenuTree(data || [])
      const filteredMenuCount = this.countMenus(menuTree)
      console.log('[菜单处理] 过滤按钮类型:', {
        原始菜单数量: rawMenuCount,
        过滤后菜单数量: filteredMenuCount,
        差异: rawMenuCount - filteredMenuCount,
        原始数据: data,
        过滤后数据: menuTree,
      })

      // 构建完整路径
      this.buildFullPaths(menuTree, '')
      const afterBuildPathCount = this.countMenus(menuTree)
      console.log('[菜单处理] 构建 fullPath 后:', {
        菜单数量: afterBuildPathCount,
        菜单树: menuTree,
      })

      // 设置Icon组件
      await this.loadIcons(menuTree)
      const afterIconCount = this.countMenus(menuTree)
      console.log('[菜单处理] 图标加载完成后:', { 菜单数量: afterIconCount })

      // 保存菜单数据
      this.setMenus((data || []) as Partial<Menu>[])
      this.setMenuTree(menuTree)

      // 计算第一个叶子路由路径（用于根路径重定向）
      this.firstRoutePath = this.findFirstLeafPath(menuTree)

      // 转换为菜单选项用于渲染（同步调用）
      const options = menus2Options(menuTree as any)
      const optionCount = this.countMenuOptions(options)
      console.log('[菜单处理] 菜单选项生成:', {
        菜单树节点数: afterIconCount,
        菜单选项数: optionCount,
        差异: afterIconCount - optionCount,
        提示: optionCount < afterIconCount ? '部分菜单因 visible=1(隐藏) 未出现在侧边栏' : '数量一致',
        菜单选项: options,
      })

      // 菜单数据需要划分显示，分别是项目管理页面左侧菜单，项目详情页面左侧菜单

      // 总菜单数据
      this.setMenuOptions(options)

      return menuTree
    },

    /**
     * 递归过滤菜单树，移除按钮类型
     */
    filterMenuTree(menus: MenuTree[]): MenuTree[] {
      const removedItems = menus.filter(menu => menu.menuType === 2)
      if (removedItems.length > 0) {
        console.log('[filterMenuTree] 过滤按钮类型(menuType=2):', removedItems.map(m => ({
          id: m.id,
          menuName: m.menuName,
          menuType: m.menuType,
          path: m.path,
        })))
      }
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
     * 所有路径都需要加上应用路径前缀 /${baseAppKey}/${appKey}
     * 例如：/siview-base/siview-admin/monitor
     */
    buildFullPaths(menus: MenuTree[], parentPath: string) {
      const subAppInfoStore = useSubAppInfoStoreWithOut()
      const pathPrefix = subAppInfoStore.getPathPrefix

      menus.forEach(menu => {
        const currentPath = parentPath + (menu.path.startsWith('/') ? menu.path : '/' + menu.path)
        // 完整路径 = 应用路径前缀 + 当前路径
        menu.fullPath = pathPrefix + currentPath.replace(/\/+/g, '/')

        // 设置菜单名称和标签
        menu.name = menu.menuName || `menu_${menu.id}`
        menu.label = menu.menuName

        // 递归处理子菜单
        if (menu.children && menu.children.length > 0) {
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
     * 递归查找第一个叶子菜单的路径（有 component 的菜单）
     * 用于根路径重定向到第一个可用页面
     */
    findFirstLeafPath(menus: MenuTree[]): string | null {
      for (const menu of menus) {
        // 目录类型（menuType=0）没有 component，需要继续查找子路由
        if (menu.component) {
          return menu.path
        }
        if (menu.children?.length) {
          const childPath = this.findFirstLeafPath(menu.children)
          if (childPath) {
            return `${menu.path}/${childPath}`.replace(/\/+/g, '/')
          }
        }
      }
      return null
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
      this.firstRoutePath = null
      this.rawMenuData = []
      this.gotoUpdateMenu()
    },
    isLeaf(name: string) {
      const res = this.getFlattenMenus.find(menu => menu.name === name)
      return res && (!res.children || !res.children.length)
    },
    findMenusByClientId(_clientId: string, _menuPath?: string) {
      // Find menus by clientId - currently not implemented as menus is an array
      // Return empty array as placeholder
      return []
    },

    /**
     * 递归统计菜单树中的节点数量（不包括按钮类型）
     */
    countMenus(menus: any[]): number {
      let count = 0
      for (const menu of menus) {
        if (menu.menuType !== 2) {
          count++
        }
        if (menu.children && menu.children.length > 0) {
          count += this.countMenus(menu.children)
        }
      }
      return count
    },

    /**
     * 统计菜单选项数量（用于侧边栏显示）
     */
    countMenuOptions(options: any[]): number {
      let count = 0
      for (const opt of options) {
        count++
        if (opt.children && opt.children.length > 0) {
          count += this.countMenuOptions(opt.children)
        }
      }
      return count
    },
  },
})

// Need to be used outside the setup
export function useAsyncRouteStoreWithOut() {
  // 从全局获取 pinia 实例，避免循环依赖
  // window.__PINIA__ 在 store/index.ts 创建时设置
  const pinia = (window as any).__PINIA__
  if (!pinia) {
    throw new Error('Pinia store not initialized. Make sure setupStore is called before using store outside setup.')
  }
  return useAsyncRouteStore(pinia)
}