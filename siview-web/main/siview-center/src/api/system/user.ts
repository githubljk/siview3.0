import type { User } from '/#/type/system/user'
import { http } from '@/utils/http/axios'
import { createPagingQueryUrl } from '@/utils/url'

const PREFIX = '/siview/platform/user'


/**
 * @description: 分页获取用户列表
 */
export function getUserPage(data: Partial<User>, pageInfo: PageHelperPageParams) {
  return http.request<PageHelperPageInfo<User>>({
    url: createPagingQueryUrl(`${PREFIX}/page`, pageInfo),
    method: 'POST',
    data,
  })
}

/**
 * @description: 获取全部用户列表
 */
export function listAllUser(data: Partial<User> = {}) {
  return http.request<User[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/**
 * @description: 根据用户名获取用户详请
 */
export function getUserDetail(userName: string) {
  return http.request<User>({
    url: `${PREFIX}/${userName}`,
    method: 'GET',
  })
}

export function getAllUsers() {
  return http.request<User[]>({
    url: `${PREFIX}/listAll`,
    method: 'GET',
  })
}

export function createUser(data: User) {
  return http.request<string>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

export function updateUser(data: User) {
  return http.request<boolean>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

export function deleteUser(userName: string) {
  return http.request<boolean>({
    url: `${PREFIX}/delete/${userName}`,
    method: 'POST',
  })
}

export function deleteUserBatch(userNames: string[]) {
  return http.request<boolean>({
    url: `${PREFIX}/deleteBatch`,
    method: 'POST',
    data: userNames,
  })
}

/**
 * 分配用户角色
 *
 * @param userName 用户名
 * @param roleIds 角色ID数组
 */
export function assignUserRoles(userName: string, roleIds: number[]) {
  return http.request<boolean>({
    url: `${PREFIX}/assignRoles/${userName}`,
    method: 'POST',
    data: roleIds,
  })
}

export function checkUserNameUnique(userName: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkUserNameUnique`,
    method: 'GET',
    params: { userName },
  })
}

export function checkPhoneUnique(phone: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkPhoneUnique`,
    method: 'GET',
    params: { phone },
  })
}

export function checkEmailUnique(email: string) {
  return http.request<boolean>({
    url: `${PREFIX}/checkEmailUnique`,
    method: 'GET',
    params: { email },
  })
}

export function uploadUserAvatar(avatarFile: File) {
  return http.uploadFile(
    { url: `${PREFIX}/avatar`, method: 'POST' },
    { file: avatarFile, name: 'avatarFile' }
  )
}

export async function getUserAvatar(userName: string): Promise<Blob | undefined> {
  try {
    const blob = await http.request<Blob>(
      {
        url: `${PREFIX}/avatar/${userName}`,
        method: 'GET',
        responseType: 'blob',
      },
      {
        showErrorMessage: false,
      }
    )
    return blob instanceof Blob ? blob : undefined
  } catch {
    return undefined
  }
}
