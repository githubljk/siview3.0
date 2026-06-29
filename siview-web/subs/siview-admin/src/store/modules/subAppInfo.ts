/**
 * 子应用信息 Store
 *
 * 功能说明：
 * 1. 保存子应用自己的应用信息（从基座应用下发获取）
 * 2. 保存子应用路由前缀（基座appKey + 子应用appKey）
 * 3. 保存基座应用下发的数据和函数
 *
 * @module store/modules/subAppInfo
 */

import type { App as AppType } from '../../../typings/type/system/app'
import { defineStore } from 'pinia'
import { useThemeStoreWithOut } from './theme'
import { useUserStoreWithOut } from './user'
import { AppKeyEnum } from '@/enums'
import { createStorage } from '@/utils/storage'
import { createAccessTokenKey } from '@/utils/token'

const Storage = createStorage({ storage: localStorage })



/** 子应用信息状态接口 */
export interface ISubAppInfoState {
  /** 当前子应用的应用信息（从基座下发获取） */
  appInfo: AppType | null
  /** 子应用 appKey */
  appKey: AppKeyEnum | null
  /** 基座应用 appKey */
  baseAppKey: string
  /** 子应用路由前缀：基座appKey + 子应用appKey（qiankun模式为空，由activeRule控制） */
  routePrefix: string
  /** 基座应用下发的数据 */
  baseData: Record<string, any>
  /** 基座应用下发的函数 */
  baseMethods: Record<string, Function>
  /** 是否已从基座获取信息 */
  initialized: boolean
  /** 基座下发的 token（用于请求子应用 appToken） */
  baseToken: string
  /** 子应用自己的 token（用于后续 API 请求） */
  appToken: string
}

export const useSubAppInfoStore = defineStore({
  id: 'sub-app-info',
  // 禁用全局持久化，避免切换子应用时加载到其他子应用的旧状态
  // appToken 通过 localStorage 手动管理（见 initFromBaseApp 和 setAppToken）
  persist: false,
  state: (): ISubAppInfoState => ({
    appInfo: null,
    appKey: AppKeyEnum.SIVIEW_ADMIN,// 子应用标识,
    baseAppKey: AppKeyEnum.SIVIEW_BASE, // 基座应用标识
    routePrefix: '',
    baseData: {},
    baseMethods: {},
    initialized: false,
    baseToken: '',
    appToken: '',
  }),
  getters: {
    /** 获取子应用信息 */
    getAppInfo(): AppType | null {
      return this.appInfo
    },
    /** 获取子应用 appKey */
    getAppKey(): AppKeyEnum | null {
      return this.appKey
    },
    /** 获取基座应用 appKey */
    getBaseAppKey(): string {
      return this.baseAppKey
    },
    /** 获取子应用路由前缀 */
    getRoutePrefix(): string {
      return this.routePrefix
    },
    /** 获取基座下发的数据 */
    getBaseData(): Record<string, any> {
      return this.baseData
    },
    /** 获取基座下发的函数 */
    getBaseMethods(): Record<string, Function> {
      return this.baseMethods
    },
    /** 获取基座下发的指定数据 */
    getBaseDataByKey: (state: ISubAppInfoState) => (key: string): any => {
      return state.baseData[key]
    },
    /** 获取基座下发的指定函数 */
    getBaseMethodByKey: (state: ISubAppInfoState) => (key: string): Function | undefined => {
      return state.baseMethods[key]
    },
    /** 获取跳转到基座主页的钩子函数 */
    getGoToHomePage(): Function | undefined {
      return this.baseMethods['goToHomePage']
    },
    /** 是否有跳转到基座主页的钩子函数 */
    hasGoToHomePage(): boolean {
      return !!this.baseMethods['goToHomePage']
    },
    /** 获取跳转到基座个人中心的钩子函数 */
    getGoToProfile(): Function | undefined {
      return this.baseMethods['goToProfile']
    },
    /** 是否有跳转到基座个人中心的钩子函数 */
    hasGoToProfile(): boolean {
      return !!this.baseMethods['goToProfile']
    },
    /** 获取基座下发的 logout 钩子函数 */
    getLogout(): Function | undefined {
      return this.baseMethods['logout']
    },
    /** 获取基座下发的用户信息 */
    getUserInfo(): any {
      return this.baseData['userInfo']
    },
    /** 获取基座下发的获取用户信息函数 */
    getRequestUserInfo(): Function | undefined {
      return this.baseMethods['requestUserInfo']
    },
    /** 是否有基座下发的 logout 钩子函数 */
    hasLogout(): boolean {
      return !!this.baseMethods['logout']
    },
    /** 获取基座的主题状态获取函数 */
    getGetIsDark(): Function | undefined {
      return this.baseMethods['getIsDark']
    },
    /** 获取当前主题状态（调用 getIsDark 函数） */
    isDark(): boolean {
      const getIsDark = this.baseMethods['getIsDark']
      if (getIsDark) {
        return getIsDark()
      }
      // 默认从 HTML class 判断
      return !document.documentElement.classList.contains('light')
    },
    /** 获取基座下发的主题变化回调 */
    getOnThemeChange(): Function | undefined {
      return this.baseMethods['onThemeChange']
    },
    /** 是否已初始化 */
    isInitialized(): boolean {
      return this.initialized
    },
    /** 获取基座下发的 baseToken */
    getBaseToken(): string {
      return this.baseToken
    },
    /** 获取子应用的 appToken */
    getAppToken(): string {
      return this.appToken
    },
    /** 是否有 baseToken */
    hasBaseToken(): boolean {
      return !!this.baseToken && this.baseToken.length > 0
    },
    /** 是否有 appToken */
    hasAppToken(): boolean {
      return !!this.appToken && this.appToken.length > 0
    },
    /** 获取子应用主分支 entry */
    getMainEntry(): string | null {
      if (!this.appInfo) return null
      const mainBranch = this.appInfo.branches?.find(b => b.isMain === 1)
      return mainBranch?.url || null
    },
    /**
     * 获取路径前缀（始终为 /${baseAppKey}/${appKey}）
     * 用于构建菜单 fullPath 和剥离路径前缀
     * 与 routePrefix 的区别：routePrefix 在 qiankun 模式下为空（由 activeRule 控制），
     * pathPrefix 始终包含完整的应用路径层级
     */
    getPathPrefix(): string {
      return `/${this.baseAppKey}/${this.appKey}`
    },
    /** 构建子应用完整路由路径 */
    buildFullPath: (state: ISubAppInfoState) => (childPath: string): string => {
      const normalizedPath = childPath.startsWith('/') ? childPath : `/${childPath}`
      return `${state.routePrefix}${normalizedPath}`
    },
    /** 剥离路由前缀，将 fullPath 转换为本地路径 */
    stripRoutePrefix: (state: ISubAppInfoState) => (fullPath: string): string => {
      if (!state.routePrefix) return fullPath
      if (fullPath.startsWith(state.routePrefix)) {
        const stripped = fullPath.slice(state.routePrefix.length)
        return stripped || '/'
      }
      return fullPath
    },
    /**
     * 剥离路径前缀（/${baseAppKey}/${appKey}），将 fullPath 转换为本地路径
     * 用于菜单 fullPath -> 本地路径的转换
     * fullPath 示例：/siview-base/siview-admin/monitor -> /monitor
     */
    stripPathPrefix: (state: ISubAppInfoState) => (fullPath: string): string => {
      const pathPrefix = `/${state.baseAppKey}/${state.appKey}`
      if (fullPath.startsWith(pathPrefix)) {
        const stripped = fullPath.slice(pathPrefix.length)
        return stripped || '/'
      }
      return fullPath
    },
  },
  actions: {
    /**
     * 初始化子应用信息
     * 在 qiankun mount 时调用，接收基座下发的 props
     * @param props qiankun 下发的 props
     */
    async initFromBaseApp(props: any) {
      console.log('[SubAppInfo] 初始化子应用信息, props:', props)

      // 从 props 中获取应用信息
      const appInfo = props?.appInfo as AppType
      if (appInfo) {
        this.setAppKey()
        this.setAppInfo(appInfo)
        this.buildRoutePrefix()
      }

      // // 保存基座下发的数据
      // if (props?.data) {
      //   this.setBaseData(props.data)
      // }

      // //保存基座下发的函数
      // if (props?.methods) {
      //   this.setBaseMethods(props.methods)
      // }

      // 保存跳转到基座主页的钩子函数
      if (props?.goToHomePage && typeof props.goToHomePage === 'function') {
        this.baseMethods['goToHomePage'] = props.goToHomePage
      }

      // 保存跳转到基座个人中心的钩子函数
      if (props?.goToProfile && typeof props.goToProfile === 'function') {
        this.baseMethods['goToProfile'] = props.goToProfile
      }

      // 保存获取用户头像钩子函数
      if (props?.getUserAvatar && typeof props.getUserAvatar === 'function') {
        this.baseMethods['getUserAvatar'] = props.getUserAvatar
      }

      // 保存基座下发的用户信息
      if (props?.userInfo) {
        this.baseData['userInfo'] = props.userInfo
      }

      // 保存基座下发的获取用户信息函数
      if (props?.requestUserInfo && typeof props.requestUserInfo === 'function') {
        this.baseMethods['requestUserInfo'] = props.requestUserInfo
      }

      // 保存基座下发的 logout 钩子函数
      if (props?.logout && typeof props.logout === 'function') {
        this.baseMethods['logout'] = props.logout
      }

      // 保存基座下发的主题变化回调
      if (props?.onThemeChange && typeof props.onThemeChange === 'function') {
        this.baseMethods['onThemeChange'] = props.onThemeChange
      }

      // 保存基座的主题状态获取函数
      if (props?.getIsDark && typeof props.getIsDark === 'function') {
        this.baseMethods['getIsDark'] = props.getIsDark
        // 同步基座的主题状态
        const isDark = props.getIsDark()
        const themeStore = useThemeStoreWithOut()
        themeStore.setTheme(isDark ? 'dark' : 'light')
        console.log('[SubAppInfo] 同步基座主题:', isDark ? 'dark' : 'light')
      }

      // 保存基座下发的 baseToken，并检测是否发生变化
      if (props?.baseToken) {
        const baseTokenChanged = this.baseToken !== props.baseToken
        this.setBaseToken(props.baseToken)

        if (baseTokenChanged || !this.appToken) {
          // baseToken 发生变化（如基座重新登录）或当前无 appToken，旧 appToken 失效，需要清除后重新获取
          console.log('[SubAppInfo] baseToken 变更或 appToken 不存在，清除旧 appToken 并重新请求')
          if (this.appKey) {
            Storage.remove(createAccessTokenKey(this.appKey))
          }
          this.appToken = ''

          // 使用新的 baseToken 主动请求新的 appToken
          if (this.appKey) {
            try {
              const userStore = useUserStoreWithOut()
              const success = await userStore.requestAppToken()
              if (success) {
                console.log('[SubAppInfo] appToken 重新获取成功')
              } else {
                console.warn('[SubAppInfo] appToken 重新获取失败')
              }
            } catch (e) {
              console.warn('[SubAppInfo] 请求 appToken 失败:', e)
            }
          }
        }
      }

      // 读取 appToken：优先从 props 获取（基座预请求的），其次从 localStorage 读取
      // 如果 baseToken 已变更导致 appToken 被重新请求，此处不会覆盖已获取的值
      if (props?.appToken && !this.appToken) {
        this.setAppToken(props.appToken)
        console.log('[SubAppInfo] 从 props 获取 appToken')
      } else if (this.appKey && !this.appToken) {
        // 从 localStorage 读取已缓存的 appToken（使用与基座一致的 Storage.get 格式）
        const cachedToken = Storage.get(createAccessTokenKey(this.appKey))
        if (cachedToken) {
          this.appToken = cachedToken
          console.log('[SubAppInfo] 从 localStorage 获取 appToken')
        }
      }

      // 标记已初始化
      this.setInitialized(true)

      console.log('[SubAppInfo] 子应用信息初始化完成:', {
        appKey: this.appKey,
        routePrefix: this.routePrefix,
        pathPrefix: `/${this.baseAppKey}/${this.appKey}`,
        appInfo: this.appInfo,
        baseMethods: Object.keys(this.baseMethods),
      })
    },

    /** 设置子应用信息 */
    setAppInfo(appInfo: AppType) {
      this.appInfo = appInfo
    },

    /** 设置子应用 appKey */
    setAppKey() {
      this.appKey = AppKeyEnum.SIVIEW_ADMIN
    },

    /** 设置基座应用 appKey */
    setBaseAppKey(baseAppKey: string) {
      this.baseAppKey = baseAppKey
    },

    /** 构建路由前缀：基座appKey + 子应用appKey */
    buildRoutePrefix() {
      this.routePrefix = `/${this.baseAppKey}/${this.appKey}`
    },

    /** 设置路由前缀 */
    setRoutePrefix(prefix: string) {
      this.routePrefix = prefix
    },

    // /** 设置基座下发的数据 */
    // setBaseData(data: Record<string, any>) {
    //   this.baseData = data
    // },

    /** 设置基座下发的函数 */
    setBaseMethods(methods: Record<string, Function>) {
      this.baseMethods = methods
    },

    /** 设置初始化状态 */
    setInitialized(status: boolean) {
      this.initialized = status
    },

    /** 设置基座下发的 baseToken */
    setBaseToken(token: string) {
      this.baseToken = token
    },

    /** 设置子应用的 appToken，同时保存到 localStorage（与基座格式一致） */
    setAppToken(token: string) {
      this.appToken = token
      // 同步保存到 localStorage，确保切换子应用后 token 不丢失
      if (token && this.appKey) {
        Storage.set(createAccessTokenKey(this.appKey), token)
      }
    },

    /** 更新基座数据（单个字段） */
    updateBaseData(key: string, value: any) {
      this.baseData[key] = value
    },

    /** 清空状态 */
    clear() {
      // 清除 localStorage 中的 appToken
      if (this.appKey) {
        Storage.remove(createAccessTokenKey(this.appKey))
      }
      this.appInfo = null
      this.appKey = null
      this.routePrefix = ''
      this.baseData = {}
      this.baseMethods = {}
      this.initialized = false
      this.baseToken = ''
      this.appToken = ''
    },
  },
})

/** 用于外部调用（在 setup 外部使用） */
export function useSubAppInfoStoreWithOut() {
  const pinia = (window as any).__PINIA__
  if (!pinia) {
    throw new Error('Pinia store not initialized.')
  }
  return useSubAppInfoStore(pinia)
}