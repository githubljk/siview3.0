import type { LoginParams, } from '/#/type/system/login'
import type { User, } from '/#/type/system/user'
import type { App } from '/#/type/system/app'
import { defineStore } from 'pinia'
import { createStorage } from '@/utils/storage'
import { encryptPassword } from '@/utils/cryptoJS'
import { store } from '@/store'
// import { getUserDetail, } from '@/api/system/user'
import { login, logout as doLogout, getUserInfo, getUserApps, branchLogin as branchLoginApi } from '@/api/system/login'
import { getUserAvatar } from '@/api/system/user'
import { useAsyncRouteStoreWithOut } from './asyncRoute'
import { AppKeyEnum, ClientIdEnum } from '@/enums'
import { basicSetting } from '@/settings'
import { listAllUser } from '@/api/system/user'
import { toLoginPage } from '@/router'
// import appManager from '@/plugins/app-manager'
import { find, reduce, toUpper, uniq } from 'lodash-es'
import { useBasicSetting, useSystemSetting } from '@/hooks'
import { saveAppToken } from '@/utils/token-storage'


import { cloneDeep } from 'lodash-es';

const Storage = createStorage({ storage: localStorage })

const { appKeySetting } = useBasicSetting()
// const { cacheSetting } = useBasicSetting()
export interface IUserState {
  userInfo?: User & { avatar?: Blob }
  users: User[]
  userApps: App[] // 当前用户拥有的app列表
  toUpdateUserInfo: boolean
  toUpdateUserList: boolean
  freshingTokens: ClientIdEnum[]

}

export const useUserStore = defineStore({
  id: 'user',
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
    getPermissions(): string[] {
      return this.userInfo?.roles?.map(({ roleKey }) => roleKey) || []
    },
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
    isAdmin(): boolean {
      return !!find(this.userInfo?.roles || [], role => role.admin)
    },
    getLoginSign(): string {
      // Login sign functionality is disabled, return empty string
      return ''
    },

  },
  actions: {
    getTokens(): Recordable<string> {
      return reduce(
        // this.getClientIds(),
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
      //todo: 以后要删除的
      // if (clientId === 'sium-center')
      //   Storage.setCookie({
      //     name: SIUM_TOKEN_KEY,
      //     value: token,
      //     expire: cacheSetting.token.timeout,
      //   });
    },
    setUserInfo(userInfo?: User) {

      this.userInfo = userInfo
    },
    markUserInfoUpdated() {
      this.toUpdateUserInfo = false
      const interval = basicSetting.intervalSetting.userinfo
      interval > 0 &&
        setTimeout(() => {
          this.toUpdateUserInfo = true
        }, interval)
    },
    setUserAvatar(avatar?: Blob) {
      if (this.userInfo) {
        this.userInfo.avatar = avatar
      }
    },
    setUsers(users: User[]) {
      this.users = users
      // appManager.postData({ [AppDataEnum.USER_LIST]: users })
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
      // 获取基座 basetoken
      return await this.requestBaseToken(params)
    },
    /**
     * 登出
     */
    async logout() {
      window.$loading.start('正在退出登录...')
      try {
        await doLogout()
        window.$message.destroyAll()
        window.$message.success('成功退出登录')
      } catch (error) {
        // API 失败也继续清除本地状态并跳转登录页
        console.warn('[登出] API 调用失败，仍清除本地状态:', error)
        window.$message.destroyAll()
      } finally {
        this.clear()
        toLoginPage()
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
        const { loginSetting } = useSystemSetting()

        let payload: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'> = { username: '', password: '' }
        payload = cloneDeep(params)

        const secretKey = loginSetting.passwordSecretKey // 系统默认加密key
        // 对明文密码加密
        payload.password = encryptPassword(payload.password, secretKey)

        // 请求登陆接口
        window.$loading.start('正在登录...')
        try {
          const response = await login(payload)
          if (response.success && response.data) {
            const { baseTokenInfo, user } = response.data
            //保存 baseToken、expiresIn (是有效时长86400秒,一天）
            Storage.set(createAccessTokenKey(AppKeyEnum.SIVIEW_BASE), baseTokenInfo.token, baseTokenInfo.expiresIn)
            // 设置 userInfo 信息
            this.setUserInfo(user)
            this.markUserInfoUpdated()

            await this.requestUserAvatar();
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
    /**
     * 分支登录 — 一次登录拿到 baseToken + appToken
     * @param params 用户名密码
     * @param pathParams appKey 和 branchKey
     */
    async branchLogin(
      params: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'>,
      pathParams: { appKey: string; branchKey: string },
    ): Promise<boolean> {
      try {
        if (!params) return false
        const { loginSetting } = useSystemSetting()
        const payload = cloneDeep(params)
        const secretKey = loginSetting.passwordSecretKey
        payload.password = encryptPassword(payload.password, secretKey)

        window.$loading.start('正在登录...')
        try {
          const response = await branchLoginApi(payload, pathParams)
          if (response.success && response.data) {
            const { baseTokenInfo, appTokenInfo, user } = response.data
            // 保存 baseToken
            Storage.set(createAccessTokenKey(AppKeyEnum.SIVIEW_BASE), baseTokenInfo.token, baseTokenInfo.expiresIn)
            // 保存 appToken（分支登录直接返回，无需再调 /token/grant）
            saveAppToken(pathParams.appKey, appTokenInfo.token, appTokenInfo.expiresIn)
            this.setUserInfo(user)
            this.markUserInfoUpdated()
            await this.requestUserAvatar()
            window.$loading.stop()
            return true
          }
          window.$loading.stop()
          return false
        } catch (error) {
          console.log('分支登陆报错', error)
          window.$loading.stop()
          return false
        }
      } catch (error) {
        console.error(error)
        window.$message.error('分支登录失败,请重试')
        return false
      }
    },
    // async freshToken(clientId: ClientIdEnum) {
    //   const { freshingTokens } = this
    //   if (!clientId || freshingTokens.includes(clientId)) return
    //   if (!this.getLoginSign) return false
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
    //   Storage.set(createAccessTokenKey(clientId as unknown as AppKeyEnum), accessToken, cacheSetting.token.timeout)
    //   return true
    // },
    /**
     * 检查令牌
     * @returns 是否通过
     */
    checkTokens() {
      // alert('checkTokens')
      const res = this.getAppKeys().every(appKey => {

        return this.getTokens()[`${appKey}`].length > 0
      })
      return res
    },
    // 请求用户头像
    async requestUserAvatar() {
      if (this.userInfo?.userName) {
        const blob = await getUserAvatar(this.userInfo.userName)
        this.setUserAvatar(blob)
      }
    },
    // 请求用户信息
    async requestUserInfo() {
      const res = await getUserInfo()
      const data = res.data
      if (data) {
        this.markUserInfoUpdated()
        if (data?.userName) {
          const blob = await getUserAvatar(data.userName)
          const user = {
            ...data,
            avatar: blob
          }
          this.setUserInfo(user)
          return user

        }
        return data
      }
    },


    // 请求所有用户信息
    async requestAllUser() {
      this.toUpdateUserList = false
      const { data } = await listAllUser()
      if (data) {
        const interval = basicSetting.intervalSetting.userinfo
        interval > 0 &&
          setTimeout(() => {
            this.toUpdateUserList = true
          }, interval)
        this.setUsers(data)
      }
      return this.getUserList
    },
    // 请求用户应用列表
    async requestUserApps() {
      const { data: apps } = await getUserApps()
      if (apps) {
        this.setUserApps(apps)
      }
    },
    // 刷新身份令牌
    // async refreshToken() {
    //   await this.refreshToken()
    //   await this.requestUserInfo()
    // },
    gotoUpdateUserInfo() {
      this.toUpdateUserInfo = true
    },
    gotoUpdateUserList() {
      this.toUpdateUserList = true
    },
    getUserById(userId: number): Undefinable<User> {
      return this.getUserList.find(user => user.userId === userId)
    },
    clearTokenAndLoginSign() {
      this.removeToken()
    },
    clear() {
      const asyncRouteStore = useAsyncRouteStoreWithOut()
      this.removeToken()
      this.removeUserInfo()
      this.setUsers([])
      this.gotoUpdateUserInfo()
      this.gotoUpdateUserList()
      asyncRouteStore.clear()
      // useAppInfo().clear()
      Storage.clear()
      Storage.clearCookie()
      Storage.clearSession()
    },
  },
})

function createAccessTokenKey(appkey: AppKeyEnum) {
  return `${toUpper(appkey)}__ACCESS_TOKEN`.replaceAll('-', '_')
}

// Need to be used outside the setup
export function useUserStoreWithOut() {
  return useUserStore(store)
}
