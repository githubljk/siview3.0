
import { http } from '@/utils/http/axios'
import type { User } from '/#/type/system/user'


const PREFIX = '/siview/platform/user'
/**
 * 获取用户头像
 * @param userName 用户名
 * @returns 头像 Blob 数据，失败时返回 null（静默处理错误）
 */
export async function getUserAvatar(userName: string): Promise<Blob | null> {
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
    return blob instanceof Blob ? blob : null
  } catch {
    return null
  }
}


export function getAllUsers() {
  return http.request<User[]>({
    url: `${PREFIX}/listAll`,
    method: 'GET',
  })
}
