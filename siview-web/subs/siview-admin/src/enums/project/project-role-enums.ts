export enum RoleTypeEnum {
  PROJECT_LEADER = 1,
  PROJECT_MEMBER = 2,
  VISITOR = 3,
}

export const ROLE_TYPE_LABEL: Record<number, string> = {
  [RoleTypeEnum.PROJECT_LEADER]: '项目负责人',
  [RoleTypeEnum.PROJECT_MEMBER]: '项目成员',
  [RoleTypeEnum.VISITOR]: '访客',
}

export const ROLE_TYPE_OPTIONS = Object.entries(ROLE_TYPE_LABEL).map(([value, label]) => ({
  label,
  value: Number(value),
}))

export const ROLE_TYPE_TAG_TYPE: Record<number, 'success' | 'info' | 'warning'> = {
  [RoleTypeEnum.PROJECT_LEADER]: 'success',
  [RoleTypeEnum.PROJECT_MEMBER]: 'info',
  [RoleTypeEnum.VISITOR]: 'warning',
}
