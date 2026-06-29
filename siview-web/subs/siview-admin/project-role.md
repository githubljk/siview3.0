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
  "userIds": []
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
| &emsp;&emsp;userIds                 | 用户ID列表   |          | false    | array             | integer(int64) |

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
  "userIds": []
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
| &emsp;&emsp;userIds                 | 用户ID列表   |          | false    | array             | integer(int64) |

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
| &emsp;&emsp;userIds                 | 用户ID列表   | array             | integer(int64) |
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
			"userIds": []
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
  "userIds": []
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
| &emsp;&emsp;userIds                 | 用户ID列表   |          | false    | array             | integer(int64) |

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
| &emsp;&emsp;userIds                 | 用户ID列表   | array             | integer(int64) |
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
		"userIds": []
	},
	"success": true
}
```
