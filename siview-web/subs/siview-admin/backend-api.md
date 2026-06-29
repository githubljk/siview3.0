
# 微服务管理


## 修改服务


**接口地址**:`/siview/platform/system/service/update`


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
  "serviceCode": "",
  "serviceName": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sysServiceVO|微服务信息|body|true|SysServiceVO|SysServiceVO|
|&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;id|ID||true|integer(int64)||
|&emsp;&emsp;serviceCode|服务编码||true|string||
|&emsp;&emsp;serviceName|服务名称||true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 服务分页


**接口地址**:`/siview/platform/system/service/page`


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
  "serviceCode": "",
  "serviceName": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sysServiceVO|微服务信息|body|true|SysServiceVO|SysServiceVO|
|&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;id|ID||true|integer(int64)||
|&emsp;&emsp;serviceCode|服务编码||true|string||
|&emsp;&emsp;serviceName|服务名称||true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RPageInfoSysServiceVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||PageInfoSysServiceVO|PageInfoSysServiceVO|
|&emsp;&emsp;total||integer(int64)||
|&emsp;&emsp;list||array|SysServiceVO|
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;id|ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;serviceCode|服务编码|string||
|&emsp;&emsp;&emsp;&emsp;serviceName|服务名称|string||
|&emsp;&emsp;pageNum||integer(int32)||
|&emsp;&emsp;pageSize||integer(int32)||
|&emsp;&emsp;size||integer(int32)||
|&emsp;&emsp;startRow||integer(int64)||
|&emsp;&emsp;endRow||integer(int64)||
|&emsp;&emsp;pages||integer(int32)||
|&emsp;&emsp;prePage||integer(int32)||
|&emsp;&emsp;nextPage||integer(int32)||
|&emsp;&emsp;isFirstPage||boolean||
|&emsp;&emsp;isLastPage||boolean||
|&emsp;&emsp;hasPreviousPage||boolean||
|&emsp;&emsp;hasNextPage||boolean||
|&emsp;&emsp;navigatePages||integer(int32)||
|&emsp;&emsp;navigatepageNums||array|integer(int32)|
|&emsp;&emsp;navigateFirstPage||integer(int32)||
|&emsp;&emsp;navigateLastPage||integer(int32)||
|success||boolean||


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
				"serviceCode": "",
				"serviceName": ""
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


## 服务列表


**接口地址**:`/siview/platform/system/service/list`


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
  "serviceCode": "",
  "serviceName": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sysServiceVO|微服务信息|body|true|SysServiceVO|SysServiceVO|
|&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;id|ID||true|integer(int64)||
|&emsp;&emsp;serviceCode|服务编码||true|string||
|&emsp;&emsp;serviceName|服务名称||true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListSysServiceVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|SysServiceVO|
|&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;id|ID|integer(int64)||
|&emsp;&emsp;serviceCode|服务编码|string||
|&emsp;&emsp;serviceName|服务名称|string||
|success||boolean||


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
			"serviceCode": "",
			"serviceName": ""
		}
	],
	"success": true
}
```


## 新增服务


**接口地址**:`/siview/platform/system/service/insert`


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
  "serviceCode": "",
  "serviceName": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sysServiceVO|微服务信息|body|true|SysServiceVO|SysServiceVO|
|&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;id|ID||true|integer(int64)||
|&emsp;&emsp;serviceCode|服务编码||true|string||
|&emsp;&emsp;serviceName|服务名称||true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RLong|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||integer(int64)|integer(int64)|
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": 0,
	"success": true
}
```


## 删除服务


**接口地址**:`/siview/platform/system/service/delete/{serviceCode}`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|serviceCode||path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 根据服务编码获取


**接口地址**:`/siview/platform/system/service/{serviceCode}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|serviceCode||path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RSysServiceVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||SysServiceVO|SysServiceVO|
|&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;id|ID|integer(int64)||
|&emsp;&emsp;serviceCode|服务编码|string||
|&emsp;&emsp;serviceName|服务名称|string||
|success||boolean||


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
		"serviceCode": "",
		"serviceName": ""
	},
	"success": true
}
```





## 设置应用依赖服务


**接口地址**:`/siview/platform/system/app/{appKey}/services`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
[]
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||
|strings|string|body|true|array||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 新增分支


**接口地址**:`/siview/platform/system/app/{appKey}/branch`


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
  "appKey": "",
  "branchId": "",
  "branchName": "",
  "isMain": 0,
  "url": "",
  "visibility": 0,
  "developers": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||
|appBranchVO|分支信息|body|true|AppBranchVO|AppBranchVO|
|&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;id|分支ID||true|integer(int64)||
|&emsp;&emsp;appKey|关联应用标识||true|string||
|&emsp;&emsp;branchId|分支标识||true|string||
|&emsp;&emsp;branchName|分支名称||false|string||
|&emsp;&emsp;isMain|是否主分支||false|integer(int32)||
|&emsp;&emsp;url|入口地址||false|string||
|&emsp;&emsp;visibility|可见性(0公开1私有)||false|integer(int32)||
|&emsp;&emsp;developers|开发人员列表(私有分支)||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 获取分支预览图


**接口地址**:`/siview/platform/system/app/{appKey}/branch/{branchId}/preview`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||
|branchId|分支标识|path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK||


**响应参数**:


暂无


**响应示例**:
```javascript

```


## 上传分支预览图


**接口地址**:`/siview/platform/system/app/{appKey}/branch/{branchId}/preview`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||
|branchId|分支标识|path|true|string||
|file|预览图文件|query|true|file||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 设置分支开发人员


**接口地址**:`/siview/platform/system/app/{appKey}/branch/{branchId}/developers`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
[]
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||
|branchId|分支标识|path|true|string||
|strings|string|body|true|array||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 修改分支


**接口地址**:`/siview/platform/system/app/{appKey}/branch/update`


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
  "appKey": "",
  "branchId": "",
  "branchName": "",
  "isMain": 0,
  "url": "",
  "visibility": 0,
  "developers": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||
|appBranchVO|分支信息|body|true|AppBranchVO|AppBranchVO|
|&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;id|分支ID||true|integer(int64)||
|&emsp;&emsp;appKey|关联应用标识||true|string||
|&emsp;&emsp;branchId|分支标识||true|string||
|&emsp;&emsp;branchName|分支名称||false|string||
|&emsp;&emsp;isMain|是否主分支||false|integer(int32)||
|&emsp;&emsp;url|入口地址||false|string||
|&emsp;&emsp;visibility|可见性(0公开1私有)||false|integer(int32)||
|&emsp;&emsp;developers|开发人员列表(私有分支)||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 删除分支


**接口地址**:`/siview/platform/system/app/{appKey}/branch/delete/{branchId}`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||
|branchId|分支标识|path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 修改 App


**接口地址**:`/siview/platform/system/app/update`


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
  "appKey": "",
  "appName": "",
  "description": "",
  "framework": "",
  "buildTool": "",
  "language": "",
  "branches": [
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
      "appKey": "",
      "branchId": "",
      "branchName": "",
      "isMain": 0,
      "url": "",
      "visibility": 0,
      "developers": []
    }
  ],
  "serviceCodes": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appVO|应用信息|body|true|AppVO|AppVO|
|&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;id|应用ID||true|integer(int64)||
|&emsp;&emsp;appKey|应用唯一标识||true|string||
|&emsp;&emsp;appName|显示名称||true|string||
|&emsp;&emsp;description|描述||false|string||
|&emsp;&emsp;framework|前端框架||false|string||
|&emsp;&emsp;buildTool|构建工具||false|string||
|&emsp;&emsp;language|开发语言||false|string||
|&emsp;&emsp;branches|分支列表||false|array|AppBranchVO|
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;id|分支ID||true|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;appKey|关联应用标识||true|string||
|&emsp;&emsp;&emsp;&emsp;branchId|分支标识||true|string||
|&emsp;&emsp;&emsp;&emsp;branchName|分支名称||false|string||
|&emsp;&emsp;&emsp;&emsp;isMain|是否主分支||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;url|入口地址||false|string||
|&emsp;&emsp;&emsp;&emsp;visibility|可见性(0公开1私有)||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;developers|开发人员列表(私有分支)||false|array|string|
|&emsp;&emsp;serviceCodes|依赖的微服务标识列表||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## 新增 App


**接口地址**:`/siview/platform/system/app/insert`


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
  "appKey": "",
  "appName": "",
  "description": "",
  "framework": "",
  "buildTool": "",
  "language": "",
  "branches": [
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
      "appKey": "",
      "branchId": "",
      "branchName": "",
      "isMain": 0,
      "url": "",
      "visibility": 0,
      "developers": []
    }
  ],
  "serviceCodes": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appVO|应用信息|body|true|AppVO|AppVO|
|&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;id|应用ID||true|integer(int64)||
|&emsp;&emsp;appKey|应用唯一标识||true|string||
|&emsp;&emsp;appName|显示名称||true|string||
|&emsp;&emsp;description|描述||false|string||
|&emsp;&emsp;framework|前端框架||false|string||
|&emsp;&emsp;buildTool|构建工具||false|string||
|&emsp;&emsp;language|开发语言||false|string||
|&emsp;&emsp;branches|分支列表||false|array|AppBranchVO|
|&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;sort|显示顺序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;createUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateUser|||false|SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID||false|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者||false|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间||false|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;id|分支ID||true|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;appKey|关联应用标识||true|string||
|&emsp;&emsp;&emsp;&emsp;branchId|分支标识||true|string||
|&emsp;&emsp;&emsp;&emsp;branchName|分支名称||false|string||
|&emsp;&emsp;&emsp;&emsp;isMain|是否主分支||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;url|入口地址||false|string||
|&emsp;&emsp;&emsp;&emsp;visibility|可见性(0公开1私有)||false|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;developers|开发人员列表(私有分支)||false|array|string|
|&emsp;&emsp;serviceCodes|依赖的微服务标识列表||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RLong|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||integer(int64)|integer(int64)|
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": 0,
	"success": true
}
```


## 删除 App


**接口地址**:`/siview/platform/system/app/delete/{appKey}`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {},
	"success": true
}
```


## App 详情


**接口地址**:`/siview/platform/system/app/{appKey}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|appKey|应用标识|path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RAppVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||AppVO|AppVO|
|&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;id|应用ID|integer(int64)||
|&emsp;&emsp;appKey|应用唯一标识|string||
|&emsp;&emsp;appName|显示名称|string||
|&emsp;&emsp;description|描述|string||
|&emsp;&emsp;framework|前端框架|string||
|&emsp;&emsp;buildTool|构建工具|string||
|&emsp;&emsp;language|开发语言|string||
|&emsp;&emsp;branches|分支列表|array|AppBranchVO|
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;id|分支ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;appKey|关联应用标识|string||
|&emsp;&emsp;&emsp;&emsp;branchId|分支标识|string||
|&emsp;&emsp;&emsp;&emsp;branchName|分支名称|string||
|&emsp;&emsp;&emsp;&emsp;isMain|是否主分支|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;url|入口地址|string||
|&emsp;&emsp;&emsp;&emsp;visibility|可见性(0公开1私有)|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;developers|开发人员列表(私有分支)|array|string|
|&emsp;&emsp;serviceCodes|依赖的微服务标识列表|array|string|
|success||boolean||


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
		"appKey": "",
		"appName": "",
		"description": "",
		"framework": "",
		"buildTool": "",
		"language": "",
		"branches": [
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
				"appKey": "",
				"branchId": "",
				"branchName": "",
				"isMain": 0,
				"url": "",
				"visibility": 0,
				"developers": []
			}
		],
		"serviceCodes": []
	},
	"success": true
}
```


## App 列表


**接口地址**:`/siview/platform/system/app/list`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListAppVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|AppVO|
|&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;id|应用ID|integer(int64)||
|&emsp;&emsp;appKey|应用唯一标识|string||
|&emsp;&emsp;appName|显示名称|string||
|&emsp;&emsp;description|描述|string||
|&emsp;&emsp;framework|前端框架|string||
|&emsp;&emsp;buildTool|构建工具|string||
|&emsp;&emsp;language|开发语言|string||
|&emsp;&emsp;branches|分支列表|array|AppBranchVO|
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;id|分支ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;appKey|关联应用标识|string||
|&emsp;&emsp;&emsp;&emsp;branchId|分支标识|string||
|&emsp;&emsp;&emsp;&emsp;branchName|分支名称|string||
|&emsp;&emsp;&emsp;&emsp;isMain|是否主分支|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;url|入口地址|string||
|&emsp;&emsp;&emsp;&emsp;visibility|可见性(0公开1私有)|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;developers|开发人员列表(私有分支)|array|string|
|&emsp;&emsp;serviceCodes|依赖的微服务标识列表|array|string|
|success||boolean||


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
			"appKey": "",
			"appName": "",
			"description": "",
			"framework": "",
			"buildTool": "",
			"language": "",
			"branches": [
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
					"appKey": "",
					"branchId": "",
					"branchName": "",
					"isMain": 0,
					"url": "",
					"visibility": 0,
					"developers": []
				}
			],
			"serviceCodes": []
		}
	],
	"success": true
}
```


## 分支列表（含应用信息）


**接口地址**:`/siview/platform/system/app/branches`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|isMain|是否主分支|query|false|integer(int32)||
|status|分支状态|query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListBranchWithAppVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|BranchWithAppVO|
|&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;id|分支ID|integer(int64)||
|&emsp;&emsp;appKey|关联应用标识|string||
|&emsp;&emsp;branchId|分支标识|string||
|&emsp;&emsp;branchName|分支名称|string||
|&emsp;&emsp;isMain|是否主分支|integer(int32)||
|&emsp;&emsp;url|入口地址|string||
|&emsp;&emsp;visibility|可见性(0公开1私有)|integer(int32)||
|&emsp;&emsp;developers|开发人员列表(私有分支)|array|string|
|&emsp;&emsp;app||AppVO|AppVO|
|&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;id|应用ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;appKey|应用唯一标识|string||
|&emsp;&emsp;&emsp;&emsp;appName|显示名称|string||
|&emsp;&emsp;&emsp;&emsp;description|描述|string||
|&emsp;&emsp;&emsp;&emsp;framework|前端框架|string||
|&emsp;&emsp;&emsp;&emsp;buildTool|构建工具|string||
|&emsp;&emsp;&emsp;&emsp;language|开发语言|string||
|&emsp;&emsp;&emsp;&emsp;branches|分支列表|array|AppBranchVO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser||SysUserDTO|SysUserDTO|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|用户ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId|部门ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName|用户名|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName|昵称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType|用户类型|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber|手机号|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex|性别|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort|排序|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy|更新者|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id|分支ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;appKey|关联应用标识|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;branchId|分支标识|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;branchName|分支名称|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;isMain|是否主分支|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;url|入口地址|string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;visibility|可见性(0公开1私有)|integer(int32)||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;developers|开发人员列表(私有分支)|array|string|
|&emsp;&emsp;&emsp;&emsp;serviceCodes|依赖的微服务标识列表|array|string|
|success||boolean||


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
			"appKey": "",
			"branchId": "",
			"branchName": "",
			"isMain": 0,
			"url": "",
			"visibility": 0,
			"developers": [],
			"app": {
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
				"appKey": "",
				"appName": "",
				"description": "",
				"framework": "",
				"buildTool": "",
				"language": "",
				"branches": [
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
						"appKey": "",
						"branchId": "",
						"branchName": "",
						"isMain": 0,
						"url": "",
						"visibility": 0,
						"developers": []
					}
				],
				"serviceCodes": []
			}
		}
	],
	"success": true
}
```