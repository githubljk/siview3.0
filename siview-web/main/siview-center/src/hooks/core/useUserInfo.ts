import type { User } from '/#/type/system/user'
import { AppKeyEnum } from '@/enums'
import { useUserStoreWithOut } from '@/store'
import { throttle } from '@/utils/common'
import { reduce } from 'lodash-es'

export function useUserInfo(keyField: 'userId' | 'name' = 'userId') {
  const userStore = useUserStoreWithOut()

  const isAdmin = computed(() => userStore.isAdmin)

  const getUserInfo = computed(() => userStore.getUserInfo)

  const getUserList = computed(() => userStore.getUserList)

  const needUpdateUserInfo = computed(() => userStore.getToUpdateUserInfo)

  const needUpdateUserList = computed(() => userStore.getToUpdateUserList)

  // const freshToken = throttle(userStore.freshToken, 15000)

  function getToken(AppKey: AppKeyEnum) {
    return userStore.getTokens()[`${AppKey}`]
  }

  const setUserInfo = userStore.setUserInfo

  const setUserAvatar = userStore.setUserAvatar

  // const setLoginSign = userStore.setLoginSign

  const checkToken = userStore.checkTokens

  // const requestToken = userStore.requestToken;
  const requestBaseToken = userStore.requestBaseToken

  const requestUserInfo = userStore.requestUserInfo

  const requestUserList = userStore.requestAllUser

  const clear = () => userStore.clear()

  const login = (
    params: Parameters<typeof userStore.login>[0],
  ) => userStore.login(params)

  const branchLogin = (
    params: Parameters<typeof userStore.login>[0],
    pathParams: { appKey: string; branchKey: string },
  ) => userStore.branchLogin(params, pathParams)

  const logout = () => userStore.logout()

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
    if (typeof query === 'number') return unref(getUserList).find(({ userId }) => userId === query)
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
  return {
    isAdmin,
    getUserInfo,
    getUserList,
    needUpdateUserInfo,
    needUpdateUserList,
    refreshToken,
    // freshToken,
    // getLoginSign,
    // setLoginSign,
    createOptions,
    findUser,
    findUsers,
    getToken,
    checkToken,
    requestBaseToken,
    clear,
    login,
    branchLogin,
    logout,
    requestUserInfo,
    requestUserList,
    setUserInfo,
    setUserAvatar
  }
}
