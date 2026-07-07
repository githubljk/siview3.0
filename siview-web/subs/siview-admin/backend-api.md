# 产品事件管理

## 修改产品事件

**接口地址**:`/siview/core/product/{productId}/event/update`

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
  "params": {}
}
```

**请求参数**:

| 参数名称              | 参数说明                           | 请求类型 | 是否必须 | 数据类型       | schema         |
| --------------------- | ---------------------------------- | -------- | -------- | -------------- | -------------- |
| productId             | 产品ID                             | path     | true     | integer(int64) |                |
| productEventVO        | 产品事件                           | body     | true     | ProductEventVO | ProductEventVO |
| &emsp;&emsp;id        | 事件ID                             |          | false    | string         |                |
| &emsp;&emsp;eventKey  | 事件标识                           |          | true     | string         |                |
| &emsp;&emsp;name      | 显示名称                           |          | true     | string         |                |
| &emsp;&emsp;sort      | 排序                               |          | false    | integer(int32) |                |
| &emsp;&emsp;eventType | 事件类型(0-INFO 1-WARNING 2-ERROR) |          | false    | integer(int32) |                |
| &emsp;&emsp;params    | 事件参数(JSON)                     |          | false    | object         |                |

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

## 新增产品事件

**接口地址**:`/siview/core/product/{productId}/event/insert`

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
  "params": {}
}
```

**请求参数**:

| 参数名称              | 参数说明                           | 请求类型 | 是否必须 | 数据类型       | schema         |
| --------------------- | ---------------------------------- | -------- | -------- | -------------- | -------------- |
| productId             | 产品ID                             | path     | true     | integer(int64) |                |
| productEventVO        | 产品事件                           | body     | true     | ProductEventVO | ProductEventVO |
| &emsp;&emsp;id        | 事件ID                             |          | false    | string         |                |
| &emsp;&emsp;eventKey  | 事件标识                           |          | true     | string         |                |
| &emsp;&emsp;name      | 显示名称                           |          | true     | string         |                |
| &emsp;&emsp;sort      | 排序                               |          | false    | integer(int32) |                |
| &emsp;&emsp;eventType | 事件类型(0-INFO 1-WARNING 2-ERROR) |          | false    | integer(int32) |                |
| &emsp;&emsp;params    | 事件参数(JSON)                     |          | false    | object         |                |

**响应状态**:

| 状态码 | 说明 | schema          |
| ------ | ---- | --------------- |
| 200    | OK   | RProductEventVO |

**响应参数**:

| 参数名称              | 参数说明                           | 类型           | schema         |
| --------------------- | ---------------------------------- | -------------- | -------------- |
| code                  |                                    | string         |                |
| msg                   |                                    | string         |                |
| data                  |                                    | ProductEventVO | ProductEventVO |
| &emsp;&emsp;id        | 事件ID                             | string         |                |
| &emsp;&emsp;eventKey  | 事件标识                           | string         |                |
| &emsp;&emsp;name      | 显示名称                           | string         |                |
| &emsp;&emsp;sort      | 排序                               | integer(int32) |                |
| &emsp;&emsp;eventType | 事件类型(0-INFO 1-WARNING 2-ERROR) | integer(int32) |                |
| &emsp;&emsp;params    | 事件参数(JSON)                     | object         |                |
| success               |                                    | boolean        |                |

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
		"params": {}
	},
	"success": true
}
```

## 批量删除产品事件

**接口地址**:`/siview/core/product/{productId}/event/delete`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
;[]
```

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| strings   | string   | body     | true     | array          |        |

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

## 删除产品事件

**接口地址**:`/siview/core/product/{productId}/event/delete/{eventKey}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| eventKey  | 事件标识 | path     | true     | string         |        |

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

## 产品事件列表

**接口地址**:`/siview/core/product/{productId}/event/list`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema              |
| ------ | ---- | ------------------- |
| 200    | OK   | RListProductEventVO |

**响应参数**:

| 参数名称              | 参数说明                           | 类型           | schema         |
| --------------------- | ---------------------------------- | -------------- | -------------- |
| code                  |                                    | string         |                |
| msg                   |                                    | string         |                |
| data                  |                                    | array          | ProductEventVO |
| &emsp;&emsp;id        | 事件ID                             | string         |                |
| &emsp;&emsp;eventKey  | 事件标识                           | string         |                |
| &emsp;&emsp;name      | 显示名称                           | string         |                |
| &emsp;&emsp;sort      | 排序                               | integer(int32) |                |
| &emsp;&emsp;eventType | 事件类型(0-INFO 1-WARNING 2-ERROR) | integer(int32) |                |
| &emsp;&emsp;params    | 事件参数(JSON)                     | object         |                |
| success               |                                    | boolean        |                |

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
			"params": {}
		}
	],
	"success": true
}
```

## 产品事件详情

**接口地址**:`/siview/core/product/{productId}/event/detail/{eventKey}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| eventKey  | 事件标识 | path     | true     | string         |        |

**响应状态**:

| 状态码 | 说明 | schema          |
| ------ | ---- | --------------- |
| 200    | OK   | RProductEventVO |

**响应参数**:

| 参数名称              | 参数说明                           | 类型           | schema         |
| --------------------- | ---------------------------------- | -------------- | -------------- |
| code                  |                                    | string         |                |
| msg                   |                                    | string         |                |
| data                  |                                    | ProductEventVO | ProductEventVO |
| &emsp;&emsp;id        | 事件ID                             | string         |                |
| &emsp;&emsp;eventKey  | 事件标识                           | string         |                |
| &emsp;&emsp;name      | 显示名称                           | string         |                |
| &emsp;&emsp;sort      | 排序                               | integer(int32) |                |
| &emsp;&emsp;eventType | 事件类型(0-INFO 1-WARNING 2-ERROR) | integer(int32) |                |
| &emsp;&emsp;params    | 事件参数(JSON)                     | object         |                |
| success               |                                    | boolean        |                |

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
		"params": {}
	},
	"success": true
}
```

# 产品指令管理

## 修改产品指令

**接口地址**:`/siview/core/product/{productId}/command/update`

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
  "outputParams": {}
}
```

**请求参数**:

| 参数名称                 | 参数说明       | 请求类型 | 是否必须 | 数据类型         | schema           |
| ------------------------ | -------------- | -------- | -------- | ---------------- | ---------------- |
| productId                | 产品ID         | path     | true     | integer(int64)   |                  |
| productCommandVO         | 产品指令       | body     | true     | ProductCommandVO | ProductCommandVO |
| &emsp;&emsp;id           | 指令ID         |          | false    | string           |                  |
| &emsp;&emsp;cmdKey       | 指令标识       |          | true     | string           |                  |
| &emsp;&emsp;name         | 显示名称       |          | true     | string           |                  |
| &emsp;&emsp;sort         | 排序           |          | false    | integer(int32)   |                  |
| &emsp;&emsp;inputParams  | 输入参数(JSON) |          | false    | object           |                  |
| &emsp;&emsp;outputParams | 输出参数(JSON) |          | false    | object           |                  |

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

## 新增产品指令

**接口地址**:`/siview/core/product/{productId}/command/insert`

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
  "outputParams": {}
}
```

**请求参数**:

| 参数名称                 | 参数说明       | 请求类型 | 是否必须 | 数据类型         | schema           |
| ------------------------ | -------------- | -------- | -------- | ---------------- | ---------------- |
| productId                | 产品ID         | path     | true     | integer(int64)   |                  |
| productCommandVO         | 产品指令       | body     | true     | ProductCommandVO | ProductCommandVO |
| &emsp;&emsp;id           | 指令ID         |          | false    | string           |                  |
| &emsp;&emsp;cmdKey       | 指令标识       |          | true     | string           |                  |
| &emsp;&emsp;name         | 显示名称       |          | true     | string           |                  |
| &emsp;&emsp;sort         | 排序           |          | false    | integer(int32)   |                  |
| &emsp;&emsp;inputParams  | 输入参数(JSON) |          | false    | object           |                  |
| &emsp;&emsp;outputParams | 输出参数(JSON) |          | false    | object           |                  |

**响应状态**:

| 状态码 | 说明 | schema            |
| ------ | ---- | ----------------- |
| 200    | OK   | RProductCommandVO |

**响应参数**:

| 参数名称                 | 参数说明       | 类型             | schema           |
| ------------------------ | -------------- | ---------------- | ---------------- |
| code                     |                | string           |                  |
| msg                      |                | string           |                  |
| data                     |                | ProductCommandVO | ProductCommandVO |
| &emsp;&emsp;id           | 指令ID         | string           |                  |
| &emsp;&emsp;cmdKey       | 指令标识       | string           |                  |
| &emsp;&emsp;name         | 显示名称       | string           |                  |
| &emsp;&emsp;sort         | 排序           | integer(int32)   |                  |
| &emsp;&emsp;inputParams  | 输入参数(JSON) | object           |                  |
| &emsp;&emsp;outputParams | 输出参数(JSON) | object           |                  |
| success                  |                | boolean          |                  |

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
		"outputParams": {}
	},
	"success": true
}
```

## 批量删除产品指令

**接口地址**:`/siview/core/product/{productId}/command/delete`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
;[]
```

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| strings   | string   | body     | true     | array          |        |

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

## 删除产品指令

**接口地址**:`/siview/core/product/{productId}/command/delete/{cmdKey}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| cmdKey    | 指令标识 | path     | true     | string         |        |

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

## 产品指令列表

**接口地址**:`/siview/core/product/{productId}/command/list`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema                |
| ------ | ---- | --------------------- |
| 200    | OK   | RListProductCommandVO |

**响应参数**:

| 参数名称                 | 参数说明       | 类型           | schema           |
| ------------------------ | -------------- | -------------- | ---------------- |
| code                     |                | string         |                  |
| msg                      |                | string         |                  |
| data                     |                | array          | ProductCommandVO |
| &emsp;&emsp;id           | 指令ID         | string         |                  |
| &emsp;&emsp;cmdKey       | 指令标识       | string         |                  |
| &emsp;&emsp;name         | 显示名称       | string         |                  |
| &emsp;&emsp;sort         | 排序           | integer(int32) |                  |
| &emsp;&emsp;inputParams  | 输入参数(JSON) | object         |                  |
| &emsp;&emsp;outputParams | 输出参数(JSON) | object         |                  |
| success                  |                | boolean        |                  |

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
			"outputParams": {}
		}
	],
	"success": true
}
```

## 产品指令详情

**接口地址**:`/siview/core/product/{productId}/command/detail/{cmdKey}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| cmdKey    | 指令标识 | path     | true     | string         |        |

**响应状态**:

| 状态码 | 说明 | schema            |
| ------ | ---- | ----------------- |
| 200    | OK   | RProductCommandVO |

**响应参数**:

| 参数名称                 | 参数说明       | 类型             | schema           |
| ------------------------ | -------------- | ---------------- | ---------------- |
| code                     |                | string           |                  |
| msg                      |                | string           |                  |
| data                     |                | ProductCommandVO | ProductCommandVO |
| &emsp;&emsp;id           | 指令ID         | string           |                  |
| &emsp;&emsp;cmdKey       | 指令标识       | string           |                  |
| &emsp;&emsp;name         | 显示名称       | string           |                  |
| &emsp;&emsp;sort         | 排序           | integer(int32)   |                  |
| &emsp;&emsp;inputParams  | 输入参数(JSON) | object           |                  |
| &emsp;&emsp;outputParams | 输出参数(JSON) | object           |                  |
| success                  |                | boolean          |                  |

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
		"outputParams": {}
	},
	"success": true
}
```

# 产品属性管理

## 修改产品属性

**接口地址**:`/siview/core/product/{productId}/attribute/update`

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
  "typeVersion": 0,
  "sort": 0
}
```

**请求参数**:

| 参数名称                | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型           | schema             |
| ----------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ------------------ | ------------------ |
| productId               | 产品ID                                                                                | path     | true     | integer(int64)     |                    |
| productAttributeVO      | 产品属性                                                                              | body     | true     | ProductAttributeVO | ProductAttributeVO |
| &emsp;&emsp;id          | 属性ID                                                                                |          | false    | string             |                    |
| &emsp;&emsp;attrKey     | 属性标识                                                                              |          | true     | string             |                    |
| &emsp;&emsp;name        | 显示名称                                                                              |          | true     | string             |                    |
| &emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)     |                    |
| &emsp;&emsp;unit        | 单位                                                                                  |          | false    | string             |                    |
| &emsp;&emsp;source      | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)     |                    |
| &emsp;&emsp;typeVersion | 深拷贝时的产品类型版本                                                                |          | false    | integer(int32)     |                    |
| &emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)     |                    |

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

## 新增产品属性

**接口地址**:`/siview/core/product/{productId}/attribute/insert`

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
  "typeVersion": 0,
  "sort": 0
}
```

**请求参数**:

| 参数名称                | 参数说明                                                                              | 请求类型 | 是否必须 | 数据类型           | schema             |
| ----------------------- | ------------------------------------------------------------------------------------- | -------- | -------- | ------------------ | ------------------ |
| productId               | 产品ID                                                                                | path     | true     | integer(int64)     |                    |
| productAttributeVO      | 产品属性                                                                              | body     | true     | ProductAttributeVO | ProductAttributeVO |
| &emsp;&emsp;id          | 属性ID                                                                                |          | false    | string             |                    |
| &emsp;&emsp;attrKey     | 属性标识                                                                              |          | true     | string             |                    |
| &emsp;&emsp;name        | 显示名称                                                                              |          | true     | string             |                    |
| &emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     |          | true     | integer(int32)     |                    |
| &emsp;&emsp;unit        | 单位                                                                                  |          | false    | string             |                    |
| &emsp;&emsp;source      | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) |          | false    | integer(int32)     |                    |
| &emsp;&emsp;typeVersion | 深拷贝时的产品类型版本                                                                |          | false    | integer(int32)     |                    |
| &emsp;&emsp;sort        | 排序                                                                                  |          | false    | integer(int32)     |                    |

**响应状态**:

| 状态码 | 说明 | schema              |
| ------ | ---- | ------------------- |
| 200    | OK   | RProductAttributeVO |

**响应参数**:

| 参数名称                | 参数说明                                                                              | 类型               | schema             |
| ----------------------- | ------------------------------------------------------------------------------------- | ------------------ | ------------------ |
| code                    |                                                                                       | string             |                    |
| msg                     |                                                                                       | string             |                    |
| data                    |                                                                                       | ProductAttributeVO | ProductAttributeVO |
| &emsp;&emsp;id          | 属性ID                                                                                | string             |                    |
| &emsp;&emsp;attrKey     | 属性标识                                                                              | string             |                    |
| &emsp;&emsp;name        | 显示名称                                                                              | string             |                    |
| &emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)     |                    |
| &emsp;&emsp;unit        | 单位                                                                                  | string             |                    |
| &emsp;&emsp;source      | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)     |                    |
| &emsp;&emsp;typeVersion | 深拷贝时的产品类型版本                                                                | integer(int32)     |                    |
| &emsp;&emsp;sort        | 排序                                                                                  | integer(int32)     |                    |
| success                 |                                                                                       | boolean            |                    |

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
		"typeVersion": 0,
		"sort": 0
	},
	"success": true
}
```

## 批量删除产品属性

**接口地址**:`/siview/core/product/{productId}/attribute/delete`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded,application/json`

**响应数据类型**:`*/*`

**接口描述**:

**请求示例**:

```javascript
;[]
```

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| strings   | string   | body     | true     | array          |        |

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

## 删除产品属性

**接口地址**:`/siview/core/product/{productId}/attribute/delete/{attrKey}`

**请求方式**:`POST`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| attrKey   | 属性标识 | path     | true     | string         |        |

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

## 产品属性列表

**接口地址**:`/siview/core/product/{productId}/attribute/list`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |

**响应状态**:

| 状态码 | 说明 | schema                  |
| ------ | ---- | ----------------------- |
| 200    | OK   | RListProductAttributeVO |

**响应参数**:

| 参数名称                | 参数说明                                                                              | 类型           | schema             |
| ----------------------- | ------------------------------------------------------------------------------------- | -------------- | ------------------ |
| code                    |                                                                                       | string         |                    |
| msg                     |                                                                                       | string         |                    |
| data                    |                                                                                       | array          | ProductAttributeVO |
| &emsp;&emsp;id          | 属性ID                                                                                | string         |                    |
| &emsp;&emsp;attrKey     | 属性标识                                                                              | string         |                    |
| &emsp;&emsp;name        | 显示名称                                                                              | string         |                    |
| &emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32) |                    |
| &emsp;&emsp;unit        | 单位                                                                                  | string         |                    |
| &emsp;&emsp;source      | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32) |                    |
| &emsp;&emsp;typeVersion | 深拷贝时的产品类型版本                                                                | integer(int32) |                    |
| &emsp;&emsp;sort        | 排序                                                                                  | integer(int32) |                    |
| success                 |                                                                                       | boolean        |                    |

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
			"typeVersion": 0,
			"sort": 0
		}
	],
	"success": true
}
```

## 产品属性详情

**接口地址**:`/siview/core/product/{productId}/attribute/detail/{attrKey}`

**请求方式**:`GET`

**请求数据类型**:`application/x-www-form-urlencoded`

**响应数据类型**:`*/*`

**接口描述**:

**请求参数**:

| 参数名称  | 参数说明 | 请求类型 | 是否必须 | 数据类型       | schema |
| --------- | -------- | -------- | -------- | -------------- | ------ |
| productId | 产品ID   | path     | true     | integer(int64) |        |
| attrKey   | 属性标识 | path     | true     | string         |        |

**响应状态**:

| 状态码 | 说明 | schema              |
| ------ | ---- | ------------------- |
| 200    | OK   | RProductAttributeVO |

**响应参数**:

| 参数名称                | 参数说明                                                                              | 类型               | schema             |
| ----------------------- | ------------------------------------------------------------------------------------- | ------------------ | ------------------ |
| code                    |                                                                                       | string             |                    |
| msg                     |                                                                                       | string             |                    |
| data                    |                                                                                       | ProductAttributeVO | ProductAttributeVO |
| &emsp;&emsp;id          | 属性ID                                                                                | string             |                    |
| &emsp;&emsp;attrKey     | 属性标识                                                                              | string             |                    |
| &emsp;&emsp;name        | 显示名称                                                                              | string             |                    |
| &emsp;&emsp;dataType    | 数据类型(0-INT 1-LONG 2-FLOAT 3-DOUBLE 4-STRING 5-BOOLEAN 6-DATE)                     | integer(int32)     |                    |
| &emsp;&emsp;unit        | 单位                                                                                  | string             |                    |
| &emsp;&emsp;source      | 来源类型(0-DB 1-CONSTANT 2-ACQUISITION 3-CALCULATION 4-STATISTICS 5-BUSINESS 6-ALARM) | integer(int32)     |                    |
| &emsp;&emsp;typeVersion | 深拷贝时的产品类型版本                                                                | integer(int32)     |                    |
| &emsp;&emsp;sort        | 排序                                                                                  | integer(int32)     |                    |
| success                 |                                                                                       | boolean            |                    |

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
		"typeVersion": 0,
		"sort": 0
	},
	"success": true
}
```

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
