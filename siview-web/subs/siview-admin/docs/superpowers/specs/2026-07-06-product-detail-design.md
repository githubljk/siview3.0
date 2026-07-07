# 产品详情页设计（属性/指令/事件 Tab 管理）

## 背景

产品管理列表页（`/project-core/product`）目前操作列只有「编辑/删除」。需要增加「详情」按钮，跳转到产品详情页，顶部展示产品信息横栏，下方 3 个 Tab（产品属性、产品指令、产品事件）分别做 CRUD。

## 现状盘点（无需新建，直接复用）

- **API**（`src/api/project-core/product.ts`）：`listProductAttribute/createProductAttribute/updateProductAttribute/deleteProductAttribute/batchDeleteProductAttribute` 已实现；指令、事件同理。
- **类型**（`typings/type/project/product.ts`）：`ProductAttributeVO` / `ProductCommandVO` / `ProductEventVO` 已定义。
- **枚举**（`src/enums/project/product-enums.ts`）：`DataTypeEnum`+`DATA_TYPE_OPTIONS`+`DATA_TYPE_LABEL`、`SourceEnum`+`SOURCE_OPTIONS`+`SOURCE_LABEL`+`SOURCE_TAG_TYPE`、`EventTypeEnum`+`EVENT_TYPE_OPTIONS`+`EVENT_TYPE_LABEL`+`EVENT_TYPE_TAG_TYPE` 已定义。
- **公共组件**：`CommonModal`、`NDataTable`、`NForm` 等已在产品类型属性页中验证可用。

## 目标

1. 产品列表表格操作列新增「详情」按钮 → `router.push` 到 `/project-core/product/detail/:productId`。
2. 新建详情页 `views/project-core/product/detail/index.vue`：
   - 顶部产品信息横栏（返回按钮 + 产品名称 + sign + 产品类型 + 状态 + 描述）。
   - 下方 `NTabs` 切换 3 个子组件：`AttributeTab` / `CommandTab` / `EventTab`。
3. 3 个 Tab 子组件复用同一套模式：工具栏（搜索 + 新增）+ 表格 + FormModal 弹窗，照搬 `product-type/attribute/` 的代码骨架。

## 文件结构

```
src/views/project-core/product/
  index.vue                     # 修改：操作列加「详情」按钮
  ProductFormModal.vue          # 已有，不动
  detail/
    index.vue                   # 新建：详情页（信息横栏 + NTabs）
    AttributeTab.vue            # 新建：属性 Tab（表格 + 弹窗触发）
    CommandTab.vue              # 新建：指令 Tab
    EventTab.vue                # 新建：事件 Tab
    AttributeFormModal.vue      # 新建：属性表单弹窗
    CommandFormModal.vue         # 新建：指令表单弹窗
    EventFormModal.vue           # 新建：事件表单弹窗

src/router/index.ts             # 修改：注册 product/detail/:productId 静态路由
```

## 路由

在 `src/router/index.ts` 的 `ProjectDetailRouteRoot.children.push(...)` 中追加（与 `product-type/attribute/:typeId` 同样的静态子路由模式）：

```ts
{
  path: 'product/detail/:productId',
  name: 'product-detail',
  component: () => import('@/views/project-core/product/detail/index.vue'),
  meta: { title: '产品详情', hideBreadcrumb: true },
}
```

## 组件设计

### `detail/index.vue`（详情页容器）

- 路由参数取 `productId`。
- 调用 `getProductDetail(productId)` 加载顶部信息横栏。
- 顶部：返回按钮 + 产品名 + sign + 产品类型名 + 状态 Tag + 描述。
- 下方：`NTabs` 渲染 3 个 tab，每个 tab 渲染对应子组件，传 `:product-id="productId"`。
- 不做 tab 懒加载（3 个组件都很轻，直接渲染）。

### `AttributeTab.vue` / `CommandTab.vue` / `EventTab.vue`

三个组件结构一致，差异只在字段和 API：

- props: `{ productId: number }`
- 本地 state：`loading`、`tableData`、`searchKey`、`showModal`、`modalMode`、`modalInitialData`。
- `loadData()` 调用对应 `listXxx(productId)`。
- 表格列：
  - **属性**：attrKey / name / dataType（Tag）/ unit / source（Tag）/ sort / 操作
  - **指令**：cmdKey / name / sort / inputParams（JSON 缩略）/ outputParams（JSON 缩略）/ 操作
  - **事件**：eventKey / name / eventType（Tag）/ sort / params（JSON 缩略）/ 操作
- 操作列：编辑 + 删除（NPopconfirm）。
- JSON 字段在表格里用 `JSON.stringify` 截断显示，弹窗里用 `NInput` textarea 编辑。

### FormModal 三件套

照搬 `AttributeFormModal.vue`（来自 product-type）的模式：

- props: `visible` / `mode` / `productId` / `initialData`
- emits: `update:visible` / `submit`
- `watch(props.visible)` 初始化表单。
- `handleConfirm` 调用 `createXxx(productId, form)` 或 `updateXxx(productId, form)`。

字段：
- **属性**：attrKey（编辑禁用）/ name / dataType（Select）/ unit / source（Select）/ sort
- **指令**：cmdKey（编辑禁用）/ name / sort / inputParams（textarea JSON）/ outputParams（textarea JSON）
- **事件**：eventKey（编辑禁用）/ name / eventType（Select）/ sort / params（textarea JSON）

JSON 字段编辑：textarea 输入字符串，提交前 `JSON.parse` 校验，失败提示「参数必须是合法 JSON」。空字符串转为 `undefined` 不提交。

## 错误处理

- API 报错：`console.error` + `window.$message?.error(默认提示)`，沿用现有模式。
- 表单校验错误：抽取 `error.fields` 拼接 message（沿用 `AttributeFormModal` 的处理函数）。
- JSON 解析错误：在 `handleConfirm` 内 try/catch，`window.$message?.error('输入参数必须是合法 JSON')`。

## 不做的事（YAGNI）

- 不做 tab 内分页（接口返回的是 list，不是 page）。
- 不做 tab 懒加载。
- 不做产品信息横栏的编辑（只展示）。
- 不引入新的 store / hooks（数据都在子组件内部闭环，没有跨组件共享状态需求）。
- 不动已有的 `ProductFormModal`（产品新增/编辑弹窗）。
