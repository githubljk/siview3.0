import type { User } from '/#/type/user'
import { http } from '@/utils/http/axios'

const PREFIX = '/sium/center/ump/profile'

/** 获取个人信息 */
export function getProfile() {
  return http.request({
    url: `${PREFIX}/get`,
    method: 'get',
  })
}

/** 修改个人信息 */
export function updateProfile(data: Pick<User, 'nickName' | 'phoneNumber' | 'email' | 'sex'>) {
  return http.request({
    // url: `${PREFIX}/update`,
    url: `/user/profile/update`,
    method: 'put',
    data: data,
  })
}

// 用户密码重置
// export function updateUserPwd(oldPassword, newPassword) {
//   return http.request({
//     url: `/user/profile/updatePwd?oldPassword=${oldPassword}&newPassword=${newPassword}`,
//     method: 'put',
//   })
// }
