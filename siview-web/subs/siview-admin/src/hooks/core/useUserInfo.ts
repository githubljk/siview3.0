import type { User } from '/#/type/system'
import { AppKeyEnum } from '@/enums'
import { useUserStoreWithOut } from '@/store'
import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'
import { getUserAvatar } from '@/api/system/user'
import { throttle } from '@/utils/common'
import { reduce } from 'lodash-es'

export function useUserInfo(keyField: 'userId' | 'name' = 'userId') {
  const userStore = useUserStoreWithOut()

  // const isAdmin = computed(() => userStore.isAdmin)

  const getUserInfo = computed(() => userStore.getUserInfo)

  const getUserList = computed(() => userStore.getUserList)

  const needUpdateUserInfo = computed(() => userStore.getToUpdateUserInfo)

  const needUpdateUserList = computed(() => userStore.getToUpdateUserList)

  // const freshToken = throttle(userStore.freshToken, 15000)

  function getToken(appKey: AppKeyEnum) {
    return userStore.getTokens()[`${appKey}`]
  }

  // const getLoginSign = userStore.getLoginSign

  const setUserInfo = userStore.setUserInfo

  // const setLoginSign = userStore.setLoginSign

  const checkToken = userStore.checkTokens

  const requestAppToken = userStore.requestAppToken;
  const requestBaseToken = userStore.requestBaseToken

  const requestUserInfo = userStore.requestUserInfo

  // const requestUserList = userStore.requestAllUser

  const clear = userStore.clear

  const login = userStore.login

  const logout = userStore.logout

  const refreshToken = throttle(userStore.requestBaseToken, 30000)

  function createOptions(disabled?: (userInfo: User) => boolean) {
    return unref(getUserList).map(userInfo => ({
      label: userInfo.nickName || useUserInfo.name,
      value: userInfo[`${keyField}`],
      disabled: disabled ? disabled(userInfo) : false,
    }))
  }

  function findUser(query?: number | string): Undefinable<User> {
    if (!query) return
    // if (typeof query === 'number') return unref(getUserList).find(({ userId }) => userId === query)
    if (typeof query === 'number') return unref(getUserList).find(({ id }) => id === query)
    if (typeof query === 'string')
      return unref(getUserList).find(
        ({ nickName, userName }) => nickName === query || userName === query
      )
  }

  function findUsers(querys: Array<number | string>): User[] {
    return reduce(
      querys,
      (acc: User[], query) => {
        const userInfo = findUser(query)
        if (userInfo) acc.push(userInfo)
        return acc
      },
      []
    )
  }

  /** 头像 Blob URL */
  const avatarUrl = ref('')

  /**
   * 加载用户头像
   * 调用 getUserAvatar API，将 Blob 转为 Object URL
   * @param userName 可选用户名，默认从当前用户信息获取
   */
  async function loadAvatar(userName?: string) {
    const name = userName || unref(getUserInfo)?.userName
    if (!name) return
    const blob = await getUserAvatar(name)
    if (blob && blob.size > 0) {
      if (avatarUrl.value) URL.revokeObjectURL(avatarUrl.value)
      avatarUrl.value = URL.createObjectURL(blob)
    }
  }

  /**
   * 确保用户信息已加载
   * 优先使用本地 store 的用户信息，如果没有则通过基座下发的函数获取
   */
  async function ensureUserInfo() {
    if (unref(getUserInfo)) return
    const subAppInfoStore = useSubAppInfoStoreWithOut()
    const requestUserInfo = subAppInfoStore.getRequestUserInfo
    if (requestUserInfo) {
      try {
        const user = await requestUserInfo()
        if (user) userStore.setUserInfo(user as User)
      } catch (e) {
        console.warn('[useUserInfo] 通过基座获取用户信息失败:', e)
      }
    }
  }

  return {
    // isAdmin,
    getUserInfo,
    getUserList,
    needUpdateUserInfo,
    needUpdateUserList,
    refreshToken,
    // freshToken,
    // getLoginSign,
    // setLoginSign,
    requestAppToken,
    createOptions,
    findUser,
    findUsers,
    getToken,
    checkToken,
    requestBaseToken,
    clear,
    login,
    logout,
    requestUserInfo,
    // requestUserList,
    setUserInfo,
    avatarUrl: readonly(avatarUrl),
    loadAvatar,
    ensureUserInfo,
  }
}
