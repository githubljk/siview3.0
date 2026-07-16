# 角色 API 权限配置页面改造设计

- 日期：2026-07-15
- 页面：`src/views/system/role-api/index.vue`
- 目标：从「加载全部微服务做 Tabs」改为「先加载角色已绑定应用 -> 展开为服务 Tabs -> 每服务 Tab 勾选接口权限」，并支持新增/解绑服务、切 Tab 自动保存。

## 1. 核心概念与数据来源

- **应用与服务关系**：应用(AppVO, appKey) 包含多个微服务(Service, serviceCode)，即 1:N。
- **角色绑定粒度**：应用级。绑定/解绑通过 `assignRoleApps({ roleId, appKeys })`，接收 appKey 列表。
- **Tabs 展示粒度**：服务级(serviceCode)。从已绑定 appKeys 展开其 `serviceCodes` 得到服务 Tabs。
- **权限查询**：复用现有 `getRolePermissionIds(roleId)` 一次性拿全部已绑权限ID(number[])，前端按当前 Tab 服务的权限ID做交集回显勾选。
- **服务所属应用解析**：在 `allApps` 中找 `serviceCodes.includes(serviceCode)` 的 app，取其 `appKey`。假设一个 serviceCode 唯一属于一个 app；若被多个 app 依赖，取第一个匹配并在代码注释说明此假设。

## 2. 模块划分

```
src/
  api/system/
    role-api.ts              # 复用 assignRolePermissions / getRolePermissionIds，无新增
  hooks/role/
    useRoleApiPermission.ts  # 核心 composable：加载/绑定/解绑/保存/勾选状态
  views/system/role-api/
    index.vue                # 页面：纯展示 + 事件转发
    components/
      ServiceAddButton.vue   # ➕按钮 + 下拉未绑定服务勾选
```

- **不引入 pinia store**：页面级临时状态（随 roleId 变化、离开即销毁），与现有 role-menu/role-app 页面风格一致。
- **➕按钮抽独立子组件**：下拉 + 多选 + 确认交互较复杂，抽成 `ServiceAddButton.vue`，页面 index.vue 保持清爽。

## 3. 数据流与加载顺序

### 初始化 `loadData()`
1. `getRoleDetail(roleId)` — 角色基本信息（页面标题）
2. `getRoleAppKeys(roleId)` — 角色已绑定应用标识 `string[]`
3. `getRolePermissionIds(roleId)` — 角色全部已绑权限ID `number[]`，存为 `Set<number>`
4. `getAppList()` — 全部应用（含 appKey + serviceCodes），用于展开 Tabs 和查找服务所属应用
5. `getServiceList()` — 全部微服务（含 serviceCode + serviceName），用于 Tab 显示名和新增下拉
6. 默认选中第一个服务 Tab，懒加载其权限：`getPermissionsByServiceCode(serviceCode)`

步骤 1-5 可用 `Promise.all` 并行（无依赖），步骤 6 依赖 4-5 完成。

### 展开逻辑（appKeys -> 服务 Tabs）
```
已绑定 appKeys
  -> 在 allApps 中找到这些 app
  -> 收集每个 app.serviceCodes
  -> 在 allServices 中找到对应 serviceName
  -> 去重 + 按 serviceName 排序 -> 服务 Tabs 列表
```

### Tab 内勾选回显
- Tab 懒加载得到该服务的 `Permission[]`
- 已勾选 = `boundPermissionIds` 集合中包含的 `perm.id`

### 保存触发时机（切 Tab 保存 + 保留按钮）
- 切换 Tab 前，若当前 Tab 有未保存变更 -> `assignRolePermissions({ roleId, permissionIds: [...boundPermissionIds] })` 全量保存
- 返回按钮 `handleBack()` 若有未保存变更 -> 保存后跳转
- 保留顶部「保存」按钮 -> 手动全量保存

### 新增服务流（➕按钮）
1. ➕ 下拉展示未绑定服务 = 全部服务 - 已展开为 Tab 的服务
2. 用户多选服务 -> 点确认
3. 找到每个选中服务所属 appKey -> `assignRoleApps({ roleId, appKeys: [...已绑定, ...新增] })`
4. 绑定成功后重新展开服务 Tabs（新增服务的同应用其他服务若未被绑定也会一并出现）
5. 自动选中新加入的第一个 Tab

### 解绑服务流（Tab 关闭按钮）
1. 点击 Tab 关闭 -> 弹确认对话框
2. 找到该服务所属 appKey -> `assignRoleApps({ roleId, appKeys: 已绑定去除该 appKey })`
3. 清空 `boundPermissionIds` 中该应用下所有服务的权限（避免脏数据）
4. 刷新 Tabs 列表

## 4. Hook 设计：`useRoleApiPermission(roleId: Ref<number>)`

### 响应式状态
```ts
roleInfo: Reactive<Partial<Role>>                 // { roleName, roleKey }
allApps: Ref<AppVO[]>                              // 全部应用
allServices: Ref<Service[]>                        // 全部微服务
boundAppKeys: Ref<Set<string>>                     // 角色已绑定应用
serviceTabs: Ref<ServiceTabItem[]>                // 展开后的服务 Tab 列表
activeServiceCode: Ref<string>                    // 当前选中 Tab
boundPermissionIds: Ref<Set<number>>              // 角色已绑权限ID（用户可修改）
originalBoundIds: Ref<Set<number>>                 // 原始快照（检测变更）
tabPermissions: Ref<Map<string, Permission[]>>    // 服务Code -> 权限列表(懒加载缓存)
tabLoaded: Ref<Set<string>>                       // 已加载权限的服务Code
loading: Ref<boolean>                              // 全局加载
tabLoading: Ref<boolean>                           // Tab 权限加载
saveLoading: Ref<boolean>                          // 保存中
addLoading: Ref<boolean>                           // 新增服务中
```

### 内部类型（仅本页面用，定义在 composable 文件内）
```ts
interface ServiceTabItem {
  serviceCode: string
  serviceName: string
  appKey: string          // 所属应用标识（解绑时用）
  loaded: boolean         // 权限是否已加载
}
```

### 方法
```ts
loadData()                                       // 初始化加载（6步）
loadTabPermissions(serviceCode: string)          // 懒加载某服务权限
handleTabChange(serviceCode: string)             // 切Tab前保存 + 懒加载目标
handlePermissionCheck(permId, checked)           // 单个勾选/取消
handleTabCheckAll(checked)                       // 当前Tab全选/取消
handleSave()                                     // 手动全量保存 -> assignRolePermissions
handleAddServices(serviceCodes: string[])        // 新增服务 -> assignRoleApps + 刷新Tabs
handleRemoveService(serviceCode: string)         // 解绑服务 -> assignRoleApps + 清权限 + 刷新Tabs
handleBack()                                     // 离开前保存 + 路由跳转
```

### 计算属性
```ts
currentTabPermissions: ComputedRef<Permission[]>         // 当前Tab权限列表
currentTabCheckAll: ComputedRef<boolean>                 // 当前Tab是否全选
currentTabIndeterminate: ComputedRef<boolean>           // 当前Tab是否半选
hasChanges: ComputedRef<boolean>                         // 是否有未保存变更
unbindServices: ComputedRef<Service[]>                  // 未绑定服务（➕下拉用）
```

## 5. 组件设计

### `index.vue`（页面）
- 顶部头部卡片：返回按钮 + 角色名 + 保存按钮（`hasChanges` 控制 disabled）
- 工具栏卡片：当前 Tab 全选复选框 + 已选计数
- 内容卡片：`NTabs`（type=card）+ 每个服务 Tab Pane，Tab 标签右侧带关闭按钮（`tab-closeable`），Tabs 右侧追加 ➕ `ServiceAddButton`
- 权限列表：每个权限项 = 复选框 + 名称 + 方法 Tag + URL
- 空状态：未绑定任何服务时引导用户点 ➕

### `ServiceAddButton.vue`
- Props：`unbindServices: Service[]`、`loading: boolean`
- Emits：`add(serviceCodes: string[])`
- UI：`NButton`（quaternary，圆形 ➕）+ `NPopover`/`NDropdown` 内嵌 `NCheckboxGroup` + 确认/取消按钮
- 多选服务后点确认，emit `add`

## 6. 错误处理

- 遵循项目现有模式：每个异步操作 try-catch，`window.$message?.error('xxx失败')` 提示，`console.error` 记录
- 初始化失败：显示错误状态，不自动跳转（保留 roleId 让用户重试）
- 保存失败：保留当前勾选状态不回滚，提示错误让用户重试
- 新增/解绑失败：不更新 Tabs，提示错误
- Tab 权限懒加载失败：该 Tab 显示空状态 + 错误提示，不阻塞切换
- 离开页面有未保存变更时：保存失败则阻止跳转并提示

## 7. 文件清单

| 文件 | 操作 | 说明 |
|---|---|---|
| `src/hooks/role/useRoleApiPermission.ts` | 新建 | 核心 composable |
| `src/views/system/role-api/index.vue` | 重写 | 纯展示 + 事件转发 |
| `src/views/system/role-api/components/ServiceAddButton.vue` | 新建 | ➕按钮子组件 |

无新增 API、无新增类型文件、无新增枚举文件（ServiceTabItem 仅本页面用，定义在 composable 内）。

## 8. 已有问题处理

- `permission.ts:81` 的 `getRolePermissionIds`（URL `/permission/roleIds`）与 `role-api.ts` 同名函数（URL `/role/permissionIds/{roleId}`）重复。页面统一用 `role-api.ts` 版本，`permission.ts` 中的重复函数添加 `@deprecated` 注释但不删除（避免破坏其他引用）。

## 9. 边界情况

- **serviceCode 被多个 app 依赖**：取第一个匹配的 app 的 appKey，代码注释说明此假设。
- **新增服务所属应用已被部分绑定**：assignRoleApps 传全量 appKeys（已绑定 + 新增），后端全量替换，幂等。
- **解绑应用后该应用其他服务 Tab 消失**：符合预期，绑定是应用级。
- **角色未绑定任何应用**：显示空状态 + 引导点 ➕ 新增。
- ** roleId 缺失**：`window.$message?.warning` + `handleBack()`，与现有行为一致。
