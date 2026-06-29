import type { LoginParams, } from '/#/type/system/login'
import type { User, } from '/#/type/system/user'
import type { App } from '../../../typings/type/system/app'
import { defineStore } from 'pinia'
import { createStorage } from '@/utils/storage'
import { encryptPassword } from '@/utils/cryptoJS'
import { createAccessTokenKey } from '@/utils/token'
import { login, logout as doLogout, getUserInfo } from '@/api/system/login'
import { getAppToken } from '@/api/system/token'
import { useAsyncRouteStoreWithOut } from './asyncRoute'
import { useSubAppInfoStoreWithOut } from './subAppInfo'
import { AppKeyEnum, ClientIdEnum } from '@/enums'

import { basicSetting } from '@/settings'
// import { listAllUser } from '@/api/system/user'
import { toLoginPage } from '@/router'
import { reduce, uniq } from 'lodash-es'
import { useBasicSetting } from '@/hooks'

import { cloneDeep } from 'lodash-es';

const Storage = createStorage({ storage: localStorage })
const { appKeySetting, loginSetting } = useBasicSetting()


export interface IUserState {
  userInfo?: User
  users: User[]
  userApps: App[] // 当前用户拥有的app列表
  toUpdateUserInfo: boolean
  toUpdateUserList: boolean
  freshingTokens: ClientIdEnum[]
}

export const useUserStore = defineStore({
  id: 'user',
  // 禁用全局持久化，避免切换子应用时加载到其他子应用的旧状态
  persist: false,
  state: (): IUserState => ({
    userInfo: undefined,
    users: [],
    userApps: [],
    toUpdateUserInfo: true,
    toUpdateUserList: true,
    freshingTokens: [],
  }),
  getters: {
    getUserInfo(): Undefinable<User & { avatar?: Blob }> {
      return this.userInfo
    },
    // getPermissions(): string[] {
    //   return this.userInfo?.roles?.map(({ roleKey }) => roleKey) || []
    // },
    isMobile() {
      return /Mobi/i.test(navigator.userAgent)
    },
    getUserList(): User[] {
      return this.users
    },
    getToUpdateUserInfo(): boolean {
      return this.toUpdateUserInfo
    },
    getToUpdateUserList(): boolean {
      return this.toUpdateUserList
    },
    getUserApps(): App[] {
      return this.userApps
    },
    // isAdmin(): boolean {
    //   return !!find(this.userInfo?.roles || [], role => role.admin)
    // },

  },
  actions: {
    getTokens(): Recordable<string> {
      return reduce(
        this.getAppKeys(),
        (acc, appkey) => {
          acc[`${appkey}`] = Storage.get(createAccessTokenKey(appkey)) || ''
          return acc
        },
        {}
      )
    },
    // getClientIds() {
    //   const prefixSetting = httpSetting.prefix;
    //   return uniq(Object.values(prefixSetting)) || [];
    // },

    getAppKeys() {
      return uniq(Object.values(appKeySetting)) || []
    },
    // setLoginSign(loginSign?: string) {
    //   loginSign
    //     ? Storage.setCookie({
    //       name: LOGIN_SIGN_KEY,
    //       value: loginSign,
    //       expire: cacheSetting.loginSign.timeout,
    //     })
    //     : Storage.removeCookie(LOGIN_SIGN_KEY)
    //   appManager.postData({ [AppDataEnum.LOGIN_SIGN]: loginSign })
    // },
    setToken(appKey: AppKeyEnum, token?: string) {
      if (!appKey) return
      const tokenKey = createAccessTokenKey(appKey)
      if (!token) {
        Storage.remove(tokenKey)
        return
      }
      Storage.set(tokenKey, token)
    },
    setUserInfo(userInfo?: User) {
      this.userInfo = userInfo
    },
    setUsers(users: User[]) {
      this.users = users
    },
    setUserApps(apps: App[]) {
      this.userApps = apps
    },
    removeToken(appKey?: AppKeyEnum) {
      if (appKey) this.setToken(appKey)
      // else this.getClientIds();
    },
    // removeLoginSign() {
    //   this.setLoginSign('')
    // },
    removeUserInfo() {
      this.setUserInfo(undefined)
    },
    /**
     * 登录
     * @param params
     */
    async login(
      params: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'>
    ): Promise<boolean> {
      //首先检查本地已有的 baseToken是否过期
      if (this.checkTokens()) return true

      //如果本地baseToken已经过期，则重新获取 Basetoken
      return await this.requestBaseToken(params)
    },
    /**
     * 登出
     */
    async logout() {
      window.$loading.start('正在退出登录...')
      try {
        window.$message.destroyAll()

        // 1. 先调用 logout（需要有效的 token）
        const subAppInfoStore = useSubAppInfoStoreWithOut()
        const baseLogout = subAppInfoStore.getLogout

        if (baseLogout) {
          // 在 qiankun 环境下，先调用基座的 logout（基座会调用 API + 清除基座状态）
          await baseLogout()
          // 然后清除子应用自己的状态
          this.clear()
        } else {
          // 独立运行时，先调用 logout API，再清除状态
          await doLogout()
          this.clear()
          window.$message.success('成功退出登录')
          toLoginPage()
        }
      } finally {
        window.$loading.stop()
      }
    },
    /**
     * 请求基座应用令牌
     * @param clientIds 客户端列表
     * @param isLock 是否锁屏
     */
    async requestBaseToken(
      params: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'>
    ): Promise<boolean> {
      try {
        if (!params) return false

        let payload: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'> = { username: '', password: '' }
        payload = cloneDeep(params)

        const secretKey = loginSetting.passwordSecretKey // 系统默认加密key
        // 对明文密码加密传输
        payload.password = encryptPassword(payload.password, secretKey)

        // mock
        // const response1 = { success: true, data: { accessToken: '12123232', expiresIn: 3333333 } }
        // if (response1.success && response1.data) {
        //   const { accessToken, expiresIn } = response1.data;
        //   // set baseToken
        //   Storage.set(createAccessTokenKey(AppKeyEnum.SIVIEW_BASE), accessToken, expiresIn);
        //   return true;
        // }

        // 请求登陆接口
        window.$loading.start('正在登录...')
        // debugger
        try {
          const response = await login(payload)
          if (response.success && response.data) {
            const { accessToken, expiresIn, user } = response.data

            // set baseToken
            Storage.set(createAccessTokenKey(AppKeyEnum.SIVIEW_BASE), accessToken, expiresIn)
            // set userInfo
            // todo user信息不够，需要另一个gateway接口获取才可以

            this.setUserInfo(user)

            window.$loading.stop()
            return true
          }
          window.$loading.stop()
          return false
        } catch (error) {
          console.log('登陆报错', error)
          window.$loading.stop()
          return false
        }
      } catch (error) {
        console.error(error)
        window.$message.error('获取令牌失败,请重新登录')
        return false
      }
    },
    // async freshToken(clientId: ClientIdEnum) {
    //   const { freshingTokens } = this
    //   if (!clientId || freshingTokens.includes(clientId)) return
    //   if (!this.getLoginSign()) return false
    //   let accessToken = ''
    //   if (clientId === ClientIdEnum.SIVIEW_CENTER) {
    //     // freshingTokens.push(clientId);
    //     accessToken = (await getSiviewToken()).data?.accessToken || ''
    //     const index = freshingTokens.findIndex(item => item === clientId)
    //     freshingTokens.splice(index, 1)
    //   } else if (clientId === ClientIdEnum.USER_SERVER) {
    //     freshingTokens.push(clientId)
    //     accessToken = (await getUserToken()).data?.accessToken || ''
    //     const index = freshingTokens.findIndex(item => item === clientId)
    //     freshingTokens.splice(index, 1)
    //   }
    //   if (!accessToken) return false
    //   Storage.set(createAccessTokenKey(clientId), accessToken, cacheSetting.token.timeout)
    //   return true
    // },
    /**
     * 检查令牌
     * qiankun 环境下只检查 baseToken（appToken 由 requestAppToken 按需获取）
     * 独立运行模式下检查 baseToken 和 appToken
     * @returns 是否通过
     */
    checkTokens() {
      const subAppInfoStore = useSubAppInfoStoreWithOut()

      // qiankun 环境下只检查 baseToken，appToken 在请求菜单时按需获取
      // if (subAppInfoStore.isInitialized) {
      //   const baseToken = Storage.get('SIVIEW_BASE__ACCESS_TOKEN') || ''
      //   return baseToken.length > 0
      // }

      // 独立运行模式：检查 baseToken 和 appToken
      const baseAppKey = subAppInfoStore.getBaseAppKey
      const appKey = subAppInfoStore.getAppKey
      const tokens = this.getTokens()
      return (tokens[`${baseAppKey}`] || '').length > 0 && (tokens[`${appKey}`] || '').length > 0
    },
    /**
     * 请求子应用 appToken
     * 使用基座 baseToken 请求子应用的 appToken
     * 优先从 subAppInfoStore 获取 baseToken，其次从 localStorage 读取
     * @returns 是否成功获取
     */
    async requestAppToken(): Promise<boolean> {
      const subAppInfoStore = useSubAppInfoStoreWithOut()
      const appKey = subAppInfoStore.getAppKey

      if (!appKey) {
        console.warn('[UserStore] appKey 不存在，无法请求 appToken')
        return false
      }

      // 优先从 store 获取 baseToken，其次从 localStorage 读取（与基座存储格式一致）
      let baseToken = subAppInfoStore.getBaseToken
      if (!baseToken) {
        // baseToken = Storage.get('SIVIEW_BASE__ACCESS_TOKEN') || ''
        baseToken = Storage.get(createAccessTokenKey(AppKeyEnum.SIVIEW_BASE)) || ''
      }

      if (!baseToken) {
        console.warn('[UserStore] baseToken 不存在，无法请求 appToken')
        return false
      }

      try {
        console.log('[UserStore] 开始请求 appToken:', { appKey, baseTokenExists: !!baseToken })
        const response = await getAppToken({ appKey })

        if (response.success && response.data?.accessToken) {
          const { accessToken } = response.data

          // 保存 appToken 到 subAppInfoStore（内部会同步保存到 localStorage）
          subAppInfoStore.setAppToken(accessToken)

          console.log('[UserStore] appToken 获取成功:', {
            appKey,
            accessTokenExists: !!accessToken,
          })

          return true
        }

        console.warn('[UserStore] appToken 获取失败:', response)
        return false
      } catch (error) {
        console.error('[UserStore] appToken 获取失败:', error)
        return false
      }
    },
    // 请求用户信息
    // async requestUserInfo() {
    //   const data = this.getUserInfo()

    //   if (data) {
    //     this.toUpdateUserInfo = false
    //     const interval = basicSetting.intervalSetting.userinfo
    //     interval > 0 &&
    //       setTimeout(() => {
    //         this.toUpdateUserInfo = true
    //       }, interval)
    //     this.setUserInfo(data)
    //   }
    //   return data
    // },
    // 请求用户信息
    async requestUserInfo() {
      const res = await getUserInfo()
      const data = res.data

      if (data) {
        this.toUpdateUserInfo = false
        const interval = basicSetting.intervalSetting.userinfo
        interval > 0 &&
          setTimeout(() => {
            this.toUpdateUserInfo = true
          }, interval)
        this.setUserInfo(data as User)
      }
      return data
    },
    // 请求所有用户信息
    // async requestAllUser() {
    //   this.toUpdateUserList = false
    //   const { data } = await listAllUser()
    //   if (data) {
    //     const interval = basicSetting.intervalSetting.userinfo
    //     interval > 0 &&
    //       setTimeout(() => {
    //         this.toUpdateUserList = true
    //       }, interval)
    //     this.setUsers(data)
    //   }
    //   return this.getUserList
    // },
    // 请求用户应用列表
    // async requestUserApps() {
    //   const { data: apps } = await getUserApps()
    //   if (apps) {
    //     this.setUserApps(apps)
    //   }
    // },
    // // 刷新身份令牌
    // async refreshToken() {
    //   await this.refreshToken()
    //   await this.requestUserInfo()
    // },
    // gotoUpdateUserInfo() {
    //   this.toUpdateUserInfo = true
    // },
    gotoUpdateUserList() {
      this.toUpdateUserList = true
    },
    getUserById(userId: number): Undefinable<User> {
      return this.getUserList.find(user => user.id === userId)
    },
    clearTokenAndLoginSign() {
      this.removeToken()
    },
    clear() {
      const asyncRouteStore = useAsyncRouteStoreWithOut()
      this.removeToken()
      this.removeUserInfo()
      this.setUsers([])
      // this.gotoUpdateUserInfo()
      this.gotoUpdateUserList()
      asyncRouteStore.clear()
      // useAppInfo().clear()
      Storage.clear()
      Storage.clearCookie()
      Storage.clearSession()
    },
  },
})

// Need to be used outside the setup
export function useUserStoreWithOut() {
  const pinia = (window as any).__PINIA__
  if (!pinia) {
    throw new Error('Pinia store not initialized.')
  }
  return useUserStore(pinia)
}
