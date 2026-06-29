/**
 * 系统管理相关 API
 */
export * from './user'
export * from './dept'
export * from './dict-type'
export * from './dict-data'
// export * from './app-method'
export * from './app'
export * from './menu';
export * from './service';
// role exports (avoid duplicate exports)
export { listAllRoles as getRoleList, getRolePage, createRole as addRole, updateRole, deleteRole, getRoleDetail, assignRoleMenus, getRoleMenuIds, assignRoleApps, getRoleAppKeys, rolesBindApps, getAppsByRoleId } from './role';
// role-api exports (avoid duplicate exports with aliases)
export { getRolePermissionIds, assignRolePermissions, getRolePermissions as getRolePermissionList, assignPermissions } from './role-api';
export * from './permission';
export * from './post';
export * from './app-branch';
