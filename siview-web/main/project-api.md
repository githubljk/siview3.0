# SIVIEW后端API文档


**简介**:SIVIEW后端API文档


**HOST**:http://172.16.100.14:9005/siview/project


**联系人**:


**Version**:1.0.0


**接口路径**:/siview/project/v3/api-docs/all


[TOC]






# 项目 Feign 端点


## 根据项目标识列表查询项目信息


**接口地址**:`/siview/project/feign/project/queryBySigns`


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
|strings|string|body|true|array||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListProjectDTO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|ProjectDTO|
|&emsp;&emsp;id|自增主键|integer(int64)||
|&emsp;&emsp;name|项目名|string||
|&emsp;&emsp;sign|项目唯一标识|string||
|&emsp;&emsp;progressId|进度标识|integer(int64)||
|&emsp;&emsp;paperIds|图纸列表|array|integer(int32)|
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|&emsp;&emsp;updateTime|更新时间|string(date-time)||
|&emsp;&emsp;createBy|创建者|string||
|&emsp;&emsp;updateBy|更新者|string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"id": 0,
			"name": "",
			"sign": "",
			"progressId": 0,
			"paperIds": [],
			"sort": 0,
			"remark": "",
			"createTime": "",
			"updateTime": "",
			"createBy": "",
			"updateBy": ""
		}
	],
	"success": true
}
```


## 根据权限标识列表批量获取项目权限


**接口地址**:`/siview/project/feign/project/permission/listBySigns`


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
|strings|string|body|true|array||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListProjectPermissionDTO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|ProjectPermissionDTO|
|&emsp;&emsp;sign|权限标识|string||
|&emsp;&emsp;name|权限名称|string||
|&emsp;&emsp;parentSign|父级权限标识|string||
|&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"sign": "",
			"name": "",
			"parentSign": "",
			"status": 0,
			"sort": 0,
			"remark": ""
		}
	],
	"success": true
}
```


## 获取全部项目权限


**接口地址**:`/siview/project/feign/project/permission/listAll`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListProjectPermissionDTO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|ProjectPermissionDTO|
|&emsp;&emsp;sign|权限标识|string||
|&emsp;&emsp;name|权限名称|string||
|&emsp;&emsp;parentSign|父级权限标识|string||
|&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"sign": "",
			"name": "",
			"parentSign": "",
			"status": 0,
			"sort": 0,
			"remark": ""
		}
	],
	"success": true
}
```


## 根据权限标识获取项目权限


**接口地址**:`/siview/project/feign/project/permission/getBySign`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sign||query|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RProjectPermissionDTO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||ProjectPermissionDTO|ProjectPermissionDTO|
|&emsp;&emsp;sign|权限标识|string||
|&emsp;&emsp;name|权限名称|string||
|&emsp;&emsp;parentSign|父级权限标识|string||
|&emsp;&emsp;status|状态|integer(int32)||
|&emsp;&emsp;sort|显示顺序|integer(int32)||
|&emsp;&emsp;remark|备注|string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"sign": "",
		"name": "",
		"parentSign": "",
		"status": 0,
		"sort": 0,
		"remark": ""
	},
	"success": true
}
```


# 项目任务管理


## 重试任务


**接口地址**:`/siview/project/task/{executionId}/retry`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|executionId||path|true|string||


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


## 发起恢复任务


**接口地址**:`/siview/project/task/restore`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "targetSign": "",
  "referSign": "",
  "scopes": [
    {
      "executorCode": "",
      "modules": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|taskRequest|任务请求体|body|true|TaskRequest|TaskRequest|
|&emsp;&emsp;targetSign|被操作项目标识||true|string||
|&emsp;&emsp;referSign|引用项目标识||true|string||
|&emsp;&emsp;scopes|操作范围||false|array|ServiceScope|
|&emsp;&emsp;&emsp;&emsp;executorCode|||false|string||
|&emsp;&emsp;&emsp;&emsp;modules|||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RString|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": "",
	"success": true
}
```


## 发起导入任务


**接口地址**:`/siview/project/task/import`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "targetSign": "",
  "referSign": "",
  "scopes": [
    {
      "executorCode": "",
      "modules": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|taskRequest|任务请求体|body|true|TaskRequest|TaskRequest|
|&emsp;&emsp;targetSign|被操作项目标识||true|string||
|&emsp;&emsp;referSign|引用项目标识||true|string||
|&emsp;&emsp;scopes|操作范围||false|array|ServiceScope|
|&emsp;&emsp;&emsp;&emsp;executorCode|||false|string||
|&emsp;&emsp;&emsp;&emsp;modules|||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RString|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": "",
	"success": true
}
```


## 发起导出任务


**接口地址**:`/siview/project/task/export`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "targetSign": "",
  "referSign": "",
  "scopes": [
    {
      "executorCode": "",
      "modules": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|taskRequest|任务请求体|body|true|TaskRequest|TaskRequest|
|&emsp;&emsp;targetSign|被操作项目标识||true|string||
|&emsp;&emsp;referSign|引用项目标识||true|string||
|&emsp;&emsp;scopes|操作范围||false|array|ServiceScope|
|&emsp;&emsp;&emsp;&emsp;executorCode|||false|string||
|&emsp;&emsp;&emsp;&emsp;modules|||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RString|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": "",
	"success": true
}
```


## 发起复制任务


**接口地址**:`/siview/project/task/copy`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "targetSign": "",
  "referSign": "",
  "scopes": [
    {
      "executorCode": "",
      "modules": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|taskRequest|任务请求体|body|true|TaskRequest|TaskRequest|
|&emsp;&emsp;targetSign|被操作项目标识||true|string||
|&emsp;&emsp;referSign|引用项目标识||true|string||
|&emsp;&emsp;scopes|操作范围||false|array|ServiceScope|
|&emsp;&emsp;&emsp;&emsp;executorCode|||false|string||
|&emsp;&emsp;&emsp;&emsp;modules|||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RString|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": "",
	"success": true
}
```


## 发起手动备份任务


**接口地址**:`/siview/project/task/backup`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "targetSign": "",
  "referSign": "",
  "scopes": [
    {
      "executorCode": "",
      "modules": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|taskRequest|任务请求体|body|true|TaskRequest|TaskRequest|
|&emsp;&emsp;targetSign|被操作项目标识||true|string||
|&emsp;&emsp;referSign|引用项目标识||true|string||
|&emsp;&emsp;scopes|操作范围||false|array|ServiceScope|
|&emsp;&emsp;&emsp;&emsp;executorCode|||false|string||
|&emsp;&emsp;&emsp;&emsp;modules|||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RString|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||string||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": "",
	"success": true
}
```


## 查询任务执行记录


**接口地址**:`/siview/project/task/{executionId}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|executionId||path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RTaskExecutionVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||TaskExecutionVO|TaskExecutionVO|
|&emsp;&emsp;id|执行记录ID|string||
|&emsp;&emsp;definitionId|关联任务定义ID|string||
|&emsp;&emsp;targetSign|被操作项目标识|string||
|&emsp;&emsp;referSign|引用项目标识|string||
|&emsp;&emsp;taskCode|任务编码|string||
|&emsp;&emsp;publisherCode|发布者服务标识|string||
|&emsp;&emsp;executors|执行者服务标识列表|array|string|
|&emsp;&emsp;scopes|操作范围|array|ServiceScope|
|&emsp;&emsp;&emsp;&emsp;executorCode||string||
|&emsp;&emsp;&emsp;&emsp;modules||array|string|
|&emsp;&emsp;payload|任务序列化载荷|object||
|&emsp;&emsp;operator|操作人|string||
|&emsp;&emsp;startTime|开始执行时间|string(date-time)||
|&emsp;&emsp;finishTime|完成时间|string(date-time)||
|&emsp;&emsp;statusMap|各服务状态|object||
|&emsp;&emsp;errorMap|各服务错误|object||
|&emsp;&emsp;resultMap|各服务结果|object||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"id": "",
		"definitionId": "",
		"targetSign": "",
		"referSign": "",
		"taskCode": "",
		"publisherCode": "",
		"executors": [],
		"scopes": [
			{
				"executorCode": "",
				"modules": []
			}
		],
		"payload": {},
		"operator": "",
		"startTime": "",
		"finishTime": "",
		"statusMap": {},
		"errorMap": {},
		"resultMap": {}
	},
	"success": true
}
```


## 查询项目任务列表(分页)


**接口地址**:`/siview/project/task/list/{projectSign}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectSign||path|true|string||
|pageNum||query|false|integer(int32)||
|pageSize||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RPageInfoTaskExecutionVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||PageInfoTaskExecutionVO|PageInfoTaskExecutionVO|
|&emsp;&emsp;total||integer(int64)||
|&emsp;&emsp;list||array|TaskExecutionVO|
|&emsp;&emsp;&emsp;&emsp;id|执行记录ID|string||
|&emsp;&emsp;&emsp;&emsp;definitionId|关联任务定义ID|string||
|&emsp;&emsp;&emsp;&emsp;targetSign|被操作项目标识|string||
|&emsp;&emsp;&emsp;&emsp;referSign|引用项目标识|string||
|&emsp;&emsp;&emsp;&emsp;taskCode|任务编码|string||
|&emsp;&emsp;&emsp;&emsp;publisherCode|发布者服务标识|string||
|&emsp;&emsp;&emsp;&emsp;executors|执行者服务标识列表|array|string|
|&emsp;&emsp;&emsp;&emsp;scopes|操作范围|array|ServiceScope|
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;executorCode||string||
|&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;modules||array|string|
|&emsp;&emsp;&emsp;&emsp;payload|任务序列化载荷|object||
|&emsp;&emsp;&emsp;&emsp;operator|操作人|string||
|&emsp;&emsp;&emsp;&emsp;startTime|开始执行时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;finishTime|完成时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;statusMap|各服务状态|object||
|&emsp;&emsp;&emsp;&emsp;errorMap|各服务错误|object||
|&emsp;&emsp;&emsp;&emsp;resultMap|各服务结果|object||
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
				"id": "",
				"definitionId": "",
				"targetSign": "",
				"referSign": "",
				"taskCode": "",
				"publisherCode": "",
				"executors": [],
				"scopes": [
					{
						"executorCode": "",
						"modules": []
					}
				],
				"payload": {},
				"operator": "",
				"startTime": "",
				"finishTime": "",
				"statusMap": {},
				"errorMap": {},
				"resultMap": {}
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


# 项目服务配置管理


## 修改配置


**接口地址**:`/siview/project/serviceConfig/update`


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
  "modules": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectServiceConfigVO|项目关联服务配置|body|true|ProjectServiceConfigVO|ProjectServiceConfigVO|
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
|&emsp;&emsp;id|配置ID||true|integer(int64)||
|&emsp;&emsp;serviceCode|服务标识(对齐 sys_service)||true|string||
|&emsp;&emsp;modules|模块列表(数组)||false|array|string|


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


## 修改配置状态


**接口地址**:`/siview/project/serviceConfig/updateStatus`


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
  "modules": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectServiceConfigVO|项目关联服务配置|body|true|ProjectServiceConfigVO|ProjectServiceConfigVO|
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
|&emsp;&emsp;id|配置ID||true|integer(int64)||
|&emsp;&emsp;serviceCode|服务标识(对齐 sys_service)||true|string||
|&emsp;&emsp;modules|模块列表(数组)||false|array|string|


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


## 配置列表


**接口地址**:`/siview/project/serviceConfig/list`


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
  "modules": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectServiceConfigVO|项目关联服务配置|body|true|ProjectServiceConfigVO|ProjectServiceConfigVO|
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
|&emsp;&emsp;id|配置ID||true|integer(int64)||
|&emsp;&emsp;serviceCode|服务标识(对齐 sys_service)||true|string||
|&emsp;&emsp;modules|模块列表(数组)||false|array|string|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListProjectServiceConfigVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|ProjectServiceConfigVO|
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
|&emsp;&emsp;id|配置ID|integer(int64)||
|&emsp;&emsp;serviceCode|服务标识(对齐 sys_service)|string||
|&emsp;&emsp;modules|模块列表(数组)|array|string|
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
			"modules": []
		}
	],
	"success": true
}
```


## 新增配置


**接口地址**:`/siview/project/serviceConfig/insert`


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
  "modules": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectServiceConfigVO|项目关联服务配置|body|true|ProjectServiceConfigVO|ProjectServiceConfigVO|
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
|&emsp;&emsp;id|配置ID||true|integer(int64)||
|&emsp;&emsp;serviceCode|服务标识(对齐 sys_service)||true|string||
|&emsp;&emsp;modules|模块列表(数组)||false|array|string|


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


## 删除配置


**接口地址**:`/siview/project/serviceConfig/delete/{id}`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id|配置ID|path|true|integer(int64)||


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


## 配置详情


**接口地址**:`/siview/project/serviceConfig/{id}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id|配置ID|path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RProjectServiceConfigVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||ProjectServiceConfigVO|ProjectServiceConfigVO|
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
|&emsp;&emsp;id|配置ID|integer(int64)||
|&emsp;&emsp;serviceCode|服务标识(对齐 sys_service)|string||
|&emsp;&emsp;modules|模块列表(数组)|array|string|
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
		"modules": []
	},
	"success": true
}
```


# 项目权限管理


## 修改权限


**接口地址**:`/siview/project/permission/update`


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
  "parentSign": "",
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
      "parentSign": "",
      "children": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectPermissionVO|项目权限信息|body|true|ProjectPermissionVO|ProjectPermissionVO|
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
|&emsp;&emsp;id|权限ID||true|integer(int64)||
|&emsp;&emsp;name|权限名称||true|string||
|&emsp;&emsp;sign|权限唯一标识(不可修改)||true|string||
|&emsp;&emsp;parentSign|父级权限标识(不可修改)||false|string||
|&emsp;&emsp;children|子权限列表||false|array|ProjectPermissionVO|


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


## 权限树


**接口地址**:`/siview/project/permission/tree`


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
  "parentSign": "",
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
      "parentSign": "",
      "children": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectPermissionVO|项目权限信息|body|true|ProjectPermissionVO|ProjectPermissionVO|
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
|&emsp;&emsp;id|权限ID||true|integer(int64)||
|&emsp;&emsp;name|权限名称||true|string||
|&emsp;&emsp;sign|权限唯一标识(不可修改)||true|string||
|&emsp;&emsp;parentSign|父级权限标识(不可修改)||false|string||
|&emsp;&emsp;children|子权限列表||false|array|ProjectPermissionVO|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListProjectPermissionVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|ProjectPermissionVO|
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
|&emsp;&emsp;id|权限ID|integer(int64)||
|&emsp;&emsp;name|权限名称|string||
|&emsp;&emsp;sign|权限唯一标识(不可修改)|string||
|&emsp;&emsp;parentSign|父级权限标识(不可修改)|string||
|&emsp;&emsp;children|子权限列表|array|ProjectPermissionVO|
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
			"createUser": "",
			"updateUser": "",
			"id": 0,
			"name": "",
			"sign": "",
			"parentSign": "",
			"children": []
		}
	],
	"success": true
}
```


## 权限列表


**接口地址**:`/siview/project/permission/list`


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
  "parentSign": "",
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
      "parentSign": "",
      "children": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectPermissionVO|项目权限信息|body|true|ProjectPermissionVO|ProjectPermissionVO|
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
|&emsp;&emsp;id|权限ID||true|integer(int64)||
|&emsp;&emsp;name|权限名称||true|string||
|&emsp;&emsp;sign|权限唯一标识(不可修改)||true|string||
|&emsp;&emsp;parentSign|父级权限标识(不可修改)||false|string||
|&emsp;&emsp;children|子权限列表||false|array|ProjectPermissionVO|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListProjectPermissionVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|ProjectPermissionVO|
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
|&emsp;&emsp;id|权限ID|integer(int64)||
|&emsp;&emsp;name|权限名称|string||
|&emsp;&emsp;sign|权限唯一标识(不可修改)|string||
|&emsp;&emsp;parentSign|父级权限标识(不可修改)|string||
|&emsp;&emsp;children|子权限列表|array|ProjectPermissionVO|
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
			"createUser": "",
			"updateUser": "",
			"id": 0,
			"name": "",
			"sign": "",
			"parentSign": "",
			"children": []
		}
	],
	"success": true
}
```


## 新增权限


**接口地址**:`/siview/project/permission/insert`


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
  "parentSign": "",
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
      "parentSign": "",
      "children": []
    }
  ]
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectPermissionVO|项目权限信息|body|true|ProjectPermissionVO|ProjectPermissionVO|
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
|&emsp;&emsp;id|权限ID||true|integer(int64)||
|&emsp;&emsp;name|权限名称||true|string||
|&emsp;&emsp;sign|权限唯一标识(不可修改)||true|string||
|&emsp;&emsp;parentSign|父级权限标识(不可修改)||false|string||
|&emsp;&emsp;children|子权限列表||false|array|ProjectPermissionVO|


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


## 删除权限


**接口地址**:`/siview/project/permission/delete/{sign}`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sign|权限标识|path|true|string||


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


## 权限详情


**接口地址**:`/siview/project/permission/{sign}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sign|权限标识|path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RProjectPermissionVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||ProjectPermissionVO|ProjectPermissionVO|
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
|&emsp;&emsp;id|权限ID|integer(int64)||
|&emsp;&emsp;name|权限名称|string||
|&emsp;&emsp;sign|权限唯一标识(不可修改)|string||
|&emsp;&emsp;parentSign|父级权限标识(不可修改)|string||
|&emsp;&emsp;children|子权限列表|array|ProjectPermissionVO|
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
		"createUser": "",
		"updateUser": "",
		"id": 0,
		"name": "",
		"sign": "",
		"parentSign": "",
		"children": []
	},
	"success": true
}
```


## 校验权限标识唯一性


**接口地址**:`/siview/project/permission/checkSignUnique`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sign|权限标识|query|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RBoolean|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||boolean||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": true,
	"success": true
}
```


# 项目信息管理


## 修改项目


**接口地址**:`/siview/project/info/update`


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
  "startTime": "",
  "endTime": "",
  "taskStatus": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectInfoVO|项目信息|body|true|ProjectInfoVO|ProjectInfoVO|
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
|&emsp;&emsp;id|项目ID||false|integer(int64)||
|&emsp;&emsp;name|项目名称||true|string||
|&emsp;&emsp;sign|项目唯一标识(不可修改)||true|string||
|&emsp;&emsp;startTime|开始时间||false|string(date-time)||
|&emsp;&emsp;endTime|结束时间||false|string(date-time)||
|&emsp;&emsp;taskStatus|任务状态(从 Redis 实时查询): CHECKING / EXECUTING / SUCCESS / FAILED||false|string||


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


## 修改项目状态


**接口地址**:`/siview/project/info/updateStatus`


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
  "startTime": "",
  "endTime": "",
  "taskStatus": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectInfoVO|项目信息|body|true|ProjectInfoVO|ProjectInfoVO|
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
|&emsp;&emsp;id|项目ID||false|integer(int64)||
|&emsp;&emsp;name|项目名称||true|string||
|&emsp;&emsp;sign|项目唯一标识(不可修改)||true|string||
|&emsp;&emsp;startTime|开始时间||false|string(date-time)||
|&emsp;&emsp;endTime|结束时间||false|string(date-time)||
|&emsp;&emsp;taskStatus|任务状态(从 Redis 实时查询): CHECKING / EXECUTING / SUCCESS / FAILED||false|string||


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


## 项目分页


**接口地址**:`/siview/project/info/page`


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
  "startTime": "",
  "endTime": "",
  "taskStatus": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectInfoVO|项目信息|body|true|ProjectInfoVO|ProjectInfoVO|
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
|&emsp;&emsp;id|项目ID||false|integer(int64)||
|&emsp;&emsp;name|项目名称||true|string||
|&emsp;&emsp;sign|项目唯一标识(不可修改)||true|string||
|&emsp;&emsp;startTime|开始时间||false|string(date-time)||
|&emsp;&emsp;endTime|结束时间||false|string(date-time)||
|&emsp;&emsp;taskStatus|任务状态(从 Redis 实时查询): CHECKING / EXECUTING / SUCCESS / FAILED||false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RPageInfoProjectInfoVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||PageInfoProjectInfoVO|PageInfoProjectInfoVO|
|&emsp;&emsp;total||integer(int64)||
|&emsp;&emsp;list||array|ProjectInfoVO|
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
|&emsp;&emsp;&emsp;&emsp;id|项目ID|integer(int64)||
|&emsp;&emsp;&emsp;&emsp;name|项目名称|string||
|&emsp;&emsp;&emsp;&emsp;sign|项目唯一标识(不可修改)|string||
|&emsp;&emsp;&emsp;&emsp;startTime|开始时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;endTime|结束时间|string(date-time)||
|&emsp;&emsp;&emsp;&emsp;taskStatus|任务状态(从 Redis 实时查询): CHECKING / EXECUTING / SUCCESS / FAILED|string||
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
				"name": "",
				"sign": "",
				"startTime": "",
				"endTime": "",
				"taskStatus": ""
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


## 项目列表


**接口地址**:`/siview/project/info/list`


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
  "startTime": "",
  "endTime": "",
  "taskStatus": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectInfoVO|项目信息|body|true|ProjectInfoVO|ProjectInfoVO|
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
|&emsp;&emsp;id|项目ID||false|integer(int64)||
|&emsp;&emsp;name|项目名称||true|string||
|&emsp;&emsp;sign|项目唯一标识(不可修改)||true|string||
|&emsp;&emsp;startTime|开始时间||false|string(date-time)||
|&emsp;&emsp;endTime|结束时间||false|string(date-time)||
|&emsp;&emsp;taskStatus|任务状态(从 Redis 实时查询): CHECKING / EXECUTING / SUCCESS / FAILED||false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RListProjectInfoVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||array|ProjectInfoVO|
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
|&emsp;&emsp;id|项目ID|integer(int64)||
|&emsp;&emsp;name|项目名称|string||
|&emsp;&emsp;sign|项目唯一标识(不可修改)|string||
|&emsp;&emsp;startTime|开始时间|string(date-time)||
|&emsp;&emsp;endTime|结束时间|string(date-time)||
|&emsp;&emsp;taskStatus|任务状态(从 Redis 实时查询): CHECKING / EXECUTING / SUCCESS / FAILED|string||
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
			"name": "",
			"sign": "",
			"startTime": "",
			"endTime": "",
			"taskStatus": ""
		}
	],
	"success": true
}
```


## 新增项目


**接口地址**:`/siview/project/info/insert`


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
  "startTime": "",
  "endTime": "",
  "taskStatus": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|projectInfoVO|项目信息|body|true|ProjectInfoVO|ProjectInfoVO|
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
|&emsp;&emsp;id|项目ID||false|integer(int64)||
|&emsp;&emsp;name|项目名称||true|string||
|&emsp;&emsp;sign|项目唯一标识(不可修改)||true|string||
|&emsp;&emsp;startTime|开始时间||false|string(date-time)||
|&emsp;&emsp;endTime|结束时间||false|string(date-time)||
|&emsp;&emsp;taskStatus|任务状态(从 Redis 实时查询): CHECKING / EXECUTING / SUCCESS / FAILED||false|string||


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


## 删除项目


**接口地址**:`/siview/project/info/delete/{sign}`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sign|项目标识|path|true|string||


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


## 项目详情


**接口地址**:`/siview/project/info/{sign}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sign|项目标识|path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RProjectInfoVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||ProjectInfoVO|ProjectInfoVO|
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
|&emsp;&emsp;id|项目ID|integer(int64)||
|&emsp;&emsp;name|项目名称|string||
|&emsp;&emsp;sign|项目唯一标识(不可修改)|string||
|&emsp;&emsp;startTime|开始时间|string(date-time)||
|&emsp;&emsp;endTime|结束时间|string(date-time)||
|&emsp;&emsp;taskStatus|任务状态(从 Redis 实时查询): CHECKING / EXECUTING / SUCCESS / FAILED|string||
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
		"name": "",
		"sign": "",
		"startTime": "",
		"endTime": "",
		"taskStatus": ""
	},
	"success": true
}
```


## 校验项目标识唯一性


**接口地址**:`/siview/project/info/checkSignUnique`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|sign|项目标识|query|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|RBoolean|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||string||
|msg||string||
|data||boolean||
|success||boolean||


**响应示例**:
```javascript
{
	"code": "",
	"msg": "",
	"data": true,
	"success": true
}
```