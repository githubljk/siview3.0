import type { User } from './user'
export interface Post {
  id?: number
  postCode: string
  postName: string
  status?: number
  sort?: number
  remark?: string
  createTime?: string
  updateTime?: string
  createBy?: string
  updateBy?: string
  createUser?: User
  updateUser?: User
}

// export interface SysUserDTO {
//   id?: number
//   deptId?: number
//   userName?: string
//   nickName?: string
//   userType?: string
//   email?: string
//   phoneNumber?: string
//   sex?: number
//   status?: number
//   remark?: string
//   sort?: number
//   createBy?: string
//   updateBy?: string
//   createTime?: string
//   updateTime?: string
// }

export interface PostPageQuery extends Partial<Post> {
  pageNum?: number
  pageSize?: number
}