# SIVIEW后端API文档

**简介**:SIVIEW后端API文档

**HOST**:http://172.16.101.97:9006/siview/core

**联系人**:

**Version**:1.0.0

**接口路径**:/siview/core/v3/api-docs/all

[TOC]

# 项目角色管理

## 修改角色

**接口地址**:`/siview/core/project/role/update`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "status": 0,
  "remark": "",
  "sort": 0,
  "createTime": "",
  "updateTime": "",
  "createBy": "",
  "updateBy": "",
  "createUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "updateUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "id": 0,
  "name": "",
  "type": 0,
  "permissionSigns": [],
  "userNames": [],
  "nodeIds": []
}
```

**请求参数**:

| 参数名称                            | 参数说明     | 请求类型 | 是否必须 | 数据类型          | schema         |
| ----------------------------------- | ------------ | -------- | -------- | ----------------- | -------------- |
| projectRoleVO                       | 项目角色信息 | body     | true     | ProjectRoleVO     | ProjectRoleVO  |
| &emsp;&emsp;status                  | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;remark                  | 备注         |          | false    | string            |                |
| &emsp;&emsp;sort                    | 显示顺序     |          | false    | integer(int32)    |                |
| &emsp;&emsp;createTime              | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;updateTime              | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;createBy                | 创建者       |          | false    | string            |                |
| &emsp;&emsp;updateBy                | 更新者       |          | false    | string            |                |
| &emsp;&emsp;createUser              |              |          | false    | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;updateUser              |              |          | false    | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;id                      | 角色ID       |          | true     | integer(int64)    |                |
| &emsp;&emsp;name                    | 角色名称     |          | true     | string            |                |
| &emsp;&emsp;type                    | 角色类型     |          | false    | integer(int32)    |                |
| &emsp;&emsp;permissionSigns         | 权限标识列表 |          | false    | array             | string         |
| &emsp;&emsp;userNames               | 用户名列表   |          | false    | array             | string         |
| &emsp;&emsp;nodeIds                 | 节点ID列表   |          | false    | array             | integer(int64) |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 角色列表

**接口地址**:`/siview/core/project/role/list`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "status": 0,
  "remark": "",
  "sort": 0,
  "createTime": "",
  "updateTime": "",
  "createBy": "",
  "updateBy": "",
  "createUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "updateUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "id": 0,
  "name": "",
  "type": 0,
  "permissionSigns": [],
  "userNames": [],
  "nodeIds": []
}
```

**请求参数**:

| 参数名称                            | 参数说明     | 请求类型 | 是否必须 | 数据类型          | schema         |
| ----------------------------------- | ------------ | -------- | -------- | ----------------- | -------------- |
| projectRoleVO                       | 项目角色信息 | body     | true     | ProjectRoleVO     | ProjectRoleVO  |
| &emsp;&emsp;status                  | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;remark                  | 备注         |          | false    | string            |                |
| &emsp;&emsp;sort                    | 显示顺序     |          | false    | integer(int32)    |                |
| &emsp;&emsp;createTime              | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;updateTime              | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;createBy                | 创建者       |          | false    | string            |                |
| &emsp;&emsp;updateBy                | 更新者       |          | false    | string            |                |
| &emsp;&emsp;createUser              |              |          | false    | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;updateUser              |              |          | false    | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;id                      | 角色ID       |          | true     | integer(int64)    |                |
| &emsp;&emsp;name                    | 角色名称     |          | true     | string            |                |
| &emsp;&emsp;type                    | 角色类型     |          | false    | integer(int32)    |                |
| &emsp;&emsp;permissionSigns         | 权限标识列表 |          | false    | array             | string         |
| &emsp;&emsp;userNames               | 用户名列表   |          | false    | array             | string         |
| &emsp;&emsp;nodeIds                 | 节点ID列表   |          | false    | array             | integer(int64) |

**响应状态**:

| 状态码 | 说明 | schema             |
| ------ | ---- | ------------------ |
| 200    | OK   | RListProjectRoleVO |

**响应参数**:

| 参数名称                            | 参数说明     | 类型              | schema         |
| ----------------------------------- | ------------ | ----------------- | -------------- |
| code                                |              | string            |                |
| msg                                 |              | string            |                |
| data                                |              | array             | ProjectRoleVO  |
| &emsp;&emsp;status                  | 状态         | integer(int32)    |                |
| &emsp;&emsp;remark                  | 备注         | string            |                |
| &emsp;&emsp;sort                    | 显示顺序     | integer(int32)    |                |
| &emsp;&emsp;createTime              | 创建时间     | string(date-time) |                |
| &emsp;&emsp;updateTime              | 更新时间     | string(date-time) |                |
| &emsp;&emsp;createBy                | 创建者       | string            |                |
| &emsp;&emsp;updateBy                | 更新者       | string            |                |
| &emsp;&emsp;createUser              |              | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     | string(date-time) |                |
| &emsp;&emsp;updateUser              |              | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     | string(date-time) |                |
| &emsp;&emsp;id                      | 角色ID       | integer(int64)    |                |
| &emsp;&emsp;name                    | 角色名称     | string            |                |
| &emsp;&emsp;type                    | 角色类型     | integer(int32)    |                |
| &emsp;&emsp;permissionSigns         | 权限标识列表 | array             | string         |
| &emsp;&emsp;userNames               | 用户名列表   | array             | string         |
| &emsp;&emsp;nodeIds                 | 节点ID列表   | array             | integer(int64) |
| success                             |              | boolean           |                |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"status": 0,
			"remark": "",
			"sort": 0,
			"createTime": "",
			"updateTime": "",
			"createBy": "",
			"updateBy": "",
			"createUser": {
				"id": 0,
				"deptId": 0,
				"userName": "",
				"nickName": "",
				"userType": "",
				"email": "",
				"phoneNumber": "",
				"sex": 0,
				"status": 0,
				"remark": "",
				"sort": 0,
				"createBy": "",
				"updateBy": "",
				"createTime": "",
				"updateTime": ""
			},
			"updateUser": {
				"id": 0,
				"deptId": 0,
				"userName": "",
				"nickName": "",
				"userType": "",
				"email": "",
				"phoneNumber": "",
				"sex": 0,
				"status": 0,
				"remark": "",
				"sort": 0,
				"createBy": "",
				"updateBy": "",
				"createTime": "",
				"updateTime": ""
			},
			"id": 0,
			"name": "",
			"type": 0,
			"permissionSigns": [],
			"userNames": [],
			"nodeIds": []
		}
	],
	"success": true
}
```

## 新增角色

**接口地址**:`/siview/core/project/role/insert`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "status": 0,
  "remark": "",
  "sort": 0,
  "createTime": "",
  "updateTime": "",
  "createBy": "",
  "updateBy": "",
  "createUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "updateUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "id": 0,
  "name": "",
  "type": 0,
  "permissionSigns": [],
  "userNames": [],
  "nodeIds": []
}
```

**请求参数**:

| 参数名称                            | 参数说明     | 请求类型 | 是否必须 | 数据类型          | schema         |
| ----------------------------------- | ------------ | -------- | -------- | ----------------- | -------------- |
| projectRoleVO                       | 项目角色信息 | body     | true     | ProjectRoleVO     | ProjectRoleVO  |
| &emsp;&emsp;status                  | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;remark                  | 备注         |          | false    | string            |                |
| &emsp;&emsp;sort                    | 显示顺序     |          | false    | integer(int32)    |                |
| &emsp;&emsp;createTime              | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;updateTime              | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;createBy                | 创建者       |          | false    | string            |                |
| &emsp;&emsp;updateBy                | 更新者       |          | false    | string            |                |
| &emsp;&emsp;createUser              |              |          | false    | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;updateUser              |              |          | false    | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       |          | false    | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         |          | false    | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       |          | false    | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     |          | false    | string(date-time) |                |
| &emsp;&emsp;id                      | 角色ID       |          | true     | integer(int64)    |                |
| &emsp;&emsp;name                    | 角色名称     |          | true     | string            |                |
| &emsp;&emsp;type                    | 角色类型     |          | false    | integer(int32)    |                |
| &emsp;&emsp;permissionSigns         | 权限标识列表 |          | false    | array             | string         |
| &emsp;&emsp;userNames               | 用户名列表   |          | false    | array             | string         |
| &emsp;&emsp;nodeIds                 | 节点ID列表   |          | false    | array             | integer(int64) |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RLong  |

**响应参数**:

| 参数名称 | 参数说明 | 类型           | schema         |
| -------- | -------- | -------------- | -------------- |
| code     |          | string         |                |
| msg      |          | string         |                |
| data     |          | integer(int64) | integer(int64) |
| success  |          | boolean        |                |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": 0,
	"success": true
}
```

## 批量删除角色

**接口地址**:`/siview/core/project/role/delete`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
;[]
```

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| -------- | -------- | -------- | -------- | -------- | ------ |
| integers | integer  | body     | true     | array    |        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 删除角色

**接口地址**:`/siview/core/project/role/delete/{id}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| id       | 角色ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 角色绑定用户(全量覆盖,空列表清空)

**接口地址**:`/siview/core/project/role/bindUsers`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "roleId": 0,
  "userNames": []
}
```

**请求参数**:

| 参数名称              | 参数说明                          | 请求类型 | 是否必须 | 数据类型              | schema                |
| --------------------- | --------------------------------- | -------- | -------- | --------------------- | --------------------- |
| projectRoleUserBindVO | 角色用户绑定请求                  | body     | true     | ProjectRoleUserBindVO | ProjectRoleUserBindVO |
| &emsp;&emsp;roleId    | 角色ID                            |          | true     | integer(int64)        |                       |
| &emsp;&emsp;userNames | 用户名列表(全量覆盖,空列表即清空) |          | false    | array                 | string                |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 角色绑定权限(全量覆盖,空列表清空)

**接口地址**:`/siview/core/project/role/bindPermissions`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "roleId": 0,
  "permissionSigns": []
}
```

**请求参数**:

| 参数名称                    | 参数说明                            | 请求类型 | 是否必须 | 数据类型                    | schema                      |
| --------------------------- | ----------------------------------- | -------- | -------- | --------------------------- | --------------------------- |
| projectRolePermissionBindVO | 角色权限绑定请求                    | body     | true     | ProjectRolePermissionBindVO | ProjectRolePermissionBindVO |
| &emsp;&emsp;roleId          | 角色ID                              |          | true     | integer(int64)              |                             |
| &emsp;&emsp;permissionSigns | 权限标识列表(全量覆盖,空列表即清空) |          | false    | array                       | string                      |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 角色绑定节点(全量覆盖,空列表清空)

**接口地址**:`/siview/core/project/role/bindNodes`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "roleId": 0,
  "nodeIds": []
}
```

**请求参数**:

| 参数名称              | 参数说明         | 请求类型 | 是否必须 | 数据类型              | schema                |
| --------------------- | ---------------- | -------- | -------- | --------------------- | --------------------- |
| projectRoleNodeBindVO | 角色绑定节点请求 | body     | true     | ProjectRoleNodeBindVO | ProjectRoleNodeBindVO |
| &emsp;&emsp;roleId    | 角色ID           |          | true     | integer(int64)        |                       |
| &emsp;&emsp;nodeIds   | 节点ID列表       |          | false    | array                 | integer(int64)        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 角色详情

**接口地址**:`/siview/core/project/role/detail/{id}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| id       | 角色ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema         |
| ------ | ---- | -------------- |
| 200    | OK   | RProjectRoleVO |

**响应参数**:

| 参数名称                            | 参数说明     | 类型              | schema         |
| ----------------------------------- | ------------ | ----------------- | -------------- |
| code                                |              | string            |                |
| msg                                 |              | string            |                |
| data                                |              | ProjectRoleVO     | ProjectRoleVO  |
| &emsp;&emsp;status                  | 状态         | integer(int32)    |                |
| &emsp;&emsp;remark                  | 备注         | string            |                |
| &emsp;&emsp;sort                    | 显示顺序     | integer(int32)    |                |
| &emsp;&emsp;createTime              | 创建时间     | string(date-time) |                |
| &emsp;&emsp;updateTime              | 更新时间     | string(date-time) |                |
| &emsp;&emsp;createBy                | 创建者       | string            |                |
| &emsp;&emsp;updateBy                | 更新者       | string            |                |
| &emsp;&emsp;createUser              |              | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     | string(date-time) |                |
| &emsp;&emsp;updateUser              |              | SysUserDTO        | SysUserDTO     |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID       | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID       | integer(int64)    |                |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名       | string            |                |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称         | string            |                |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型     | string            |                |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱         | string            |                |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号       | string            |                |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;status      | 状态         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注         | string            |                |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序         | integer(int32)    |                |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者       | string            |                |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者       | string            |                |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间     | string(date-time) |                |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间     | string(date-time) |                |
| &emsp;&emsp;id                      | 角色ID       | integer(int64)    |                |
| &emsp;&emsp;name                    | 角色名称     | string            |                |
| &emsp;&emsp;type                    | 角色类型     | integer(int32)    |                |
| &emsp;&emsp;permissionSigns         | 权限标识列表 | array             | string         |
| &emsp;&emsp;userNames               | 用户名列表   | array             | string         |
| &emsp;&emsp;nodeIds                 | 节点ID列表   | array             | integer(int64) |
| success                             |              | boolean           |                |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"status": 0,
		"remark": "",
		"sort": 0,
		"createTime": "",
		"updateTime": "",
		"createBy": "",
		"updateBy": "",
		"createUser": {
			"id": 0,
			"deptId": 0,
			"userName": "",
			"nickName": "",
			"userType": "",
			"email": "",
			"phoneNumber": "",
			"sex": 0,
			"status": 0,
			"remark": "",
			"sort": 0,
			"createBy": "",
			"updateBy": "",
			"createTime": "",
			"updateTime": ""
		},
		"updateUser": {
			"id": 0,
			"deptId": 0,
			"userName": "",
			"nickName": "",
			"userType": "",
			"email": "",
			"phoneNumber": "",
			"sex": 0,
			"status": 0,
			"remark": "",
			"sort": 0,
			"createBy": "",
			"updateBy": "",
			"createTime": "",
			"updateTime": ""
		},
		"id": 0,
		"name": "",
		"type": 0,
		"permissionSigns": [],
		"userNames": [],
		"nodeIds": []
	},
	"success": true
}
```

# 项目节点管理

## 修改节点

**接口地址**:`/siview/core/project/node/update`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "status": 0,
  "remark": "",
  "sort": 0,
  "createTime": "",
  "updateTime": "",
  "createBy": "",
  "updateBy": "",
  "createUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "updateUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "id": 0,
  "name": "",
  "sign": "",
  "parentId": 0,
  "type": 0,
  "children": [
    {
      "status": 0,
      "remark": "",
      "sort": 0,
      "createTime": "",
      "updateTime": "",
      "createBy": "",
      "updateBy": "",
      "createUser": "",
      "updateUser": "",
      "id": 0,
      "name": "",
      "sign": "",
      "parentId": 0,
      "type": 0,
      "children": []
    }
  ]
}
```

**请求参数**:

| 参数名称                            | 参数说明                | 请求类型 | 是否必须 | 数据类型          | schema        |
| ----------------------------------- | ----------------------- | -------- | -------- | ----------------- | ------------- |
| projectNodeVO                       | 项目节点信息            | body     | true     | ProjectNodeVO     | ProjectNodeVO |
| &emsp;&emsp;status                  | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注                    |          | false    | string            |               |
| &emsp;&emsp;sort                    | 显示顺序                |          | false    | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;updateBy                | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;createUser              |                         |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;updateUser              |                         |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;id                      | 节点ID                  |          | true     | integer(int64)    |               |
| &emsp;&emsp;name                    | 节点名称                |          | true     | string            |               |
| &emsp;&emsp;sign                    | 节点唯一标识(不可修改)  |          | true     | string            |               |
| &emsp;&emsp;parentId                | 父级节点ID(0表示根节点) |          | false    | integer(int64)    |               |
| &emsp;&emsp;type                    | 节点类型                |          | false    | integer(int32)    |               |
| &emsp;&emsp;children                | 子节点列表              |          | false    | array             | ProjectNodeVO |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 解绑节点文件

**接口地址**:`/siview/core/project/node/unbindFiles`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

暂无

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 节点列表(树形)

**接口地址**:`/siview/core/project/node/list`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "status": 0,
  "remark": "",
  "sort": 0,
  "createTime": "",
  "updateTime": "",
  "createBy": "",
  "updateBy": "",
  "createUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "updateUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "id": 0,
  "name": "",
  "sign": "",
  "parentId": 0,
  "type": 0,
  "children": [
    {
      "status": 0,
      "remark": "",
      "sort": 0,
      "createTime": "",
      "updateTime": "",
      "createBy": "",
      "updateBy": "",
      "createUser": "",
      "updateUser": "",
      "id": 0,
      "name": "",
      "sign": "",
      "parentId": 0,
      "type": 0,
      "children": []
    }
  ]
}
```

**请求参数**:

| 参数名称                            | 参数说明                | 请求类型 | 是否必须 | 数据类型          | schema        |
| ----------------------------------- | ----------------------- | -------- | -------- | ----------------- | ------------- |
| projectNodeVO                       | 项目节点信息            | body     | true     | ProjectNodeVO     | ProjectNodeVO |
| &emsp;&emsp;status                  | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注                    |          | false    | string            |               |
| &emsp;&emsp;sort                    | 显示顺序                |          | false    | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;updateBy                | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;createUser              |                         |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;updateUser              |                         |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;id                      | 节点ID                  |          | true     | integer(int64)    |               |
| &emsp;&emsp;name                    | 节点名称                |          | true     | string            |               |
| &emsp;&emsp;sign                    | 节点唯一标识(不可修改)  |          | true     | string            |               |
| &emsp;&emsp;parentId                | 父级节点ID(0表示根节点) |          | false    | integer(int64)    |               |
| &emsp;&emsp;type                    | 节点类型                |          | false    | integer(int32)    |               |
| &emsp;&emsp;children                | 子节点列表              |          | false    | array             | ProjectNodeVO |

**响应状态**:

| 状态码 | 说明 | schema             |
| ------ | ---- | ------------------ |
| 200    | OK   | RListProjectNodeVO |

**响应参数**:

| 参数名称                            | 参数说明                | 类型              | schema        |
| ----------------------------------- | ----------------------- | ----------------- | ------------- |
| code                                |                         | string            |               |
| msg                                 |                         | string            |               |
| data                                |                         | array             | ProjectNodeVO |
| &emsp;&emsp;status                  | 状态                    | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注                    | string            |               |
| &emsp;&emsp;sort                    | 显示顺序                | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间                | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间                | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者                  | string            |               |
| &emsp;&emsp;updateBy                | 更新者                  | string            |               |
| &emsp;&emsp;createUser              |                         | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                | string(date-time) |               |
| &emsp;&emsp;updateUser              |                         | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                | string(date-time) |               |
| &emsp;&emsp;id                      | 节点ID                  | integer(int64)    |               |
| &emsp;&emsp;name                    | 节点名称                | string            |               |
| &emsp;&emsp;sign                    | 节点唯一标识(不可修改)  | string            |               |
| &emsp;&emsp;parentId                | 父级节点ID(0表示根节点) | integer(int64)    |               |
| &emsp;&emsp;type                    | 节点类型                | integer(int32)    |               |
| &emsp;&emsp;children                | 子节点列表              | array             | ProjectNodeVO |
| success                             |                         | boolean           |               |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"status": 0,
			"remark": "",
			"sort": 0,
			"createTime": "",
			"updateTime": "",
			"createBy": "",
			"updateBy": "",
			"createUser": "",
			"updateUser": "",
			"id": 0,
			"name": "",
			"sign": "",
			"parentId": 0,
			"type": 0,
			"children": []
		}
	],
	"success": true
}
```

## 新增节点

**接口地址**:`/siview/core/project/node/insert`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "status": 0,
  "remark": "",
  "sort": 0,
  "createTime": "",
  "updateTime": "",
  "createBy": "",
  "updateBy": "",
  "createUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "updateUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "id": 0,
  "name": "",
  "sign": "",
  "parentId": 0,
  "type": 0,
  "children": [
    {
      "status": 0,
      "remark": "",
      "sort": 0,
      "createTime": "",
      "updateTime": "",
      "createBy": "",
      "updateBy": "",
      "createUser": "",
      "updateUser": "",
      "id": 0,
      "name": "",
      "sign": "",
      "parentId": 0,
      "type": 0,
      "children": []
    }
  ]
}
```

**请求参数**:

| 参数名称                            | 参数说明                | 请求类型 | 是否必须 | 数据类型          | schema        |
| ----------------------------------- | ----------------------- | -------- | -------- | ----------------- | ------------- |
| projectNodeVO                       | 项目节点信息            | body     | true     | ProjectNodeVO     | ProjectNodeVO |
| &emsp;&emsp;status                  | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注                    |          | false    | string            |               |
| &emsp;&emsp;sort                    | 显示顺序                |          | false    | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;updateBy                | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;createUser              |                         |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;updateUser              |                         |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                |          | false    | string(date-time) |               |
| &emsp;&emsp;id                      | 节点ID                  |          | true     | integer(int64)    |               |
| &emsp;&emsp;name                    | 节点名称                |          | true     | string            |               |
| &emsp;&emsp;sign                    | 节点唯一标识(不可修改)  |          | true     | string            |               |
| &emsp;&emsp;parentId                | 父级节点ID(0表示根节点) |          | false    | integer(int64)    |               |
| &emsp;&emsp;type                    | 节点类型                |          | false    | integer(int32)    |               |
| &emsp;&emsp;children                | 子节点列表              |          | false    | array             | ProjectNodeVO |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RLong  |

**响应参数**:

| 参数名称 | 参数说明 | 类型           | schema         |
| -------- | -------- | -------------- | -------------- |
| code     |          | string         |                |
| msg      |          | string         |                |
| data     |          | integer(int64) | integer(int64) |
| success  |          | boolean        |                |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": 0,
	"success": true
}
```

## 批量删除节点

**接口地址**:`/siview/core/project/node/delete`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
;[]
```

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| -------- | -------- | -------- | -------- | -------- | ------ |
| integers | integer  | body     | true     | array    |        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 删除节点

**接口地址**:`/siview/core/project/node/delete/{id}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| id       | 节点ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 绑定文件到节点

**接口地址**:`/siview/core/project/node/bindFiles`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

暂无

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 节点详情

**接口地址**:`/siview/core/project/node/detail/{id}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| id       | 节点ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema         |
| ------ | ---- | -------------- |
| 200    | OK   | RProjectNodeVO |

**响应参数**:

| 参数名称                            | 参数说明                | 类型              | schema        |
| ----------------------------------- | ----------------------- | ----------------- | ------------- |
| code                                |                         | string            |               |
| msg                                 |                         | string            |               |
| data                                |                         | ProjectNodeVO     | ProjectNodeVO |
| &emsp;&emsp;status                  | 状态                    | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注                    | string            |               |
| &emsp;&emsp;sort                    | 显示顺序                | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间                | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间                | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者                  | string            |               |
| &emsp;&emsp;updateBy                | 更新者                  | string            |               |
| &emsp;&emsp;createUser              |                         | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                | string(date-time) |               |
| &emsp;&emsp;updateUser              |                         | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                  | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                  | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                  | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                | string(date-time) |               |
| &emsp;&emsp;id                      | 节点ID                  | integer(int64)    |               |
| &emsp;&emsp;name                    | 节点名称                | string            |               |
| &emsp;&emsp;sign                    | 节点唯一标识(不可修改)  | string            |               |
| &emsp;&emsp;parentId                | 父级节点ID(0表示根节点) | integer(int64)    |               |
| &emsp;&emsp;type                    | 节点类型                | integer(int32)    |               |
| &emsp;&emsp;children                | 子节点列表              | array             | ProjectNodeVO |
| success                             |                         | boolean           |               |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"status": 0,
		"remark": "",
		"sort": 0,
		"createTime": "",
		"updateTime": "",
		"createBy": "",
		"updateBy": "",
		"createUser": "",
		"updateUser": "",
		"id": 0,
		"name": "",
		"sign": "",
		"parentId": 0,
		"type": 0,
		"children": []
	},
	"success": true
}
```

## 校验节点标识唯一性

**接口地址**:`/siview/core/project/node/checkSignUnique`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| -------- | -------- | -------- | -------- | -------- | ------ |
| sign     | 节点标识 | query    | true     | string   |        |

**响应状态**:

| 状态码 | 说明 | schema   |
| ------ | ---- | -------- |
| 200    | OK   | RBoolean |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | boolean |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": true,
	"success": true
}
```

# 项目文件管理

## 上传文件

**接口地址**:`/siview/core/project/file/upload`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| -------- | -------- | -------- | -------- | -------- | ------ |
| file     |          | query    | true     | file     |        |
| sha512   |          | query    | false    | string   |        |

**响应状态**:

| 状态码 | 说明 | schema         |
| ------ | ---- | -------------- |
| 200    | OK   | RProjectFileVO |

**响应参数**:

| 参数名称                            | 参数说明          | 类型              | schema        |
| ----------------------------------- | ----------------- | ----------------- | ------------- |
| code                                |                   | string            |               |
| msg                                 |                   | string            |               |
| data                                |                   | ProjectFileVO     | ProjectFileVO |
| &emsp;&emsp;status                  | 状态              | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注              | string            |               |
| &emsp;&emsp;sort                    | 显示顺序          | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间          | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间          | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者            | string            |               |
| &emsp;&emsp;updateBy                | 更新者            | string            |               |
| &emsp;&emsp;createUser              |                   | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID            | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名            | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称              | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型          | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱              | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注              | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者            | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          | string(date-time) |               |
| &emsp;&emsp;updateUser              |                   | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID            | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名            | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称              | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型          | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱              | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注              | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者            | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          | string(date-time) |               |
| &emsp;&emsp;id                      | 文件ID            | integer(int64)    |               |
| &emsp;&emsp;fileName                | 文件显示名        | string            |               |
| &emsp;&emsp;saveName                | 文件存储名        | string            |               |
| &emsp;&emsp;savePath                | MinIO 对象键      | string            |               |
| &emsp;&emsp;suffix                  | 文件后缀          | string            |               |
| &emsp;&emsp;fileSize                | 文件大小(字节)    | integer(int64)    |               |
| &emsp;&emsp;mimeType                | MIME类型          | string            |               |
| &emsp;&emsp;sha512                  | 文件SHA512        | string            |               |
| &emsp;&emsp;type                    | 文件类型          | integer(int32)    |               |
| &emsp;&emsp;fileNameLike            | 查询-文件名(模糊) | string            |               |
| &emsp;&emsp;startTime               | 查询-上传起始时间 | string(date-time) |               |
| &emsp;&emsp;endTime                 | 查询-上传截止时间 | string(date-time) |               |
| success                             |                   | boolean           |               |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"status": 0,
		"remark": "",
		"sort": 0,
		"createTime": "",
		"updateTime": "",
		"createBy": "",
		"updateBy": "",
		"createUser": {
			"id": 0,
			"deptId": 0,
			"userName": "",
			"nickName": "",
			"userType": "",
			"email": "",
			"phoneNumber": "",
			"sex": 0,
			"status": 0,
			"remark": "",
			"sort": 0,
			"createBy": "",
			"updateBy": "",
			"createTime": "",
			"updateTime": ""
		},
		"updateUser": {
			"id": 0,
			"deptId": 0,
			"userName": "",
			"nickName": "",
			"userType": "",
			"email": "",
			"phoneNumber": "",
			"sex": 0,
			"status": 0,
			"remark": "",
			"sort": 0,
			"createBy": "",
			"updateBy": "",
			"createTime": "",
			"updateTime": ""
		},
		"id": 0,
		"fileName": "",
		"saveName": "",
		"savePath": "",
		"suffix": "",
		"fileSize": 0,
		"mimeType": "",
		"sha512": "",
		"type": 0,
		"fileNameLike": "",
		"startTime": "",
		"endTime": ""
	},
	"success": true
}
```

## 解绑节点文件

**接口地址**:`/siview/core/project/file/unbind/{nodeId}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
;[]
```

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| nodeId   | 节点ID   | path     | true     | integer(int64) |        |
| integers | integer  | body     | true     | array          |        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 重命名文件

**接口地址**:`/siview/core/project/file/rename`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

暂无

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 文件分页查询

**接口地址**:`/siview/core/project/file/page`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "status": 0,
  "remark": "",
  "sort": 0,
  "createTime": "",
  "updateTime": "",
  "createBy": "",
  "updateBy": "",
  "createUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "updateUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "id": 0,
  "fileName": "",
  "saveName": "",
  "savePath": "",
  "suffix": "",
  "fileSize": 0,
  "mimeType": "",
  "sha512": "",
  "type": 0,
  "fileNameLike": "",
  "startTime": "",
  "endTime": ""
}
```

**请求参数**:

| 参数名称                            | 参数说明          | 请求类型 | 是否必须 | 数据类型          | schema        |
| ----------------------------------- | ----------------- | -------- | -------- | ----------------- | ------------- |
| projectFileVO                       | 项目文件          | body     | true     | ProjectFileVO     | ProjectFileVO |
| &emsp;&emsp;status                  | 状态              |          | false    | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注              |          | false    | string            |               |
| &emsp;&emsp;sort                    | 显示顺序          |          | false    | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者            |          | false    | string            |               |
| &emsp;&emsp;updateBy                | 更新者            |          | false    | string            |               |
| &emsp;&emsp;createUser              |                   |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型          |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;updateUser              |                   |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型          |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;id                      | 文件ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;fileName                | 文件显示名        |          | true     | string            |               |
| &emsp;&emsp;saveName                | 文件存储名        |          | false    | string            |               |
| &emsp;&emsp;savePath                | MinIO 对象键      |          | false    | string            |               |
| &emsp;&emsp;suffix                  | 文件后缀          |          | false    | string            |               |
| &emsp;&emsp;fileSize                | 文件大小(字节)    |          | false    | integer(int64)    |               |
| &emsp;&emsp;mimeType                | MIME类型          |          | false    | string            |               |
| &emsp;&emsp;sha512                  | 文件SHA512        |          | false    | string            |               |
| &emsp;&emsp;type                    | 文件类型          |          | false    | integer(int32)    |               |
| &emsp;&emsp;fileNameLike            | 查询-文件名(模糊) |          | false    | string            |               |
| &emsp;&emsp;startTime               | 查询-上传起始时间 |          | false    | string(date-time) |               |
| &emsp;&emsp;endTime                 | 查询-上传截止时间 |          | false    | string(date-time) |               |

**响应状态**:

| 状态码 | 说明 | schema                 |
| ------ | ---- | ---------------------- |
| 200    | OK   | RPageInfoProjectFileVO |

**响应参数**:

| 参数名称                                        | 参数说明          | 类型                  | schema                |
| ----------------------------------------------- | ----------------- | --------------------- | --------------------- |
| code                                            |                   | string                |                       |
| msg                                             |                   | string                |                       |
| data                                            |                   | PageInfoProjectFileVO | PageInfoProjectFileVO |
| &emsp;&emsp;total                               |                   | integer(int64)        |                       |
| &emsp;&emsp;list                                |                   | array                 | ProjectFileVO         |
| &emsp;&emsp;&emsp;&emsp;status                  | 状态              | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;remark                  | 备注              | string                |                       |
| &emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序          | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;createTime              | 创建时间          | string(date-time)     |                       |
| &emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间          | string(date-time)     |                       |
| &emsp;&emsp;&emsp;&emsp;createBy                | 创建者            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;updateBy                | 更新者            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;createUser              |                   | SysUserDTO            | SysUserDTO            |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID            | integer(int64)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            | integer(int64)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称              | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型          | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱              | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别              | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态              | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注              | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序              | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          | string(date-time)     |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          | string(date-time)     |                       |
| &emsp;&emsp;&emsp;&emsp;updateUser              |                   | SysUserDTO            | SysUserDTO            |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID            | integer(int64)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            | integer(int64)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称              | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型          | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱              | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别              | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态              | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注              | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序              | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            | string                |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          | string(date-time)     |                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          | string(date-time)     |                       |
| &emsp;&emsp;&emsp;&emsp;id                      | 文件ID            | integer(int64)        |                       |
| &emsp;&emsp;&emsp;&emsp;fileName                | 文件显示名        | string                |                       |
| &emsp;&emsp;&emsp;&emsp;saveName                | 文件存储名        | string                |                       |
| &emsp;&emsp;&emsp;&emsp;savePath                | MinIO 对象键      | string                |                       |
| &emsp;&emsp;&emsp;&emsp;suffix                  | 文件后缀          | string                |                       |
| &emsp;&emsp;&emsp;&emsp;fileSize                | 文件大小(字节)    | integer(int64)        |                       |
| &emsp;&emsp;&emsp;&emsp;mimeType                | MIME类型          | string                |                       |
| &emsp;&emsp;&emsp;&emsp;sha512                  | 文件SHA512        | string                |                       |
| &emsp;&emsp;&emsp;&emsp;type                    | 文件类型          | integer(int32)        |                       |
| &emsp;&emsp;&emsp;&emsp;fileNameLike            | 查询-文件名(模糊) | string                |                       |
| &emsp;&emsp;&emsp;&emsp;startTime               | 查询-上传起始时间 | string(date-time)     |                       |
| &emsp;&emsp;&emsp;&emsp;endTime                 | 查询-上传截止时间 | string(date-time)     |                       |
| &emsp;&emsp;pageNum                             |                   | integer(int32)        |                       |
| &emsp;&emsp;pageSize                            |                   | integer(int32)        |                       |
| &emsp;&emsp;size                                |                   | integer(int32)        |                       |
| &emsp;&emsp;startRow                            |                   | integer(int64)        |                       |
| &emsp;&emsp;endRow                              |                   | integer(int64)        |                       |
| &emsp;&emsp;pages                               |                   | integer(int32)        |                       |
| &emsp;&emsp;prePage                             |                   | integer(int32)        |                       |
| &emsp;&emsp;nextPage                            |                   | integer(int32)        |                       |
| &emsp;&emsp;isFirstPage                         |                   | boolean               |                       |
| &emsp;&emsp;isLastPage                          |                   | boolean               |                       |
| &emsp;&emsp;hasPreviousPage                     |                   | boolean               |                       |
| &emsp;&emsp;hasNextPage                         |                   | boolean               |                       |
| &emsp;&emsp;navigatePages                       |                   | integer(int32)        |                       |
| &emsp;&emsp;navigatepageNums                    |                   | array                 | integer(int32)        |
| &emsp;&emsp;navigateFirstPage                   |                   | integer(int32)        |                       |
| &emsp;&emsp;navigateLastPage                    |                   | integer(int32)        |                       |
| success                                         |                   | boolean               |                       |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"total": 0,
		"list": [
			{
				"status": 0,
				"remark": "",
				"sort": 0,
				"createTime": "",
				"updateTime": "",
				"createBy": "",
				"updateBy": "",
				"createUser": {
					"id": 0,
					"deptId": 0,
					"userName": "",
					"nickName": "",
					"userType": "",
					"email": "",
					"phoneNumber": "",
					"sex": 0,
					"status": 0,
					"remark": "",
					"sort": 0,
					"createBy": "",
					"updateBy": "",
					"createTime": "",
					"updateTime": ""
				},
				"updateUser": {
					"id": 0,
					"deptId": 0,
					"userName": "",
					"nickName": "",
					"userType": "",
					"email": "",
					"phoneNumber": "",
					"sex": 0,
					"status": 0,
					"remark": "",
					"sort": 0,
					"createBy": "",
					"updateBy": "",
					"createTime": "",
					"updateTime": ""
				},
				"id": 0,
				"fileName": "",
				"saveName": "",
				"savePath": "",
				"suffix": "",
				"fileSize": 0,
				"mimeType": "",
				"sha512": "",
				"type": 0,
				"fileNameLike": "",
				"startTime": "",
				"endTime": ""
			}
		],
		"pageNum": 0,
		"pageSize": 0,
		"size": 0,
		"startRow": 0,
		"endRow": 0,
		"pages": 0,
		"prePage": 0,
		"nextPage": 0,
		"isFirstPage": true,
		"isLastPage": true,
		"hasPreviousPage": true,
		"hasNextPage": true,
		"navigatePages": 0,
		"navigatepageNums": [],
		"navigateFirstPage": 0,
		"navigateLastPage": 0
	},
	"success": true
}
```

## 文件列表

**接口地址**:`/siview/core/project/file/list`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "status": 0,
  "remark": "",
  "sort": 0,
  "createTime": "",
  "updateTime": "",
  "createBy": "",
  "updateBy": "",
  "createUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "updateUser": {
    "id": 0,
    "deptId": 0,
    "userName": "",
    "nickName": "",
    "userType": "",
    "email": "",
    "phoneNumber": "",
    "sex": 0,
    "status": 0,
    "remark": "",
    "sort": 0,
    "createBy": "",
    "updateBy": "",
    "createTime": "",
    "updateTime": ""
  },
  "id": 0,
  "fileName": "",
  "saveName": "",
  "savePath": "",
  "suffix": "",
  "fileSize": 0,
  "mimeType": "",
  "sha512": "",
  "type": 0,
  "fileNameLike": "",
  "startTime": "",
  "endTime": ""
}
```

**请求参数**:

| 参数名称                            | 参数说明          | 请求类型 | 是否必须 | 数据类型          | schema        |
| ----------------------------------- | ----------------- | -------- | -------- | ----------------- | ------------- |
| projectFileVO                       | 项目文件          | body     | true     | ProjectFileVO     | ProjectFileVO |
| &emsp;&emsp;status                  | 状态              |          | false    | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注              |          | false    | string            |               |
| &emsp;&emsp;sort                    | 显示顺序          |          | false    | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者            |          | false    | string            |               |
| &emsp;&emsp;updateBy                | 更新者            |          | false    | string            |               |
| &emsp;&emsp;createUser              |                   |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型          |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;updateUser              |                   |          | false    | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型          |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注              |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序              |          | false    | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            |          | false    | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          |          | false    | string(date-time) |               |
| &emsp;&emsp;id                      | 文件ID            |          | false    | integer(int64)    |               |
| &emsp;&emsp;fileName                | 文件显示名        |          | true     | string            |               |
| &emsp;&emsp;saveName                | 文件存储名        |          | false    | string            |               |
| &emsp;&emsp;savePath                | MinIO 对象键      |          | false    | string            |               |
| &emsp;&emsp;suffix                  | 文件后缀          |          | false    | string            |               |
| &emsp;&emsp;fileSize                | 文件大小(字节)    |          | false    | integer(int64)    |               |
| &emsp;&emsp;mimeType                | MIME类型          |          | false    | string            |               |
| &emsp;&emsp;sha512                  | 文件SHA512        |          | false    | string            |               |
| &emsp;&emsp;type                    | 文件类型          |          | false    | integer(int32)    |               |
| &emsp;&emsp;fileNameLike            | 查询-文件名(模糊) |          | false    | string            |               |
| &emsp;&emsp;startTime               | 查询-上传起始时间 |          | false    | string(date-time) |               |
| &emsp;&emsp;endTime                 | 查询-上传截止时间 |          | false    | string(date-time) |               |

**响应状态**:

| 状态码 | 说明 | schema             |
| ------ | ---- | ------------------ |
| 200    | OK   | RListProjectFileVO |

**响应参数**:

| 参数名称                            | 参数说明          | 类型              | schema        |
| ----------------------------------- | ----------------- | ----------------- | ------------- |
| code                                |                   | string            |               |
| msg                                 |                   | string            |               |
| data                                |                   | array             | ProjectFileVO |
| &emsp;&emsp;status                  | 状态              | integer(int32)    |               |
| &emsp;&emsp;remark                  | 备注              | string            |               |
| &emsp;&emsp;sort                    | 显示顺序          | integer(int32)    |               |
| &emsp;&emsp;createTime              | 创建时间          | string(date-time) |               |
| &emsp;&emsp;updateTime              | 更新时间          | string(date-time) |               |
| &emsp;&emsp;createBy                | 创建者            | string            |               |
| &emsp;&emsp;updateBy                | 更新者            | string            |               |
| &emsp;&emsp;createUser              |                   | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID            | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名            | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称              | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型          | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱              | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注              | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者            | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          | string(date-time) |               |
| &emsp;&emsp;updateUser              |                   | SysUserDTO        | SysUserDTO    |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID            | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID            | integer(int64)    |               |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名            | string            |               |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称              | string            |               |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型          | string            |               |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱              | string            |               |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号            | string            |               |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;status      | 状态              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注              | string            |               |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序              | integer(int32)    |               |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者            | string            |               |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者            | string            |               |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间          | string(date-time) |               |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间          | string(date-time) |               |
| &emsp;&emsp;id                      | 文件ID            | integer(int64)    |               |
| &emsp;&emsp;fileName                | 文件显示名        | string            |               |
| &emsp;&emsp;saveName                | 文件存储名        | string            |               |
| &emsp;&emsp;savePath                | MinIO 对象键      | string            |               |
| &emsp;&emsp;suffix                  | 文件后缀          | string            |               |
| &emsp;&emsp;fileSize                | 文件大小(字节)    | integer(int64)    |               |
| &emsp;&emsp;mimeType                | MIME类型          | string            |               |
| &emsp;&emsp;sha512                  | 文件SHA512        | string            |               |
| &emsp;&emsp;type                    | 文件类型          | integer(int32)    |               |
| &emsp;&emsp;fileNameLike            | 查询-文件名(模糊) | string            |               |
| &emsp;&emsp;startTime               | 查询-上传起始时间 | string(date-time) |               |
| &emsp;&emsp;endTime                 | 查询-上传截止时间 | string(date-time) |               |
| success                             |                   | boolean           |               |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"status": 0,
			"remark": "",
			"sort": 0,
			"createTime": "",
			"updateTime": "",
			"createBy": "",
			"updateBy": "",
			"createUser": {
				"id": 0,
				"deptId": 0,
				"userName": "",
				"nickName": "",
				"userType": "",
				"email": "",
				"phoneNumber": "",
				"sex": 0,
				"status": 0,
				"remark": "",
				"sort": 0,
				"createBy": "",
				"updateBy": "",
				"createTime": "",
				"updateTime": ""
			},
			"updateUser": {
				"id": 0,
				"deptId": 0,
				"userName": "",
				"nickName": "",
				"userType": "",
				"email": "",
				"phoneNumber": "",
				"sex": 0,
				"status": 0,
				"remark": "",
				"sort": 0,
				"createBy": "",
				"updateBy": "",
				"createTime": "",
				"updateTime": ""
			},
			"id": 0,
			"fileName": "",
			"saveName": "",
			"savePath": "",
			"suffix": "",
			"fileSize": 0,
			"mimeType": "",
			"sha512": "",
			"type": 0,
			"fileNameLike": "",
			"startTime": "",
			"endTime": ""
		}
	],
	"success": true
}
```

## 删除文件

**接口地址**:`/siview/core/project/file/delete`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
;[]
```

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| -------- | -------- | -------- | -------- | -------- | ------ |
| integers | integer  | body     | true     | array    |        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 绑定文件到节点

**接口地址**:`/siview/core/project/file/bind/{nodeId}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
;[]
```

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| nodeId   | 节点ID   | path     | true     | integer(int64) |        |
| integers | integer  | body     | true     | array          |        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   | RVoid  |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | object  |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```

## 获取节点关联文件ID列表

**接口地址**:`/siview/core/project/file/ids/{nodeId}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| nodeId   | 节点ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema    |
| ------ | ---- | --------- |
| 200    | OK   | RListLong |

**响应参数**:

| 参数名称 | 参数说明 | 类型    | schema |
| -------- | -------- | ------- | ------ |
| code     |          | string  |        |
| msg      |          | string  |        |
| data     |          | array   |        |
| success  |          | boolean |        |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": [],
	"success": true
}
```

## 下载文件

**接口地址**:`/siview/core/project/file/download/{id}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| id       | 文件ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema |
| ------ | ---- | ------ |
| 200    | OK   |        |

**响应参数**:

暂无

**响应示例**:

```javascript

```
