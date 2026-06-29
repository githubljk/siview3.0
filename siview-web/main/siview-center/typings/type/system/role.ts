import type { SysUserDTO } from './app'

/** Role 角色信息 */
export interface Role {
  /** 角色ID */
  id?: number

  /** 角色名称 */
  roleName: string

  /** 角色权限字符串 */
  roleKey: string

  /** 数据范围(1全部 2本部门 3本部门及下级 4仅本人) */
  dataScope?: number

  /** Token 有效期(秒)，null=默认(1天)，0=永不过期 */
  tokenTtl?: number

  /** 状态 */
  status?: number

  /** 备注 */
  remark?: string

  /** 显示顺序 */
  sort?: number

  /** 创建时间 */
  createTime?: string

  /** 更新时间 */
  updateTime?: string

  /** 创建者 */
  createBy?: string

  /** 更新者 */
  updateBy?: string

  /** 创建用户 */
  createUser?: SysUserDTO

  /** 更新用户 */
  updateUser?: SysUserDTO
}

/** RoleAssignVO 角色 分配应用、菜单、api权限 分配请求体 */
export interface RoleAssignVO {
  /** 角色ID */
  roleId: number

  /** 菜单ID列表 */
  menuIds?: number[]

  /** 应用标识列表 */
  appKeys?: string[]

  /** 权限ID列表 */
  permissionIds?: number[]
}

/** RolePageQuery 角色分页查询参数 */
export interface RolePageQuery extends Partial<Role> {
  pageNum: number
  pageSize: number
}

// 保持兼容性的别名
export type RoleMenuRef = RoleAssignVO

/** 数据范围枚举 */
export enum DataScopeEnum {
  /** 全部数据 */
  ALL = 1,
  /** 本部门数据 */
  DEPT = 2,
  /** 本部门及以下数据 */
  DEPT_AND_CHILD = 3,
  /** 仅本人数据 */
  SELF = 4,
}

/** 数据范围选项 */
export const DATA_SCOPE_OPTIONS = [
  { label: '全部数据', value: DataScopeEnum.ALL },
  { label: '本部门数据', value: DataScopeEnum.DEPT },
  { label: '本部门及以下数据', value: DataScopeEnum.DEPT_AND_CHILD },
  { label: '仅本人数据', value: DataScopeEnum.SELF },
]