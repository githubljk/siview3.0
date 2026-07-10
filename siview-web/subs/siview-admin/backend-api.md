# SIVIEW后端API文档

**简介**:SIVIEW后端API文档

**HOST**:http://172.16.100.14:9006/siview/core

**联系人**:

**Version**:1.0.0

**接口路径**:/siview/core/v3/api-docs/all

[TOC]

# 设备事件管理

## 修改设备事件

**接口地址**:`/siview/core/device/{deviceId}/event/update`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "id": "",
  "eventKey": "",
  "name": "",
  "sort": 0,
  "eventType": 0,
  "params": {},
  "inherit": true
}
```

**请求参数**:

| 参数名称              | 参数说明           | 请求类型 | 是否必须 | 数据类型       | schema        |
| --------------------- | ------------------ | -------- | -------- | -------------- | ------------- |
| deviceId              | 设备ID             | path     | true     | integer(int64) |               |
| deviceEventVO         | 设备事件（含继承） | body     | true     | DeviceEventVO  | DeviceEventVO |
| &emsp;&emsp;id        | 设备事件ID         |          | false    | string         |               |
| &emsp;&emsp;eventKey  | 事件标识           |          | true     | string         |               |
| &emsp;&emsp;name      | 显示名称           |          | true     | string         |               |
| &emsp;&emsp;sort      | 排序               |          | false    | integer(int32) |               |
| &emsp;&emsp;eventType | 事件类型           |          | false    | integer(int32) |               |
| &emsp;&emsp;params    | 事件参数(JSON)     |          | false    | object         |               |
| &emsp;&emsp;inherit   | 是否继承自产品     |          | false    | boolean        |               |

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

## 新增设备事件

**接口地址**:`/siview/core/device/{deviceId}/event/insert`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "id": "",
  "eventKey": "",
  "name": "",
  "sort": 0,
  "eventType": 0,
  "params": {},
  "inherit": true
}
```

**请求参数**:

| 参数名称              | 参数说明           | 请求类型 | 是否必须 | 数据类型       | schema        |
| --------------------- | ------------------ | -------- | -------- | -------------- | ------------- |
| deviceId              | 设备ID             | path     | true     | integer(int64) |               |
| deviceEventVO         | 设备事件（含继承） | body     | true     | DeviceEventVO  | DeviceEventVO |
| &emsp;&emsp;id        | 设备事件ID         |          | false    | string         |               |
| &emsp;&emsp;eventKey  | 事件标识           |          | true     | string         |               |
| &emsp;&emsp;name      | 显示名称           |          | true     | string         |               |
| &emsp;&emsp;sort      | 排序               |          | false    | integer(int32) |               |
| &emsp;&emsp;eventType | 事件类型           |          | false    | integer(int32) |               |
| &emsp;&emsp;params    | 事件参数(JSON)     |          | false    | object         |               |
| &emsp;&emsp;inherit   | 是否继承自产品     |          | false    | boolean        |               |

**响应状态**:

| 状态码 | 说明 | schema         |
| ------ | ---- | -------------- |
| 200    | OK   | RDeviceEventVO |

**响应参数**:

| 参数名称              | 参数说明       | 类型           | schema        |
| --------------------- | -------------- | -------------- | ------------- |
| code                  |                | string         |               |
| msg                   |                | string         |               |
| data                  |                | DeviceEventVO  | DeviceEventVO |
| &emsp;&emsp;id        | 设备事件ID     | string         |               |
| &emsp;&emsp;eventKey  | 事件标识       | string         |               |
| &emsp;&emsp;name      | 显示名称       | string         |               |
| &emsp;&emsp;sort      | 排序           | integer(int32) |               |
| &emsp;&emsp;eventType | 事件类型       | integer(int32) |               |
| &emsp;&emsp;params    | 事件参数(JSON) | object         |               |
| &emsp;&emsp;inherit   | 是否继承自产品 | boolean        |               |
| success               |                | boolean        |               |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"id": "",
		"eventKey": "",
		"name": "",
		"sort": 0,
		"eventType": 0,
		"params": {},
		"inherit": true
	},
	"success": true
}
```

## 批量删除设备事件

**接口地址**:`/siview/core/device/{deviceId}/event/delete`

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
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| strings  | string   | body     | true     | array          |        |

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

## 删除设备事件

**接口地址**:`/siview/core/device/{deviceId}/event/delete/{eventKey}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| eventKey | 事件标识 | path     | true     | string         |        |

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

## 设备事件合并视图（设备自有 inherit=false + 产品继承 inherit=true）

**接口地址**:`/siview/core/device/{deviceId}/event/merged`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema                  |
| ------ | ---- | ----------------------- |
| 200    | OK   | RMapStringDeviceEventVO |

**响应参数**:

| 参数名称              | 参数说明       | 类型           | schema        |
| --------------------- | -------------- | -------------- | ------------- |
| code                  |                | string         |               |
| msg                   |                | string         |               |
| data                  |                | DeviceEventVO  | DeviceEventVO |
| &emsp;&emsp;id        | 设备事件ID     | string         |               |
| &emsp;&emsp;eventKey  | 事件标识       | string         |               |
| &emsp;&emsp;name      | 显示名称       | string         |               |
| &emsp;&emsp;sort      | 排序           | integer(int32) |               |
| &emsp;&emsp;eventType | 事件类型       | integer(int32) |               |
| &emsp;&emsp;params    | 事件参数(JSON) | object         |               |
| &emsp;&emsp;inherit   | 是否继承自产品 | boolean        |               |
| success               |                | boolean        |               |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"additionalProperties1": {
			"id": "",
			"eventKey": "",
			"name": "",
			"sort": 0,
			"eventType": 0,
			"params": {},
			"inherit": true
		}
	},
	"success": true
}
```

## 设备事件列表

**接口地址**:`/siview/core/device/{deviceId}/event/list`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema             |
| ------ | ---- | ------------------ |
| 200    | OK   | RListDeviceEventVO |

**响应参数**:

| 参数名称              | 参数说明       | 类型           | schema        |
| --------------------- | -------------- | -------------- | ------------- |
| code                  |                | string         |               |
| msg                   |                | string         |               |
| data                  |                | array          | DeviceEventVO |
| &emsp;&emsp;id        | 设备事件ID     | string         |               |
| &emsp;&emsp;eventKey  | 事件标识       | string         |               |
| &emsp;&emsp;name      | 显示名称       | string         |               |
| &emsp;&emsp;sort      | 排序           | integer(int32) |               |
| &emsp;&emsp;eventType | 事件类型       | integer(int32) |               |
| &emsp;&emsp;params    | 事件参数(JSON) | object         |               |
| &emsp;&emsp;inherit   | 是否继承自产品 | boolean        |               |
| success               |                | boolean        |               |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"id": "",
			"eventKey": "",
			"name": "",
			"sort": 0,
			"eventType": 0,
			"params": {},
			"inherit": true
		}
	],
	"success": true
}
```

## 设备事件详情

**接口地址**:`/siview/core/device/{deviceId}/event/detail/{eventKey}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| eventKey | 事件标识 | path     | true     | string         |        |

**响应状态**:

| 状态码 | 说明 | schema         |
| ------ | ---- | -------------- |
| 200    | OK   | RDeviceEventVO |

**响应参数**:

| 参数名称              | 参数说明       | 类型           | schema        |
| --------------------- | -------------- | -------------- | ------------- |
| code                  |                | string         |               |
| msg                   |                | string         |               |
| data                  |                | DeviceEventVO  | DeviceEventVO |
| &emsp;&emsp;id        | 设备事件ID     | string         |               |
| &emsp;&emsp;eventKey  | 事件标识       | string         |               |
| &emsp;&emsp;name      | 显示名称       | string         |               |
| &emsp;&emsp;sort      | 排序           | integer(int32) |               |
| &emsp;&emsp;eventType | 事件类型       | integer(int32) |               |
| &emsp;&emsp;params    | 事件参数(JSON) | object         |               |
| &emsp;&emsp;inherit   | 是否继承自产品 | boolean        |               |
| success               |                | boolean        |               |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"id": "",
		"eventKey": "",
		"name": "",
		"sort": 0,
		"eventType": 0,
		"params": {},
		"inherit": true
	},
	"success": true
}
```

# 设备指令管理

## 修改设备指令

**接口地址**:`/siview/core/device/{deviceId}/command/update`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "id": "",
  "cmdKey": "",
  "name": "",
  "sort": 0,
  "inputParams": {},
  "outputParams": {},
  "inherit": true
}
```

**请求参数**:

| 参数名称                 | 参数说明           | 请求类型 | 是否必须 | 数据类型        | schema          |
| ------------------------ | ------------------ | -------- | -------- | --------------- | --------------- |
| deviceId                 | 设备ID             | path     | true     | integer(int64)  |                 |
| deviceCommandVO          | 设备指令（含继承） | body     | true     | DeviceCommandVO | DeviceCommandVO |
| &emsp;&emsp;id           | 设备指令ID         |          | false    | string          |                 |
| &emsp;&emsp;cmdKey       | 指令标识           |          | true     | string          |                 |
| &emsp;&emsp;name         | 显示名称           |          | true     | string          |                 |
| &emsp;&emsp;sort         | 排序               |          | false    | integer(int32)  |                 |
| &emsp;&emsp;inputParams  | 输入参数(JSON)     |          | false    | object          |                 |
| &emsp;&emsp;outputParams | 输出参数(JSON)     |          | false    | object          |                 |
| &emsp;&emsp;inherit      | 是否继承自产品     |          | false    | boolean         |                 |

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

## 新增设备指令

**接口地址**:`/siview/core/device/{deviceId}/command/insert`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "id": "",
  "cmdKey": "",
  "name": "",
  "sort": 0,
  "inputParams": {},
  "outputParams": {},
  "inherit": true
}
```

**请求参数**:

| 参数名称                 | 参数说明           | 请求类型 | 是否必须 | 数据类型        | schema          |
| ------------------------ | ------------------ | -------- | -------- | --------------- | --------------- |
| deviceId                 | 设备ID             | path     | true     | integer(int64)  |                 |
| deviceCommandVO          | 设备指令（含继承） | body     | true     | DeviceCommandVO | DeviceCommandVO |
| &emsp;&emsp;id           | 设备指令ID         |          | false    | string          |                 |
| &emsp;&emsp;cmdKey       | 指令标识           |          | true     | string          |                 |
| &emsp;&emsp;name         | 显示名称           |          | true     | string          |                 |
| &emsp;&emsp;sort         | 排序               |          | false    | integer(int32)  |                 |
| &emsp;&emsp;inputParams  | 输入参数(JSON)     |          | false    | object          |                 |
| &emsp;&emsp;outputParams | 输出参数(JSON)     |          | false    | object          |                 |
| &emsp;&emsp;inherit      | 是否继承自产品     |          | false    | boolean         |                 |

**响应状态**:

| 状态码 | 说明 | schema           |
| ------ | ---- | ---------------- |
| 200    | OK   | RDeviceCommandVO |

**响应参数**:

| 参数名称                 | 参数说明       | 类型            | schema          |
| ------------------------ | -------------- | --------------- | --------------- |
| code                     |                | string          |                 |
| msg                      |                | string          |                 |
| data                     |                | DeviceCommandVO | DeviceCommandVO |
| &emsp;&emsp;id           | 设备指令ID     | string          |                 |
| &emsp;&emsp;cmdKey       | 指令标识       | string          |                 |
| &emsp;&emsp;name         | 显示名称       | string          |                 |
| &emsp;&emsp;sort         | 排序           | integer(int32)  |                 |
| &emsp;&emsp;inputParams  | 输入参数(JSON) | object          |                 |
| &emsp;&emsp;outputParams | 输出参数(JSON) | object          |                 |
| &emsp;&emsp;inherit      | 是否继承自产品 | boolean         |                 |
| success                  |                | boolean         |                 |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"id": "",
		"cmdKey": "",
		"name": "",
		"sort": 0,
		"inputParams": {},
		"outputParams": {},
		"inherit": true
	},
	"success": true
}
```

## 批量删除设备指令

**接口地址**:`/siview/core/device/{deviceId}/command/delete`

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
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| strings  | string   | body     | true     | array          |        |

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

## 删除设备指令

**接口地址**:`/siview/core/device/{deviceId}/command/delete/{cmdKey}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| cmdKey   | 指令标识 | path     | true     | string         |        |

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

## 设备指令合并视图（设备自有 inherit=false + 产品继承 inherit=true）

**接口地址**:`/siview/core/device/{deviceId}/command/merged`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema                    |
| ------ | ---- | ------------------------- |
| 200    | OK   | RMapStringDeviceCommandVO |

**响应参数**:

| 参数名称                 | 参数说明       | 类型            | schema          |
| ------------------------ | -------------- | --------------- | --------------- |
| code                     |                | string          |                 |
| msg                      |                | string          |                 |
| data                     |                | DeviceCommandVO | DeviceCommandVO |
| &emsp;&emsp;id           | 设备指令ID     | string          |                 |
| &emsp;&emsp;cmdKey       | 指令标识       | string          |                 |
| &emsp;&emsp;name         | 显示名称       | string          |                 |
| &emsp;&emsp;sort         | 排序           | integer(int32)  |                 |
| &emsp;&emsp;inputParams  | 输入参数(JSON) | object          |                 |
| &emsp;&emsp;outputParams | 输出参数(JSON) | object          |                 |
| &emsp;&emsp;inherit      | 是否继承自产品 | boolean         |                 |
| success                  |                | boolean         |                 |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"additionalProperties1": {
			"id": "",
			"cmdKey": "",
			"name": "",
			"sort": 0,
			"inputParams": {},
			"outputParams": {},
			"inherit": true
		}
	},
	"success": true
}
```

## 设备指令列表

**接口地址**:`/siview/core/device/{deviceId}/command/list`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema               |
| ------ | ---- | -------------------- |
| 200    | OK   | RListDeviceCommandVO |

**响应参数**:

| 参数名称                 | 参数说明       | 类型           | schema          |
| ------------------------ | -------------- | -------------- | --------------- |
| code                     |                | string         |                 |
| msg                      |                | string         |                 |
| data                     |                | array          | DeviceCommandVO |
| &emsp;&emsp;id           | 设备指令ID     | string         |                 |
| &emsp;&emsp;cmdKey       | 指令标识       | string         |                 |
| &emsp;&emsp;name         | 显示名称       | string         |                 |
| &emsp;&emsp;sort         | 排序           | integer(int32) |                 |
| &emsp;&emsp;inputParams  | 输入参数(JSON) | object         |                 |
| &emsp;&emsp;outputParams | 输出参数(JSON) | object         |                 |
| &emsp;&emsp;inherit      | 是否继承自产品 | boolean        |                 |
| success                  |                | boolean        |                 |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"id": "",
			"cmdKey": "",
			"name": "",
			"sort": 0,
			"inputParams": {},
			"outputParams": {},
			"inherit": true
		}
	],
	"success": true
}
```

## 设备指令详情

**接口地址**:`/siview/core/device/{deviceId}/command/detail/{cmdKey}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| cmdKey   | 指令标识 | path     | true     | string         |        |

**响应状态**:

| 状态码 | 说明 | schema           |
| ------ | ---- | ---------------- |
| 200    | OK   | RDeviceCommandVO |

**响应参数**:

| 参数名称                 | 参数说明       | 类型            | schema          |
| ------------------------ | -------------- | --------------- | --------------- |
| code                     |                | string          |                 |
| msg                      |                | string          |                 |
| data                     |                | DeviceCommandVO | DeviceCommandVO |
| &emsp;&emsp;id           | 设备指令ID     | string          |                 |
| &emsp;&emsp;cmdKey       | 指令标识       | string          |                 |
| &emsp;&emsp;name         | 显示名称       | string          |                 |
| &emsp;&emsp;sort         | 排序           | integer(int32)  |                 |
| &emsp;&emsp;inputParams  | 输入参数(JSON) | object          |                 |
| &emsp;&emsp;outputParams | 输出参数(JSON) | object          |                 |
| &emsp;&emsp;inherit      | 是否继承自产品 | boolean         |                 |
| success                  |                | boolean         |                 |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"id": "",
		"cmdKey": "",
		"name": "",
		"sort": 0,
		"inputParams": {},
		"outputParams": {},
		"inherit": true
	},
	"success": true
}
```

# 设备属性管理

## 修改设备属性

**接口地址**:`/siview/core/device/{deviceId}/attribute/update`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "id": "",
  "attrKey": "",
  "name": "",
  "dataType": 0,
  "unit": "",
  "source": 0,
  "sort": 0,
  "inherit": true
}
```

**请求参数**:

| 参数名称             | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型          | schema            |
| -------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ----------------- | ----------------- |
| deviceId             | 设备ID                                                                                | path     | true     | integer(int64)    |                   |
| deviceAttributeVO    | 设备属性（含继承）                                                                    | body     | true     | DeviceAttributeVO | DeviceAttributeVO |
| &emsp;&emsp;id       | 设备属性ID（null 表示继承自产品）                                                     |          | false    | string            |                   |
| &emsp;&emsp;attrKey  | 属性标识                                                                              |          | true     | string            |                   |
| &emsp;&emsp;name     | 显示名称                                                                              |          | true     | string            |                   |
| &emsp;&emsp;dataType | 数据类型                                                                              |          | true     | integer(int32)    |                   |
| &emsp;&emsp;unit     | 单位                                                                                  |          | false    | string            |                   |
| &emsp;&emsp;source   | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)    |                   |
| &emsp;&emsp;sort     | 排序                                                                                  |          | false    | integer(int32)    |                   |
| &emsp;&emsp;inherit  | 是否继承自产品（true=只读, false=设备自己的）                                         |          | false    | boolean           |                   |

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

## 新增设备属性

**接口地址**:`/siview/core/device/{deviceId}/attribute/insert`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
{
  "id": "",
  "attrKey": "",
  "name": "",
  "dataType": 0,
  "unit": "",
  "source": 0,
  "sort": 0,
  "inherit": true
}
```

**请求参数**:

| 参数名称             | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型          | schema            |
| -------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ----------------- | ----------------- |
| deviceId             | 设备ID                                                                                | path     | true     | integer(int64)    |                   |
| deviceAttributeVO    | 设备属性（含继承）                                                                    | body     | true     | DeviceAttributeVO | DeviceAttributeVO |
| &emsp;&emsp;id       | 设备属性ID（null 表示继承自产品）                                                     |          | false    | string            |                   |
| &emsp;&emsp;attrKey  | 属性标识                                                                              |          | true     | string            |                   |
| &emsp;&emsp;name     | 显示名称                                                                              |          | true     | string            |                   |
| &emsp;&emsp;dataType | 数据类型                                                                              |          | true     | integer(int32)    |                   |
| &emsp;&emsp;unit     | 单位                                                                                  |          | false    | string            |                   |
| &emsp;&emsp;source   | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)    |                   |
| &emsp;&emsp;sort     | 排序                                                                                  |          | false    | integer(int32)    |                   |
| &emsp;&emsp;inherit  | 是否继承自产品（true=只读, false=设备自己的）                                         |          | false    | boolean           |                   |

**响应状态**:

| 状态码 | 说明 | schema             |
| ------ | ---- | ------------------ |
| 200    | OK   | RDeviceAttributeVO |

**响应参数**:

| 参数名称             | 参数说明                                                                              | 类型              | schema            |
| -------------------- | ------------------------------------------------------------------------------------- | ----------------- | ----------------- |
| code                 |                                                                                       | string            |                   |
| msg                  |                                                                                       | string            |                   |
| data                 |                                                                                       | DeviceAttributeVO | DeviceAttributeVO |
| &emsp;&emsp;id       | 设备属性ID（null 表示继承自产品）                                                     | string            |                   |
| &emsp;&emsp;attrKey  | 属性标识                                                                              | string            |                   |
| &emsp;&emsp;name     | 显示名称                                                                              | string            |                   |
| &emsp;&emsp;dataType | 数据类型                                                                              | integer(int32)    |                   |
| &emsp;&emsp;unit     | 单位                                                                                  | string            |                   |
| &emsp;&emsp;source   | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)    |                   |
| &emsp;&emsp;sort     | 排序                                                                                  | integer(int32)    |                   |
| &emsp;&emsp;inherit  | 是否继承自产品（true=只读, false=设备自己的）                                         | boolean           |                   |
| success              |                                                                                       | boolean           |                   |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"id": "",
		"attrKey": "",
		"name": "",
		"dataType": 0,
		"unit": "",
		"source": 0,
		"sort": 0,
		"inherit": true
	},
	"success": true
}
```

## 批量删除设备属性

**接口地址**:`/siview/core/device/{deviceId}/attribute/delete`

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
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| strings  | string   | body     | true     | array          |        |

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

## 删除设备属性

**接口地址**:`/siview/core/device/{deviceId}/attribute/delete/{attrKey}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| attrKey  | 属性标识 | path     | true     | string         |        |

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

## 设备属性合并视图（设备自有 inherit=false + 产品继承 inherit=true）

**接口地址**:`/siview/core/device/{deviceId}/attribute/merged`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema                      |
| ------ | ---- | --------------------------- |
| 200    | OK   | RMapStringDeviceAttributeVO |

**响应参数**:

| 参数名称             | 参数说明                                                                              | 类型              | schema            |
| -------------------- | ------------------------------------------------------------------------------------- | ----------------- | ----------------- |
| code                 |                                                                                       | string            |                   |
| msg                  |                                                                                       | string            |                   |
| data                 |                                                                                       | DeviceAttributeVO | DeviceAttributeVO |
| &emsp;&emsp;id       | 设备属性ID（null 表示继承自产品）                                                     | string            |                   |
| &emsp;&emsp;attrKey  | 属性标识                                                                              | string            |                   |
| &emsp;&emsp;name     | 显示名称                                                                              | string            |                   |
| &emsp;&emsp;dataType | 数据类型                                                                              | integer(int32)    |                   |
| &emsp;&emsp;unit     | 单位                                                                                  | string            |                   |
| &emsp;&emsp;source   | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)    |                   |
| &emsp;&emsp;sort     | 排序                                                                                  | integer(int32)    |                   |
| &emsp;&emsp;inherit  | 是否继承自产品（true=只读, false=设备自己的）                                         | boolean           |                   |
| success              |                                                                                       | boolean           |                   |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"additionalProperties1": {
			"id": "",
			"attrKey": "",
			"name": "",
			"dataType": 0,
			"unit": "",
			"source": 0,
			"sort": 0,
			"inherit": true
		}
	},
	"success": true
}
```

## 设备属性列表

**接口地址**:`/siview/core/device/{deviceId}/attribute/list`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema                 |
| ------ | ---- | ---------------------- |
| 200    | OK   | RListDeviceAttributeVO |

**响应参数**:

| 参数名称             | 参数说明                                                                              | 类型           | schema            |
| -------------------- | ------------------------------------------------------------------------------------- | -------------- | ----------------- |
| code                 |                                                                                       | string         |                   |
| msg                  |                                                                                       | string         |                   |
| data                 |                                                                                       | array          | DeviceAttributeVO |
| &emsp;&emsp;id       | 设备属性ID（null 表示继承自产品）                                                     | string         |                   |
| &emsp;&emsp;attrKey  | 属性标识                                                                              | string         |                   |
| &emsp;&emsp;name     | 显示名称                                                                              | string         |                   |
| &emsp;&emsp;dataType | 数据类型                                                                              | integer(int32) |                   |
| &emsp;&emsp;unit     | 单位                                                                                  | string         |                   |
| &emsp;&emsp;source   | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32) |                   |
| &emsp;&emsp;sort     | 排序                                                                                  | integer(int32) |                   |
| &emsp;&emsp;inherit  | 是否继承自产品（true=只读, false=设备自己的）                                         | boolean        |                   |
| success              |                                                                                       | boolean        |                   |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": [
		{
			"id": "",
			"attrKey": "",
			"name": "",
			"dataType": 0,
			"unit": "",
			"source": 0,
			"sort": 0,
			"inherit": true
		}
	],
	"success": true
}
```

## 设备属性详情

**接口地址**:`/siview/core/device/{deviceId}/attribute/detail/{attrKey}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| deviceId | 设备ID   | path     | true     | integer(int64) |        |
| attrKey  | 属性标识 | path     | true     | string         |        |

**响应状态**:

| 状态码 | 说明 | schema             |
| ------ | ---- | ------------------ |
| 200    | OK   | RDeviceAttributeVO |

**响应参数**:

| 参数名称             | 参数说明                                                                              | 类型              | schema            |
| -------------------- | ------------------------------------------------------------------------------------- | ----------------- | ----------------- |
| code                 |                                                                                       | string            |                   |
| msg                  |                                                                                       | string            |                   |
| data                 |                                                                                       | DeviceAttributeVO | DeviceAttributeVO |
| &emsp;&emsp;id       | 设备属性ID（null 表示继承自产品）                                                     | string            |                   |
| &emsp;&emsp;attrKey  | 属性标识                                                                              | string            |                   |
| &emsp;&emsp;name     | 显示名称                                                                              | string            |                   |
| &emsp;&emsp;dataType | 数据类型                                                                              | integer(int32)    |                   |
| &emsp;&emsp;unit     | 单位                                                                                  | string            |                   |
| &emsp;&emsp;source   | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)    |                   |
| &emsp;&emsp;sort     | 排序                                                                                  | integer(int32)    |                   |
| &emsp;&emsp;inherit  | 是否继承自产品（true=只读, false=设备自己的）                                         | boolean           |                   |
| success              |                                                                                       | boolean           |                   |

**响应示例**:

```javascript
{
	"code": "",
	"msg": "",
	"data": {
		"id": "",
		"attrKey": "",
		"name": "",
		"dataType": 0,
		"unit": "",
		"source": 0,
		"sort": 0,
		"inherit": true
	},
	"success": true
}
```

# 设备管理

## 修改设备

**接口地址**:`/siview/core/device/update`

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
  "productId": 0,
  "product": {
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
    "productTypeId": 0,
    "productType": {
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
      "description": "",
      "version": 0,
      "children": [
        {}
      ],
      "parent": {},
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "sort": 0
        }
      }
    },
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "typeVersion": 0,
        "sort": 0
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {}
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {}
      }
    }
  },
  "deviceType": 0,
  "parentId": 0,
  "parent": {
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
    "productId": 0,
    "product": "",
    "deviceType": 0,
    "parentId": 0,
    "parent": "",
    "children": [],
    "childIds": [],
    "nodeId": 0,
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "sort": 0,
        "inherit": true
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {},
        "inherit": true
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {},
        "inherit": true
      }
    }
  },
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
      "productId": 0,
      "product": "",
      "deviceType": 0,
      "parentId": 0,
      "parent": "",
      "children": [],
      "childIds": [],
      "nodeId": 0,
      "description": "",
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "source": 0,
          "sort": 0,
          "inherit": true
        }
      },
      "commands": {
        "additionalProperties1": {
          "id": "",
          "cmdKey": "",
          "name": "",
          "sort": 0,
          "inputParams": {},
          "outputParams": {},
          "inherit": true
        }
      },
      "events": {
        "additionalProperties1": {
          "id": "",
          "eventKey": "",
          "name": "",
          "sort": 0,
          "eventType": 0,
          "params": {},
          "inherit": true
        }
      }
    }
  ],
  "childIds": [],
  "nodeId": 0,
  "description": "",
  "attributes": {
    "additionalProperties1": {
      "id": "",
      "attrKey": "",
      "name": "",
      "dataType": 0,
      "unit": "",
      "source": 0,
      "sort": 0,
      "inherit": true
    }
  },
  "commands": {
    "additionalProperties1": {
      "id": "",
      "cmdKey": "",
      "name": "",
      "sort": 0,
      "inputParams": {},
      "outputParams": {},
      "inherit": true
    }
  },
  "events": {
    "additionalProperties1": {
      "id": "",
      "eventKey": "",
      "name": "",
      "sort": 0,
      "eventType": 0,
      "params": {},
      "inherit": true
    }
  }
}
```

**请求参数**:

| 参数名称                                                    | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型               | schema                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ---------------------- | ---------------------- |
| deviceVO                                                    | 设备信息                                                                              | body     | true     | DeviceVO               | DeviceVO               |
| &emsp;&emsp;status                                          | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;remark                                          | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;sort                                            | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;createTime                                      | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateTime                                      | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;createBy                                        | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;updateBy                                        | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;createUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;id                                              | 设备ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;name                                            | 设备名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;productId                                       | 来源产品ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;product                                         |                                                                                       |          | false    | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            |          | false    | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               |          | false    | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               |          | false    | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                |          | false    | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              |          | false    | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;parentId                                        | 父设备ID                                                                              |          | false    | integer(int64)         |                        |
| &emsp;&emsp;parent                                          |                                                                                       |          | false    | DeviceVO               | DeviceVO               |
| &emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  |          | false    | array                  | DeviceVO               |
| &emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            |          | false    | array                  | integer(int64)         |
| &emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        |          | false    | integer(int64)         |                        |
| &emsp;&emsp;description                                     | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   |          | false    | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         |          | false    | boolean                |                        |
| &emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    |          | false    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |
| &emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  |          | false    | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |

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

## 设备树（全量条件树）

**接口地址**:`/siview/core/device/tree`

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
  "productId": 0,
  "product": {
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
    "productTypeId": 0,
    "productType": {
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
      "description": "",
      "version": 0,
      "children": [
        {}
      ],
      "parent": {},
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "sort": 0
        }
      }
    },
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "typeVersion": 0,
        "sort": 0
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {}
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {}
      }
    }
  },
  "deviceType": 0,
  "parentId": 0,
  "parent": {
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
    "productId": 0,
    "product": "",
    "deviceType": 0,
    "parentId": 0,
    "parent": "",
    "children": [],
    "childIds": [],
    "nodeId": 0,
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "sort": 0,
        "inherit": true
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {},
        "inherit": true
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {},
        "inherit": true
      }
    }
  },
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
      "productId": 0,
      "product": "",
      "deviceType": 0,
      "parentId": 0,
      "parent": "",
      "children": [],
      "childIds": [],
      "nodeId": 0,
      "description": "",
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "source": 0,
          "sort": 0,
          "inherit": true
        }
      },
      "commands": {
        "additionalProperties1": {
          "id": "",
          "cmdKey": "",
          "name": "",
          "sort": 0,
          "inputParams": {},
          "outputParams": {},
          "inherit": true
        }
      },
      "events": {
        "additionalProperties1": {
          "id": "",
          "eventKey": "",
          "name": "",
          "sort": 0,
          "eventType": 0,
          "params": {},
          "inherit": true
        }
      }
    }
  ],
  "childIds": [],
  "nodeId": 0,
  "description": "",
  "attributes": {
    "additionalProperties1": {
      "id": "",
      "attrKey": "",
      "name": "",
      "dataType": 0,
      "unit": "",
      "source": 0,
      "sort": 0,
      "inherit": true
    }
  },
  "commands": {
    "additionalProperties1": {
      "id": "",
      "cmdKey": "",
      "name": "",
      "sort": 0,
      "inputParams": {},
      "outputParams": {},
      "inherit": true
    }
  },
  "events": {
    "additionalProperties1": {
      "id": "",
      "eventKey": "",
      "name": "",
      "sort": 0,
      "eventType": 0,
      "params": {},
      "inherit": true
    }
  }
}
```

**请求参数**:

| 参数名称                                                    | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型               | schema                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ---------------------- | ---------------------- |
| deviceVO                                                    | 设备信息                                                                              | body     | true     | DeviceVO               | DeviceVO               |
| &emsp;&emsp;status                                          | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;remark                                          | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;sort                                            | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;createTime                                      | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateTime                                      | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;createBy                                        | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;updateBy                                        | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;createUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;id                                              | 设备ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;name                                            | 设备名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;productId                                       | 来源产品ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;product                                         |                                                                                       |          | false    | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            |          | false    | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               |          | false    | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               |          | false    | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                |          | false    | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              |          | false    | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;parentId                                        | 父设备ID                                                                              |          | false    | integer(int64)         |                        |
| &emsp;&emsp;parent                                          |                                                                                       |          | false    | DeviceVO               | DeviceVO               |
| &emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  |          | false    | array                  | DeviceVO               |
| &emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            |          | false    | array                  | integer(int64)         |
| &emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        |          | false    | integer(int64)         |                        |
| &emsp;&emsp;description                                     | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   |          | false    | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         |          | false    | boolean                |                        |
| &emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    |          | false    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |
| &emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  |          | false    | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |

**响应状态**:

| 状态码 | 说明 | schema        |
| ------ | ---- | ------------- |
| 200    | OK   | RListDeviceVO |

**响应参数**:

| 参数名称                                                    | 参数说明                                                                              | 类型                   | schema                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------- | ---------------------- |
| code                                                        |                                                                                       | string                 |                        |
| msg                                                         |                                                                                       | string                 |                        |
| data                                                        |                                                                                       | array                  | DeviceVO               |
| &emsp;&emsp;status                                          | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;remark                                          | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;sort                                            | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;createTime                                      | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;updateTime                                      | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;createBy                                        | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;updateBy                                        | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;createUser                                      |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;updateUser                                      |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;id                                              | 设备ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;name                                            | 设备名称                                                                              | string                 |                        |
| &emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;productId                                       | 来源产品ID                                                                            | integer(int64)         |                        |
| &emsp;&emsp;product                                         |                                                                                       | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    | integer(int32)         |                        |
| &emsp;&emsp;parentId                                        | 父设备ID                                                                              | integer(int64)         |                        |
| &emsp;&emsp;parent                                          |                                                                                       | DeviceVO               | DeviceVO               |
| &emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  | array                  | DeviceVO               |
| &emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            | array                  | integer(int64)         |
| &emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        | integer(int64)         |                        |
| &emsp;&emsp;description                                     | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         | boolean                |                        |
| &emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        | boolean                |                        |
| &emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        | boolean                |                        |
| success                                                     |                                                                                       | boolean                |                        |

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
			"productId": 0,
			"product": "",
			"deviceType": 0,
			"parentId": 0,
			"parent": "",
			"children": [],
			"childIds": [],
			"nodeId": 0,
			"description": "",
			"attributes": {
				"additionalProperties1": {
					"id": "",
					"attrKey": "",
					"name": "",
					"dataType": 0,
					"unit": "",
					"source": 0,
					"sort": 0,
					"inherit": true
				}
			},
			"commands": {
				"additionalProperties1": {
					"id": "",
					"cmdKey": "",
					"name": "",
					"sort": 0,
					"inputParams": {},
					"outputParams": {},
					"inherit": true
				}
			},
			"events": {
				"additionalProperties1": {
					"id": "",
					"eventKey": "",
					"name": "",
					"sort": 0,
					"eventType": 0,
					"params": {},
					"inherit": true
				}
			}
		}
	],
	"success": true
}
```

## 设备树（分页根级树，按 root 分页）

**接口地址**:`/siview/core/device/tree/page`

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
  "productId": 0,
  "product": {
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
    "productTypeId": 0,
    "productType": {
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
      "description": "",
      "version": 0,
      "children": [
        {}
      ],
      "parent": {},
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "sort": 0
        }
      }
    },
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "typeVersion": 0,
        "sort": 0
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {}
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {}
      }
    }
  },
  "deviceType": 0,
  "parentId": 0,
  "parent": {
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
    "productId": 0,
    "product": "",
    "deviceType": 0,
    "parentId": 0,
    "parent": "",
    "children": [],
    "childIds": [],
    "nodeId": 0,
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "sort": 0,
        "inherit": true
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {},
        "inherit": true
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {},
        "inherit": true
      }
    }
  },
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
      "productId": 0,
      "product": "",
      "deviceType": 0,
      "parentId": 0,
      "parent": "",
      "children": [],
      "childIds": [],
      "nodeId": 0,
      "description": "",
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "source": 0,
          "sort": 0,
          "inherit": true
        }
      },
      "commands": {
        "additionalProperties1": {
          "id": "",
          "cmdKey": "",
          "name": "",
          "sort": 0,
          "inputParams": {},
          "outputParams": {},
          "inherit": true
        }
      },
      "events": {
        "additionalProperties1": {
          "id": "",
          "eventKey": "",
          "name": "",
          "sort": 0,
          "eventType": 0,
          "params": {},
          "inherit": true
        }
      }
    }
  ],
  "childIds": [],
  "nodeId": 0,
  "description": "",
  "attributes": {
    "additionalProperties1": {
      "id": "",
      "attrKey": "",
      "name": "",
      "dataType": 0,
      "unit": "",
      "source": 0,
      "sort": 0,
      "inherit": true
    }
  },
  "commands": {
    "additionalProperties1": {
      "id": "",
      "cmdKey": "",
      "name": "",
      "sort": 0,
      "inputParams": {},
      "outputParams": {},
      "inherit": true
    }
  },
  "events": {
    "additionalProperties1": {
      "id": "",
      "eventKey": "",
      "name": "",
      "sort": 0,
      "eventType": 0,
      "params": {},
      "inherit": true
    }
  }
}
```

**请求参数**:

| 参数名称                                                    | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型               | schema                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ---------------------- | ---------------------- |
| deviceVO                                                    | 设备信息                                                                              | body     | true     | DeviceVO               | DeviceVO               |
| &emsp;&emsp;status                                          | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;remark                                          | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;sort                                            | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;createTime                                      | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateTime                                      | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;createBy                                        | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;updateBy                                        | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;createUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;id                                              | 设备ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;name                                            | 设备名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;productId                                       | 来源产品ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;product                                         |                                                                                       |          | false    | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            |          | false    | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               |          | false    | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               |          | false    | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                |          | false    | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              |          | false    | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;parentId                                        | 父设备ID                                                                              |          | false    | integer(int64)         |                        |
| &emsp;&emsp;parent                                          |                                                                                       |          | false    | DeviceVO               | DeviceVO               |
| &emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  |          | false    | array                  | DeviceVO               |
| &emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            |          | false    | array                  | integer(int64)         |
| &emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        |          | false    | integer(int64)         |                        |
| &emsp;&emsp;description                                     | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   |          | false    | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         |          | false    | boolean                |                        |
| &emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    |          | false    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |
| &emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  |          | false    | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |

**响应状态**:

| 状态码 | 说明 | schema            |
| ------ | ---- | ----------------- |
| 200    | OK   | RPageInfoDeviceVO |

**响应参数**:

| 参数名称                                                                | 参数说明                                                                              | 类型                   | schema                 |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------- | ---------------------- |
| code                                                                    |                                                                                       | string                 |                        |
| msg                                                                     |                                                                                       | string                 |                        |
| data                                                                    |                                                                                       | PageInfoDeviceVO       | PageInfoDeviceVO       |
| &emsp;&emsp;total                                                       |                                                                                       | integer(int64)         |                        |
| &emsp;&emsp;list                                                        |                                                                                       | array                  | DeviceVO               |
| &emsp;&emsp;&emsp;&emsp;status                                          | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                                          | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                            | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                                      | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                                      | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                                        | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                                        | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                                      |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                                      |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                              | 设备ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                            | 设备名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productId                                       | 来源产品ID                                                                            | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;product                                         |                                                                                       | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;parentId                                        | 父设备ID                                                                              | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;parent                                          |                                                                                       | DeviceVO               | DeviceVO               |
| &emsp;&emsp;&emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  | array                  | DeviceVO               |
| &emsp;&emsp;&emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            | array                  | integer                |
| &emsp;&emsp;&emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                                     | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         | boolean                |                        |
| &emsp;&emsp;&emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        | boolean                |                        |
| &emsp;&emsp;&emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        | boolean                |                        |
| &emsp;&emsp;pageNum                                                     |                                                                                       | integer(int32)         |                        |
| &emsp;&emsp;pageSize                                                    |                                                                                       | integer(int32)         |                        |
| &emsp;&emsp;size                                                        |                                                                                       | integer(int32)         |                        |
| &emsp;&emsp;startRow                                                    |                                                                                       | integer(int64)         |                        |
| &emsp;&emsp;endRow                                                      |                                                                                       | integer(int64)         |                        |
| &emsp;&emsp;pages                                                       |                                                                                       | integer(int32)         |                        |
| &emsp;&emsp;prePage                                                     |                                                                                       | integer(int32)         |                        |
| &emsp;&emsp;nextPage                                                    |                                                                                       | integer(int32)         |                        |
| &emsp;&emsp;isFirstPage                                                 |                                                                                       | boolean                |                        |
| &emsp;&emsp;isLastPage                                                  |                                                                                       | boolean                |                        |
| &emsp;&emsp;hasPreviousPage                                             |                                                                                       | boolean                |                        |
| &emsp;&emsp;hasNextPage                                                 |                                                                                       | boolean                |                        |
| &emsp;&emsp;navigatePages                                               |                                                                                       | integer(int32)         |                        |
| &emsp;&emsp;navigatepageNums                                            |                                                                                       | array                  | integer(int32)         |
| &emsp;&emsp;navigateFirstPage                                           |                                                                                       | integer(int32)         |                        |
| &emsp;&emsp;navigateLastPage                                            |                                                                                       | integer(int32)         |                        |
| success                                                                 |                                                                                       | boolean                |                        |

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
				"createUser": "",
				"updateUser": "",
				"id": 0,
				"name": "",
				"sign": "",
				"productId": 0,
				"product": "",
				"deviceType": 0,
				"parentId": 0,
				"parent": "",
				"children": [],
				"childIds": [],
				"nodeId": 0,
				"description": "",
				"attributes": {
					"additionalProperties1": {
						"id": "",
						"attrKey": "",
						"name": "",
						"dataType": 0,
						"unit": "",
						"source": 0,
						"sort": 0,
						"inherit": true
					}
				},
				"commands": {
					"additionalProperties1": {
						"id": "",
						"cmdKey": "",
						"name": "",
						"sort": 0,
						"inputParams": {},
						"outputParams": {},
						"inherit": true
					}
				},
				"events": {
					"additionalProperties1": {
						"id": "",
						"eventKey": "",
						"name": "",
						"sort": 0,
						"eventType": 0,
						"params": {},
						"inherit": true
					}
				}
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

## 设备列表

**接口地址**:`/siview/core/device/list`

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
  "productId": 0,
  "product": {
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
    "productTypeId": 0,
    "productType": {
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
      "description": "",
      "version": 0,
      "children": [
        {}
      ],
      "parent": {},
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "sort": 0
        }
      }
    },
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "typeVersion": 0,
        "sort": 0
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {}
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {}
      }
    }
  },
  "deviceType": 0,
  "parentId": 0,
  "parent": {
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
    "productId": 0,
    "product": "",
    "deviceType": 0,
    "parentId": 0,
    "parent": "",
    "children": [],
    "childIds": [],
    "nodeId": 0,
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "sort": 0,
        "inherit": true
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {},
        "inherit": true
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {},
        "inherit": true
      }
    }
  },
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
      "productId": 0,
      "product": "",
      "deviceType": 0,
      "parentId": 0,
      "parent": "",
      "children": [],
      "childIds": [],
      "nodeId": 0,
      "description": "",
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "source": 0,
          "sort": 0,
          "inherit": true
        }
      },
      "commands": {
        "additionalProperties1": {
          "id": "",
          "cmdKey": "",
          "name": "",
          "sort": 0,
          "inputParams": {},
          "outputParams": {},
          "inherit": true
        }
      },
      "events": {
        "additionalProperties1": {
          "id": "",
          "eventKey": "",
          "name": "",
          "sort": 0,
          "eventType": 0,
          "params": {},
          "inherit": true
        }
      }
    }
  ],
  "childIds": [],
  "nodeId": 0,
  "description": "",
  "attributes": {
    "additionalProperties1": {
      "id": "",
      "attrKey": "",
      "name": "",
      "dataType": 0,
      "unit": "",
      "source": 0,
      "sort": 0,
      "inherit": true
    }
  },
  "commands": {
    "additionalProperties1": {
      "id": "",
      "cmdKey": "",
      "name": "",
      "sort": 0,
      "inputParams": {},
      "outputParams": {},
      "inherit": true
    }
  },
  "events": {
    "additionalProperties1": {
      "id": "",
      "eventKey": "",
      "name": "",
      "sort": 0,
      "eventType": 0,
      "params": {},
      "inherit": true
    }
  }
}
```

**请求参数**:

| 参数名称                                                    | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型               | schema                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ---------------------- | ---------------------- |
| deviceVO                                                    | 设备信息                                                                              | body     | true     | DeviceVO               | DeviceVO               |
| &emsp;&emsp;status                                          | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;remark                                          | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;sort                                            | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;createTime                                      | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateTime                                      | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;createBy                                        | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;updateBy                                        | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;createUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;id                                              | 设备ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;name                                            | 设备名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;productId                                       | 来源产品ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;product                                         |                                                                                       |          | false    | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            |          | false    | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               |          | false    | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               |          | false    | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                |          | false    | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              |          | false    | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;parentId                                        | 父设备ID                                                                              |          | false    | integer(int64)         |                        |
| &emsp;&emsp;parent                                          |                                                                                       |          | false    | DeviceVO               | DeviceVO               |
| &emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  |          | false    | array                  | DeviceVO               |
| &emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            |          | false    | array                  | integer(int64)         |
| &emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        |          | false    | integer(int64)         |                        |
| &emsp;&emsp;description                                     | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   |          | false    | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         |          | false    | boolean                |                        |
| &emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    |          | false    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |
| &emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  |          | false    | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |

**响应状态**:

| 状态码 | 说明 | schema        |
| ------ | ---- | ------------- |
| 200    | OK   | RListDeviceVO |

**响应参数**:

| 参数名称                                                    | 参数说明                                                                              | 类型                   | schema                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------- | ---------------------- |
| code                                                        |                                                                                       | string                 |                        |
| msg                                                         |                                                                                       | string                 |                        |
| data                                                        |                                                                                       | array                  | DeviceVO               |
| &emsp;&emsp;status                                          | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;remark                                          | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;sort                                            | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;createTime                                      | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;updateTime                                      | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;createBy                                        | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;updateBy                                        | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;createUser                                      |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;updateUser                                      |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;id                                              | 设备ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;name                                            | 设备名称                                                                              | string                 |                        |
| &emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;productId                                       | 来源产品ID                                                                            | integer(int64)         |                        |
| &emsp;&emsp;product                                         |                                                                                       | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    | integer(int32)         |                        |
| &emsp;&emsp;parentId                                        | 父设备ID                                                                              | integer(int64)         |                        |
| &emsp;&emsp;parent                                          |                                                                                       | DeviceVO               | DeviceVO               |
| &emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  | array                  | DeviceVO               |
| &emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            | array                  | integer(int64)         |
| &emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        | integer(int64)         |                        |
| &emsp;&emsp;description                                     | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         | boolean                |                        |
| &emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        | boolean                |                        |
| &emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        | boolean                |                        |
| success                                                     |                                                                                       | boolean                |                        |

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
			"productId": 0,
			"product": "",
			"deviceType": 0,
			"parentId": 0,
			"parent": "",
			"children": [],
			"childIds": [],
			"nodeId": 0,
			"description": "",
			"attributes": {
				"additionalProperties1": {
					"id": "",
					"attrKey": "",
					"name": "",
					"dataType": 0,
					"unit": "",
					"source": 0,
					"sort": 0,
					"inherit": true
				}
			},
			"commands": {
				"additionalProperties1": {
					"id": "",
					"cmdKey": "",
					"name": "",
					"sort": 0,
					"inputParams": {},
					"outputParams": {},
					"inherit": true
				}
			},
			"events": {
				"additionalProperties1": {
					"id": "",
					"eventKey": "",
					"name": "",
					"sort": 0,
					"eventType": 0,
					"params": {},
					"inherit": true
				}
			}
		}
	],
	"success": true
}
```

## 新增设备

**接口地址**:`/siview/core/device/insert`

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
  "productId": 0,
  "product": {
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
    "productTypeId": 0,
    "productType": {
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
      "description": "",
      "version": 0,
      "children": [
        {}
      ],
      "parent": {},
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "sort": 0
        }
      }
    },
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "typeVersion": 0,
        "sort": 0
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {}
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {}
      }
    }
  },
  "deviceType": 0,
  "parentId": 0,
  "parent": {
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
    "productId": 0,
    "product": "",
    "deviceType": 0,
    "parentId": 0,
    "parent": "",
    "children": [],
    "childIds": [],
    "nodeId": 0,
    "description": "",
    "attributes": {
      "additionalProperties1": {
        "id": "",
        "attrKey": "",
        "name": "",
        "dataType": 0,
        "unit": "",
        "source": 0,
        "sort": 0,
        "inherit": true
      }
    },
    "commands": {
      "additionalProperties1": {
        "id": "",
        "cmdKey": "",
        "name": "",
        "sort": 0,
        "inputParams": {},
        "outputParams": {},
        "inherit": true
      }
    },
    "events": {
      "additionalProperties1": {
        "id": "",
        "eventKey": "",
        "name": "",
        "sort": 0,
        "eventType": 0,
        "params": {},
        "inherit": true
      }
    }
  },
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
      "productId": 0,
      "product": "",
      "deviceType": 0,
      "parentId": 0,
      "parent": "",
      "children": [],
      "childIds": [],
      "nodeId": 0,
      "description": "",
      "attributes": {
        "additionalProperties1": {
          "id": "",
          "attrKey": "",
          "name": "",
          "dataType": 0,
          "unit": "",
          "source": 0,
          "sort": 0,
          "inherit": true
        }
      },
      "commands": {
        "additionalProperties1": {
          "id": "",
          "cmdKey": "",
          "name": "",
          "sort": 0,
          "inputParams": {},
          "outputParams": {},
          "inherit": true
        }
      },
      "events": {
        "additionalProperties1": {
          "id": "",
          "eventKey": "",
          "name": "",
          "sort": 0,
          "eventType": 0,
          "params": {},
          "inherit": true
        }
      }
    }
  ],
  "childIds": [],
  "nodeId": 0,
  "description": "",
  "attributes": {
    "additionalProperties1": {
      "id": "",
      "attrKey": "",
      "name": "",
      "dataType": 0,
      "unit": "",
      "source": 0,
      "sort": 0,
      "inherit": true
    }
  },
  "commands": {
    "additionalProperties1": {
      "id": "",
      "cmdKey": "",
      "name": "",
      "sort": 0,
      "inputParams": {},
      "outputParams": {},
      "inherit": true
    }
  },
  "events": {
    "additionalProperties1": {
      "id": "",
      "eventKey": "",
      "name": "",
      "sort": 0,
      "eventType": 0,
      "params": {},
      "inherit": true
    }
  }
}
```

**请求参数**:

| 参数名称                                                    | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型               | schema                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ---------------------- | ---------------------- |
| deviceVO                                                    | 设备信息                                                                              | body     | true     | DeviceVO               | DeviceVO               |
| &emsp;&emsp;status                                          | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;remark                                          | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;sort                                            | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;createTime                                      | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateTime                                      | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;createBy                                        | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;updateBy                                        | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;createUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;updateUser                                      |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;id                                              | 设备ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;name                                            | 设备名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;productId                                       | 来源产品ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;product                                         |                                                                                       |          | false    | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       |          | false    | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              |          | false    | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            |          | true     | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                |          | false    | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            |          | false    | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       |          | false    | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               |          | false    | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               |          | false    | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                |          | false    | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              |          | false    | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    |          | false    | integer(int32)         |                        |
| &emsp;&emsp;parentId                                        | 父设备ID                                                                              |          | false    | integer(int64)         |                        |
| &emsp;&emsp;parent                                          |                                                                                       |          | false    | DeviceVO               | DeviceVO               |
| &emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  |          | false    | array                  | DeviceVO               |
| &emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            |          | false    | array                  | integer(int64)         |
| &emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        |          | false    | integer(int64)         |                        |
| &emsp;&emsp;description                                     | 描述                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   |          | false    | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              |          | true     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         |          | false    | boolean                |                        |
| &emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    |          | false    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |
| &emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  |          | false    | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            |          | false    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              |          | true     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              |          | false    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        |          | false    | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        |          | false    | boolean                |                        |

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

## 删除设备

**接口地址**:`/siview/core/device/delete/{id}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| id       | 设备ID   | path     | true     | integer(int64) |        |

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

## 设备详情（含设备自有物模型；继承合并视图走 -device-{id}-model）

**接口地址**:`/siview/core/device/detail/{id}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| -------- | -------- | -------- | -------- | -------------- | ------ |
| id       | 设备ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema    |
| ------ | ---- | --------- |
| 200    | OK   | RDeviceVO |

**响应参数**:

| 参数名称                                                    | 参数说明                                                                              | 类型                   | schema                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------- | ---------------------- |
| code                                                        |                                                                                       | string                 |                        |
| msg                                                         |                                                                                       | string                 |                        |
| data                                                        |                                                                                       | DeviceVO               | DeviceVO               |
| &emsp;&emsp;status                                          | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;remark                                          | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;sort                                            | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;createTime                                      | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;updateTime                                      | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;createBy                                        | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;updateBy                                        | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;createUser                                      |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;updateUser                                      |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;id                                  | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;deptId                              | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;userName                            | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;nickName                            | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;userType                            | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;email                               | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;phoneNumber                         | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sex                                 | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;id                                              | 设备ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;name                                            | 设备名称                                                                              | string                 |                        |
| &emsp;&emsp;sign                                            | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;productId                                       | 来源产品ID                                                                            | integer(int64)         |                        |
| &emsp;&emsp;product                                         |                                                                                       | ProductVO              | ProductVO              |
| &emsp;&emsp;&emsp;&emsp;status                              | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;remark                              | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;createTime                          | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateTime                          | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;createBy                            | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;updateBy                            | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;createUser                          |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;updateUser                          |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId                  | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName                | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName                | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType                | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email                   | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber             | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex                     | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 产品ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 产品名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sign                                | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;productTypeId                       | 来源产品类型ID                                                                        | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;productType                         |                                                                                       | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createUser              |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                       | SysUserDTO             | SysUserDTO             |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                              | string(date-time)      |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 产品类型ID                                                                            | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 类型名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sign                    | 业务标识(不可修改)                                                                    | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parentId                | 父级ID                                                                                | integer(int64)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;description             | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;version                 | 版本号（属性变更递增，Product 深拷贝基准）                                            | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;children                | 子类型列表                                                                            | array                  | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;parent                  |                                                                                       | ProductTypeVO          | ProductTypeVO          |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attributes              | 属性列表（key=attrKey）                                                               | ProductTypeAttributeVO | ProductTypeAttributeVO |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 属性ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey     | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name        | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit        | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;description                         | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attributes                          | 属性列表（key=attrKey）                                                               | ProductAttributeVO     | ProductAttributeVO     |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 属性ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;attrKey                 | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;dataType                | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;source                  | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;typeVersion             | 深拷贝时的产品类型版本                                                                | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;commands                            | 指令列表（key=cmdKey）                                                                | ProductCommandVO       | ProductCommandVO       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 指令ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;cmdKey                  | 指令标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;inputParams             | 输入参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;outputParams            | 输出参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;events                              | 事件列表（key=eventKey）                                                              | ProductEventVO         | ProductEventVO         |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id                      | 事件ID                                                                                | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventKey                | 事件标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort                    | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;eventType               | 事件类型(0-INFO 1-WARNING 2-ERROR)                                                    | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;params                  | 事件参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;deviceType                                      | 设备类型(0-DIRECT 1-GATEWAY 2-SUB)                                                    | integer(int32)         |                        |
| &emsp;&emsp;parentId                                        | 父设备ID                                                                              | integer(int64)         |                        |
| &emsp;&emsp;parent                                          |                                                                                       | DeviceVO               | DeviceVO               |
| &emsp;&emsp;children                                        | 子设备列表（网关设备下的一级子设备）                                                  | array                  | DeviceVO               |
| &emsp;&emsp;childIds                                        | 子设备ID列表（缓存注入 children 的数据源）                                            | array                  | integer(int64)         |
| &emsp;&emsp;nodeId                                          | 所属项目节点ID                                                                        | integer(int64)         |                        |
| &emsp;&emsp;description                                     | 描述                                                                                  | string                 |                        |
| &emsp;&emsp;attributes                                      | 设备全部属性（含继承，key=attrKey）                                                   | DeviceAttributeVO      | DeviceAttributeVO      |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备属性ID（null 表示继承自产品）                                                     | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;attrKey                             | 属性标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;dataType                            | 数据类型                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;unit                                | 单位                                                                                  | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;source                              | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品（true=只读, false=设备自己的）                                         | boolean                |                        |
| &emsp;&emsp;commands                                        | 设备全部指令（含继承，key=cmdKey）                                                    | DeviceCommandVO        | DeviceCommandVO        |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备指令ID                                                                            | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;cmdKey                              | 指令标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;inputParams                         | 输入参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;outputParams                        | 输出参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        | boolean                |                        |
| &emsp;&emsp;events                                          | 设备全部事件（含继承，key=eventKey）                                                  | DeviceEventVO          | DeviceEventVO          |
| &emsp;&emsp;&emsp;&emsp;id                                  | 设备事件ID                                                                            | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;eventKey                            | 事件标识                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;name                                | 显示名称                                                                              | string                 |                        |
| &emsp;&emsp;&emsp;&emsp;sort                                | 排序                                                                                  | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;eventType                           | 事件类型                                                                              | integer(int32)         |                        |
| &emsp;&emsp;&emsp;&emsp;params                              | 事件参数(JSON)                                                                        | object                 |                        |
| &emsp;&emsp;&emsp;&emsp;inherit                             | 是否继承自产品                                                                        | boolean                |                        |
| success                                                     |                                                                                       | boolean                |                        |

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
		"productId": 0,
		"product": "",
		"deviceType": 0,
		"parentId": 0,
		"parent": "",
		"children": [],
		"childIds": [],
		"nodeId": 0,
		"description": "",
		"attributes": {
			"additionalProperties1": {
				"id": "",
				"attrKey": "",
				"name": "",
				"dataType": 0,
				"unit": "",
				"source": 0,
				"sort": 0,
				"inherit": true
			}
		},
		"commands": {
			"additionalProperties1": {
				"id": "",
				"cmdKey": "",
				"name": "",
				"sort": 0,
				"inputParams": {},
				"outputParams": {},
				"inherit": true
			}
		},
		"events": {
			"additionalProperties1": {
				"id": "",
				"eventKey": "",
				"name": "",
				"sort": 0,
				"eventType": 0,
				"params": {},
				"inherit": true
			}
		}
	},
	"success": true
}
```

## 修改 CONSTANT

**接口地址**:`/siview/core/constant/update`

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
  "id": "",
  "dataKey": "",
  "attrKey": "",
  "bindKey": "",
  "bindType": "",
  "name": "",
  "dataType": 0,
  "unit": "",
  "ttl": 0,
  "value": "",
  "attributeType": 0
}
```

**请求参数**:

| 参数名称                            | 参数说明                                                                                            | 请求类型 | 是否必须 | 数据类型                 | schema                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | -------- | -------- | ------------------------ | ------------------------ |
| constantDataDefinitionVO            | CONSTANT 数据定义                                                                                   | body     | true     | ConstantDataDefinitionVO | ConstantDataDefinitionVO |
| &emsp;&emsp;status                  | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;remark                  | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;sort                    | 显示顺序                                                                                            |          | false    | integer(int32)           |                          |
| &emsp;&emsp;createTime              | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;updateTime              | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;createBy                | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;updateBy                | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;createUser              |                                                                                                     |          | false    | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;updateUser              |                                                                                                     |          | false    | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;id                      | 主键（Mongo \_id；新增时为空，service 自动生成）                                                    |          | false    | string                   |                          |
| &emsp;&emsp;dataKey                 | 源数据唯一标识 = bindType + "." + bindKey + "\_" + attrKey（service 拼接；定位键，与缓存 key 一致） |          | true     | string                   |                          |
| &emsp;&emsp;attrKey                 | 属性 key（dataKey 末段；不允许含 "." / "\_"）                                                       |          | true     | string                   |                          |
| &emsp;&emsp;bindKey                 | 绑定主体 sign（设备/节点）；不允许含 "." / "\_"（dataKey 分隔符）                                   |          | true     | string                   |                          |
| &emsp;&emsp;bindType                | 绑定类型前缀（d=设备 / n=节点；见 BindTypeConstants）                                               |          | true     | string                   |                          |
| &emsp;&emsp;name                    | 显示名称                                                                                            |          | true     | string                   |                          |
| &emsp;&emsp;dataType                | 数据类型（见 DataTypeConstants）                                                                    |          | true     | integer(int32)           |                          |
| &emsp;&emsp;unit                    | 单位                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;ttl                     | 生存时间（秒）                                                                                      |          | false    | integer(int32)           |                          |
| &emsp;&emsp;value                   | 当前值（用户填写的常量值）                                                                          |          | true     | string                   |                          |
| &emsp;&emsp;attributeType           | 源类型（子类返回，不存字段，类即类型）                                                              |          | false    | integer(int32)           |                          |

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

## CONSTANT 条件查询分页

**接口地址**:`/siview/core/constant/page`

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
  "id": "",
  "dataKey": "",
  "attrKey": "",
  "bindKey": "",
  "bindType": "",
  "name": "",
  "dataType": 0,
  "unit": "",
  "ttl": 0,
  "value": "",
  "attributeType": 0
}
```

**请求参数**:

| 参数名称                            | 参数说明                                                                                            | 请求类型 | 是否必须 | 数据类型                 | schema                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | -------- | -------- | ------------------------ | ------------------------ |
| constantDataDefinitionVO            | CONSTANT 数据定义                                                                                   | body     | true     | ConstantDataDefinitionVO | ConstantDataDefinitionVO |
| &emsp;&emsp;status                  | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;remark                  | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;sort                    | 显示顺序                                                                                            |          | false    | integer(int32)           |                          |
| &emsp;&emsp;createTime              | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;updateTime              | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;createBy                | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;updateBy                | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;createUser              |                                                                                                     |          | false    | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;updateUser              |                                                                                                     |          | false    | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;id                      | 主键（Mongo \_id；新增时为空，service 自动生成）                                                    |          | false    | string                   |                          |
| &emsp;&emsp;dataKey                 | 源数据唯一标识 = bindType + "." + bindKey + "\_" + attrKey（service 拼接；定位键，与缓存 key 一致） |          | true     | string                   |                          |
| &emsp;&emsp;attrKey                 | 属性 key（dataKey 末段；不允许含 "." / "\_"）                                                       |          | true     | string                   |                          |
| &emsp;&emsp;bindKey                 | 绑定主体 sign（设备/节点）；不允许含 "." / "\_"（dataKey 分隔符）                                   |          | true     | string                   |                          |
| &emsp;&emsp;bindType                | 绑定类型前缀（d=设备 / n=节点；见 BindTypeConstants）                                               |          | true     | string                   |                          |
| &emsp;&emsp;name                    | 显示名称                                                                                            |          | true     | string                   |                          |
| &emsp;&emsp;dataType                | 数据类型（见 DataTypeConstants）                                                                    |          | true     | integer(int32)           |                          |
| &emsp;&emsp;unit                    | 单位                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;ttl                     | 生存时间（秒）                                                                                      |          | false    | integer(int32)           |                          |
| &emsp;&emsp;value                   | 当前值（用户填写的常量值）                                                                          |          | true     | string                   |                          |
| &emsp;&emsp;attributeType           | 源类型（子类返回，不存字段，类即类型）                                                              |          | false    | integer(int32)           |                          |

**响应状态**:

| 状态码 | 说明 | schema                            |
| ------ | ---- | --------------------------------- |
| 200    | OK   | RPageInfoConstantDataDefinitionVO |

**响应参数**:

| 参数名称                                        | 参数说明                                                                                            | 类型                             | schema                           |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------- | -------------------------------- |
| code                                            |                                                                                                     | string                           |                                  |
| msg                                             |                                                                                                     | string                           |                                  |
| data                                            |                                                                                                     | PageInfoConstantDataDefinitionVO | PageInfoConstantDataDefinitionVO |
| &emsp;&emsp;total                               |                                                                                                     | integer(int64)                   |                                  |
| &emsp;&emsp;list                                |                                                                                                     | array                            | ConstantDataDefinitionVO         |
| &emsp;&emsp;&emsp;&emsp;status                  | 状态                                                                                                | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;remark                  | 备注                                                                                                | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;sort                    | 显示顺序                                                                                            | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;createTime              | 创建时间                                                                                            | string(date-time)                |                                  |
| &emsp;&emsp;&emsp;&emsp;updateTime              | 更新时间                                                                                            | string(date-time)                |                                  |
| &emsp;&emsp;&emsp;&emsp;createBy                | 创建者                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;updateBy                | 更新者                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;createUser              |                                                                                                     | SysUserDTO                       | SysUserDTO                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              | integer(int64)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              | integer(int64)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            | string(date-time)                |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            | string(date-time)                |                                  |
| &emsp;&emsp;&emsp;&emsp;updateUser              |                                                                                                     | SysUserDTO                       | SysUserDTO                       |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              | integer(int64)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              | integer(int64)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            | string(date-time)                |                                  |
| &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            | string(date-time)                |                                  |
| &emsp;&emsp;&emsp;&emsp;id                      | 主键（Mongo \_id；新增时为空，service 自动生成）                                                    | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;dataKey                 | 源数据唯一标识 = bindType + "." + bindKey + "\_" + attrKey（service 拼接；定位键，与缓存 key 一致） | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;attrKey                 | 属性 key（dataKey 末段；不允许含 "." / "\_"）                                                       | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;bindKey                 | 绑定主体 sign（设备/节点）；不允许含 "." / "\_"（dataKey 分隔符）                                   | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;bindType                | 绑定类型前缀（d=设备 / n=节点；见 BindTypeConstants）                                               | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;name                    | 显示名称                                                                                            | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;dataType                | 数据类型（见 DataTypeConstants）                                                                    | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;unit                    | 单位                                                                                                | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;ttl                     | 生存时间（秒）                                                                                      | integer(int32)                   |                                  |
| &emsp;&emsp;&emsp;&emsp;value                   | 当前值（用户填写的常量值）                                                                          | string                           |                                  |
| &emsp;&emsp;&emsp;&emsp;attributeType           | 源类型（子类返回，不存字段，类即类型）                                                              | integer(int32)                   |                                  |
| &emsp;&emsp;pageNum                             |                                                                                                     | integer(int32)                   |                                  |
| &emsp;&emsp;pageSize                            |                                                                                                     | integer(int32)                   |                                  |
| &emsp;&emsp;size                                |                                                                                                     | integer(int32)                   |                                  |
| &emsp;&emsp;startRow                            |                                                                                                     | integer(int64)                   |                                  |
| &emsp;&emsp;endRow                              |                                                                                                     | integer(int64)                   |                                  |
| &emsp;&emsp;pages                               |                                                                                                     | integer(int32)                   |                                  |
| &emsp;&emsp;prePage                             |                                                                                                     | integer(int32)                   |                                  |
| &emsp;&emsp;nextPage                            |                                                                                                     | integer(int32)                   |                                  |
| &emsp;&emsp;isFirstPage                         |                                                                                                     | boolean                          |                                  |
| &emsp;&emsp;isLastPage                          |                                                                                                     | boolean                          |                                  |
| &emsp;&emsp;hasPreviousPage                     |                                                                                                     | boolean                          |                                  |
| &emsp;&emsp;hasNextPage                         |                                                                                                     | boolean                          |                                  |
| &emsp;&emsp;navigatePages                       |                                                                                                     | integer(int32)                   |                                  |
| &emsp;&emsp;navigatepageNums                    |                                                                                                     | array                            | integer(int32)                   |
| &emsp;&emsp;navigateFirstPage                   |                                                                                                     | integer(int32)                   |                                  |
| &emsp;&emsp;navigateLastPage                    |                                                                                                     | integer(int32)                   |                                  |
| success                                         |                                                                                                     | boolean                          |                                  |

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
				"id": "",
				"dataKey": "",
				"attrKey": "",
				"bindKey": "",
				"bindType": "",
				"name": "",
				"dataType": 0,
				"unit": "",
				"ttl": 0,
				"value": "",
				"attributeType": 0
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

## CONSTANT 条件查询列表

**接口地址**:`/siview/core/constant/list`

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
  "id": "",
  "dataKey": "",
  "attrKey": "",
  "bindKey": "",
  "bindType": "",
  "name": "",
  "dataType": 0,
  "unit": "",
  "ttl": 0,
  "value": "",
  "attributeType": 0
}
```

**请求参数**:

| 参数名称                            | 参数说明                                                                                            | 请求类型 | 是否必须 | 数据类型                 | schema                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | -------- | -------- | ------------------------ | ------------------------ |
| constantDataDefinitionVO            | CONSTANT 数据定义                                                                                   | body     | true     | ConstantDataDefinitionVO | ConstantDataDefinitionVO |
| &emsp;&emsp;status                  | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;remark                  | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;sort                    | 显示顺序                                                                                            |          | false    | integer(int32)           |                          |
| &emsp;&emsp;createTime              | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;updateTime              | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;createBy                | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;updateBy                | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;createUser              |                                                                                                     |          | false    | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;updateUser              |                                                                                                     |          | false    | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;id                      | 主键（Mongo \_id；新增时为空，service 自动生成）                                                    |          | false    | string                   |                          |
| &emsp;&emsp;dataKey                 | 源数据唯一标识 = bindType + "." + bindKey + "\_" + attrKey（service 拼接；定位键，与缓存 key 一致） |          | true     | string                   |                          |
| &emsp;&emsp;attrKey                 | 属性 key（dataKey 末段；不允许含 "." / "\_"）                                                       |          | true     | string                   |                          |
| &emsp;&emsp;bindKey                 | 绑定主体 sign（设备/节点）；不允许含 "." / "\_"（dataKey 分隔符）                                   |          | true     | string                   |                          |
| &emsp;&emsp;bindType                | 绑定类型前缀（d=设备 / n=节点；见 BindTypeConstants）                                               |          | true     | string                   |                          |
| &emsp;&emsp;name                    | 显示名称                                                                                            |          | true     | string                   |                          |
| &emsp;&emsp;dataType                | 数据类型（见 DataTypeConstants）                                                                    |          | true     | integer(int32)           |                          |
| &emsp;&emsp;unit                    | 单位                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;ttl                     | 生存时间（秒）                                                                                      |          | false    | integer(int32)           |                          |
| &emsp;&emsp;value                   | 当前值（用户填写的常量值）                                                                          |          | true     | string                   |                          |
| &emsp;&emsp;attributeType           | 源类型（子类返回，不存字段，类即类型）                                                              |          | false    | integer(int32)           |                          |

**响应状态**:

| 状态码 | 说明 | schema                        |
| ------ | ---- | ----------------------------- |
| 200    | OK   | RListConstantDataDefinitionVO |

**响应参数**:

| 参数名称                            | 参数说明                                                                                            | 类型              | schema                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------- | ------------------------ |
| code                                |                                                                                                     | string            |                          |
| msg                                 |                                                                                                     | string            |                          |
| data                                |                                                                                                     | array             | ConstantDataDefinitionVO |
| &emsp;&emsp;status                  | 状态                                                                                                | integer(int32)    |                          |
| &emsp;&emsp;remark                  | 备注                                                                                                | string            |                          |
| &emsp;&emsp;sort                    | 显示顺序                                                                                            | integer(int32)    |                          |
| &emsp;&emsp;createTime              | 创建时间                                                                                            | string(date-time) |                          |
| &emsp;&emsp;updateTime              | 更新时间                                                                                            | string(date-time) |                          |
| &emsp;&emsp;createBy                | 创建者                                                                                              | string            |                          |
| &emsp;&emsp;updateBy                | 更新者                                                                                              | string            |                          |
| &emsp;&emsp;createUser              |                                                                                                     | SysUserDTO        | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              | integer(int64)    |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              | integer(int64)    |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              | string            |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                | string            |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            | string            |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                | string            |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              | string            |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                | integer(int32)    |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                | integer(int32)    |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                | string            |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                | integer(int32)    |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              | string            |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              | string            |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            | string(date-time) |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            | string(date-time) |                          |
| &emsp;&emsp;updateUser              |                                                                                                     | SysUserDTO        | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              | integer(int64)    |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              | integer(int64)    |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              | string            |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                | string            |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            | string            |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                | string            |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              | string            |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                | integer(int32)    |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                | integer(int32)    |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                | string            |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                | integer(int32)    |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              | string            |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              | string            |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            | string(date-time) |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            | string(date-time) |                          |
| &emsp;&emsp;id                      | 主键（Mongo \_id；新增时为空，service 自动生成）                                                    | string            |                          |
| &emsp;&emsp;dataKey                 | 源数据唯一标识 = bindType + "." + bindKey + "\_" + attrKey（service 拼接；定位键，与缓存 key 一致） | string            |                          |
| &emsp;&emsp;attrKey                 | 属性 key（dataKey 末段；不允许含 "." / "\_"）                                                       | string            |                          |
| &emsp;&emsp;bindKey                 | 绑定主体 sign（设备/节点）；不允许含 "." / "\_"（dataKey 分隔符）                                   | string            |                          |
| &emsp;&emsp;bindType                | 绑定类型前缀（d=设备 / n=节点；见 BindTypeConstants）                                               | string            |                          |
| &emsp;&emsp;name                    | 显示名称                                                                                            | string            |                          |
| &emsp;&emsp;dataType                | 数据类型（见 DataTypeConstants）                                                                    | integer(int32)    |                          |
| &emsp;&emsp;unit                    | 单位                                                                                                | string            |                          |
| &emsp;&emsp;ttl                     | 生存时间（秒）                                                                                      | integer(int32)    |                          |
| &emsp;&emsp;value                   | 当前值（用户填写的常量值）                                                                          | string            |                          |
| &emsp;&emsp;attributeType           | 源类型（子类返回，不存字段，类即类型）                                                              | integer(int32)    |                          |
| success                             |                                                                                                     | boolean           |                          |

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
			"id": "",
			"dataKey": "",
			"attrKey": "",
			"bindKey": "",
			"bindType": "",
			"name": "",
			"dataType": 0,
			"unit": "",
			"ttl": 0,
			"value": "",
			"attributeType": 0
		}
	],
	"success": true
}
```

## 新增 CONSTANT

**接口地址**:`/siview/core/constant/insert`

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
  "id": "",
  "dataKey": "",
  "attrKey": "",
  "bindKey": "",
  "bindType": "",
  "name": "",
  "dataType": 0,
  "unit": "",
  "ttl": 0,
  "value": "",
  "attributeType": 0
}
```

**请求参数**:

| 参数名称                            | 参数说明                                                                                            | 请求类型 | 是否必须 | 数据类型                 | schema                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | -------- | -------- | ------------------------ | ------------------------ |
| constantDataDefinitionVO            | CONSTANT 数据定义                                                                                   | body     | true     | ConstantDataDefinitionVO | ConstantDataDefinitionVO |
| &emsp;&emsp;status                  | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;remark                  | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;sort                    | 显示顺序                                                                                            |          | false    | integer(int32)           |                          |
| &emsp;&emsp;createTime              | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;updateTime              | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;createBy                | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;updateBy                | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;createUser              |                                                                                                     |          | false    | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;updateUser              |                                                                                                     |          | false    | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              |          | false    | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                |          | false    | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              |          | false    | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            |          | false    | string(date-time)        |                          |
| &emsp;&emsp;id                      | 主键（Mongo \_id；新增时为空，service 自动生成）                                                    |          | false    | string                   |                          |
| &emsp;&emsp;dataKey                 | 源数据唯一标识 = bindType + "." + bindKey + "\_" + attrKey（service 拼接；定位键，与缓存 key 一致） |          | true     | string                   |                          |
| &emsp;&emsp;attrKey                 | 属性 key（dataKey 末段；不允许含 "." / "\_"）                                                       |          | true     | string                   |                          |
| &emsp;&emsp;bindKey                 | 绑定主体 sign（设备/节点）；不允许含 "." / "\_"（dataKey 分隔符）                                   |          | true     | string                   |                          |
| &emsp;&emsp;bindType                | 绑定类型前缀（d=设备 / n=节点；见 BindTypeConstants）                                               |          | true     | string                   |                          |
| &emsp;&emsp;name                    | 显示名称                                                                                            |          | true     | string                   |                          |
| &emsp;&emsp;dataType                | 数据类型（见 DataTypeConstants）                                                                    |          | true     | integer(int32)           |                          |
| &emsp;&emsp;unit                    | 单位                                                                                                |          | false    | string                   |                          |
| &emsp;&emsp;ttl                     | 生存时间（秒）                                                                                      |          | false    | integer(int32)           |                          |
| &emsp;&emsp;value                   | 当前值（用户填写的常量值）                                                                          |          | true     | string                   |                          |
| &emsp;&emsp;attributeType           | 源类型（子类返回，不存字段，类即类型）                                                              |          | false    | integer(int32)           |                          |

**响应状态**:

| 状态码 | 说明 | schema                    |
| ------ | ---- | ------------------------- |
| 200    | OK   | RConstantDataDefinitionVO |

**响应参数**:

| 参数名称                            | 参数说明                                                                                            | 类型                     | schema                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ------------------------ |
| code                                |                                                                                                     | string                   |                          |
| msg                                 |                                                                                                     | string                   |                          |
| data                                |                                                                                                     | ConstantDataDefinitionVO | ConstantDataDefinitionVO |
| &emsp;&emsp;status                  | 状态                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;remark                  | 备注                                                                                                | string                   |                          |
| &emsp;&emsp;sort                    | 显示顺序                                                                                            | integer(int32)           |                          |
| &emsp;&emsp;createTime              | 创建时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;updateTime              | 更新时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;createBy                | 创建者                                                                                              | string                   |                          |
| &emsp;&emsp;updateBy                | 更新者                                                                                              | string                   |                          |
| &emsp;&emsp;createUser              |                                                                                                     | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;updateUser              |                                                                                                     | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;id                      | 主键（Mongo \_id；新增时为空，service 自动生成）                                                    | string                   |                          |
| &emsp;&emsp;dataKey                 | 源数据唯一标识 = bindType + "." + bindKey + "\_" + attrKey（service 拼接；定位键，与缓存 key 一致） | string                   |                          |
| &emsp;&emsp;attrKey                 | 属性 key（dataKey 末段；不允许含 "." / "\_"）                                                       | string                   |                          |
| &emsp;&emsp;bindKey                 | 绑定主体 sign（设备/节点）；不允许含 "." / "\_"（dataKey 分隔符）                                   | string                   |                          |
| &emsp;&emsp;bindType                | 绑定类型前缀（d=设备 / n=节点；见 BindTypeConstants）                                               | string                   |                          |
| &emsp;&emsp;name                    | 显示名称                                                                                            | string                   |                          |
| &emsp;&emsp;dataType                | 数据类型（见 DataTypeConstants）                                                                    | integer(int32)           |                          |
| &emsp;&emsp;unit                    | 单位                                                                                                | string                   |                          |
| &emsp;&emsp;ttl                     | 生存时间（秒）                                                                                      | integer(int32)           |                          |
| &emsp;&emsp;value                   | 当前值（用户填写的常量值）                                                                          | string                   |                          |
| &emsp;&emsp;attributeType           | 源类型（子类返回，不存字段，类即类型）                                                              | integer(int32)           |                          |
| success                             |                                                                                                     | boolean                  |                          |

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
		"id": "",
		"dataKey": "",
		"attrKey": "",
		"bindKey": "",
		"bindType": "",
		"name": "",
		"dataType": 0,
		"unit": "",
		"ttl": 0,
		"value": "",
		"attributeType": 0
	},
	"success": true
}
```

## 批量删除 CONSTANT

**接口地址**:`/siview/core/constant/delete`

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
| strings  | string   | body     | true     | array    |        |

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

## 删除 CONSTANT

**接口地址**:`/siview/core/constant/delete/{dataKey}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明         | 请求类型 | 是否必须 | 数据类型 | schema |
| -------- | ---------------- | -------- | -------- | -------- | ------ |
| dataKey  | CONSTANT dataKey | path     | true     | string   |        |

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

## CONSTANT 单条查询

**接口地址**:`/siview/core/constant/detail/{dataKey}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称 | 参数说明         | 请求类型 | 是否必须 | 数据类型 | schema |
| -------- | ---------------- | -------- | -------- | -------- | ------ |
| dataKey  | CONSTANT dataKey | path     | true     | string   |        |

**响应状态**:

| 状态码 | 说明 | schema                    |
| ------ | ---- | ------------------------- |
| 200    | OK   | RConstantDataDefinitionVO |

**响应参数**:

| 参数名称                            | 参数说明                                                                                            | 类型                     | schema                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ------------------------ |
| code                                |                                                                                                     | string                   |                          |
| msg                                 |                                                                                                     | string                   |                          |
| data                                |                                                                                                     | ConstantDataDefinitionVO | ConstantDataDefinitionVO |
| &emsp;&emsp;status                  | 状态                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;remark                  | 备注                                                                                                | string                   |                          |
| &emsp;&emsp;sort                    | 显示顺序                                                                                            | integer(int32)           |                          |
| &emsp;&emsp;createTime              | 创建时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;updateTime              | 更新时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;createBy                | 创建者                                                                                              | string                   |                          |
| &emsp;&emsp;updateBy                | 更新者                                                                                              | string                   |                          |
| &emsp;&emsp;createUser              |                                                                                                     | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;updateUser              |                                                                                                     | SysUserDTO               | SysUserDTO               |
| &emsp;&emsp;&emsp;&emsp;id          | 用户ID                                                                                              | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;deptId      | 部门ID                                                                                              | integer(int64)           |                          |
| &emsp;&emsp;&emsp;&emsp;userName    | 用户名                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;nickName    | 昵称                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;userType    | 用户类型                                                                                            | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;email       | 邮箱                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;phoneNumber | 手机号                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sex         | 性别                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;status      | 状态                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;remark      | 备注                                                                                                | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;sort        | 排序                                                                                                | integer(int32)           |                          |
| &emsp;&emsp;&emsp;&emsp;createBy    | 创建者                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;updateBy    | 更新者                                                                                              | string                   |                          |
| &emsp;&emsp;&emsp;&emsp;createTime  | 创建时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;&emsp;&emsp;updateTime  | 更新时间                                                                                            | string(date-time)        |                          |
| &emsp;&emsp;id                      | 主键（Mongo \_id；新增时为空，service 自动生成）                                                    | string                   |                          |
| &emsp;&emsp;dataKey                 | 源数据唯一标识 = bindType + "." + bindKey + "\_" + attrKey（service 拼接；定位键，与缓存 key 一致） | string                   |                          |
| &emsp;&emsp;attrKey                 | 属性 key（dataKey 末段；不允许含 "." / "\_"）                                                       | string                   |                          |
| &emsp;&emsp;bindKey                 | 绑定主体 sign（设备/节点）；不允许含 "." / "\_"（dataKey 分隔符）                                   | string                   |                          |
| &emsp;&emsp;bindType                | 绑定类型前缀（d=设备 / n=节点；见 BindTypeConstants）                                               | string                   |                          |
| &emsp;&emsp;name                    | 显示名称                                                                                            | string                   |                          |
| &emsp;&emsp;dataType                | 数据类型（见 DataTypeConstants）                                                                    | integer(int32)           |                          |
| &emsp;&emsp;unit                    | 单位                                                                                                | string                   |                          |
| &emsp;&emsp;ttl                     | 生存时间（秒）                                                                                      | integer(int32)           |                          |
| &emsp;&emsp;value                   | 当前值（用户填写的常量值）                                                                          | string                   |                          |
| &emsp;&emsp;attributeType           | 源类型（子类返回，不存字段，类即类型）                                                              | integer(int32)           |                          |
| success                             |                                                                                                     | boolean                  |                          |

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
		"id": "",
		"dataKey": "",
		"attrKey": "",
		"bindKey": "",
		"bindType": "",
		"name": "",
		"dataType": 0,
		"unit": "",
		"ttl": 0,
		"value": "",
		"attributeType": 0
	},
	"success": true
}
```
