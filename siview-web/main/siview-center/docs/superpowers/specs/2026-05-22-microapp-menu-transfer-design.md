---
name: 子应用菜单传递设计
description: 基座应用向子应用传递菜单信息的设计方案（修正版）
created_at: 2026-05-22
updated_at: 2026-05-22
type: project
---

# 基座应用向子应用传递菜单信息设计方案（修正版）

## 背景

当前微前端架构中，基座应用（siview-base）通过qiankun框架注册子应用。子应用加载时，基座应用通过props传递`appInfo`和`appName`，但未传递菜单信息。

需求：基座应用应该保存子应用的菜单信息，并在加载子应用时正确下发。

## 架构现状分析

### 当前架构实际情况

经过代码探索，发现实际架构如下：

1. **菜单管理位置**：
   - ❌ 菜单数据不在`userStore`中
   - ✅ 菜单数据在`asyncRouteStore`中，字段为`menuTree`
   - ✅ 菜单获取逻辑在`asyncRouteStore.requestMenus()`方法中
   - ✅ 菜单处理逻辑（过滤按钮、构建路径、加载图标）已在asyncRouteStore中实现

2. **子应用props接收机制**：
   - ✅ 子应用有专门的`subAppInfoStore`管理从基座接收的信息
   - ✅ `initFromBaseApp(props)`方法已处理`appInfo`、`data`、`methods`
   - ❌ 未处理`menus`字段

3. **子应用菜单使用情况**：
   - ❓ 子应用`subs/siview-iot/src/`中无menu相关文件
   - ❓ 子应用可能不使用菜单，或有自己的菜单获取逻辑

### 原设计方案错误

原设计方案存在以下错误：

1. ❌ 建议在`userStore`中新增`menuTree`字段（与asyncRouteStore冲突）
2. ❌ 未考虑asyncRouteStore已有的菜单管理逻辑
3. ❌ 未考虑子应用subAppInfoStore已有的props接收机制
4. ❌ 未考虑菜单路径的完整构建逻辑（基座前缀`/siview-base`）

## 修正后的设计方案

### 方案选择

采用**修正方案：在asyncRouteStore中管理菜单传递**，理由：

1. ✅ asyncRouteStore已有完整的菜单管理逻辑，避免重复实现
2. ✅ 符合单一数据源原则，菜单数据集中管理
3. ✅ 与现有架构一致，减少改动范围
4. ✅ asyncRouteStore的菜单处理逻辑（过滤、路径构建、图标加载）可直接复用

### 整体架构

```
后端 API (getMenuTree)
  ↓
asyncRouteStore.requestMenus()
  ↓
asyncRouteStore.menuTree (已存在)
  ↓
asyncRouteStore.getMenusByAppKey(appKey) (新增getter)
  ↓
buildMicroAppConfig -> props.menus
  ↓
子应用 subAppInfoStore.initFromBaseApp(props) (新增menus处理)
```

**数据流**：
- 基座应用通过`asyncRouteStore.requestMenus()`获取完整菜单树（已有）
- 菜单树存储在`asyncRouteStore.menuTree`字段中（已有）
- 新增`asyncRouteStore.getMenusByAppKey(appKey)` getter按应用过滤菜单（新增）
- 在`buildMicroAppConfig()`中，调用getter获取子应用菜单，通过props传递（新增）
- 子应用在`subAppInfoStore.initFromBaseApp()`中接收并存储菜单（新增）

### 关键发现：菜单路径处理

**重要**：asyncRouteStore的`buildFullPaths`方法已为所有菜单路径添加基座前缀：

```typescript
// asyncRouteStore.buildFullPaths() (已存在)
menu.fullPath = BASE_PATH + currentPath.replace(/\/+/g, '/')
// BASE_PATH = '/siview-base'
```

这意味着：
- 子应用接收的菜单路径格式为：`/siview-base/siview-iot/xxx`
- 子应用可以直接使用这些路径，无需再次处理

### 数据结构调整

#### asyncRouteStore 新增 getter

在`src/store/modules/asyncRoute.ts`中新增getter：

```typescript
// src/store/modules/asyncRoute.ts

export const useAsyncRouteStore = defineStore({
  id: 'async-route',
  state: (): IAsyncRouteState => ({
    menus: [],
    menuTree: [],          // 已存在：完整菜单树
    menuOptions: [],
    toUpdateMenus: boolean,
  }),
  getters: {
    // 已存在的getters...
    getMenuTree(): MenuTree[] {
      return this.menuTree || []
    },

    // 新增：按appKey过滤子应用菜单
    getMenusByAppKey(): (appKey: AppKeyEnum) => MenuTree[] {
      return (appKey: AppKeyEnum) => {
        return this.filterMenuTreeByAppKey(this.menuTree, appKey)
      }
    },
  },
  actions: {
    // 已存在的actions...

    // 新增：递归过滤菜单树，只保留指定appKey的菜单
    filterMenuTreeByAppKey(menuTree: MenuTree[], appKey: AppKeyEnum): MenuTree[] {
      return menuTree
        .filter(menu => menu.appKey === appKey)
        .map(menu => ({
          ...menu,
          // 保留原有的fullPath（已包含基座前缀）
          children: menu.children
            ? this.filterMenuTreeByAppKey(menu.children, appKey)
            : []
        }))
    },
  }
})
```

**说明**：
- `menuTree`字段已存在，无需新增
- `requestMenus()`方法已存在，无需新增
- 只需新增`getMenusByAppKey` getter和`filterMenuTreeByAppKey`辅助方法

#### MicroAppConfig props 新增字段

在`src/plugins/micro-frontend/config.ts`中，props类型定义新增menus字段：

```typescript
// src/plugins/micro-frontend/config.ts

export interface MicroAppConfig {
  name: string
  appKey: string
  entry: string
  container: string
  activeRule: string
  props?: {
    appInfo: App
    appName: string
    menus?: MenuTree[]  // 新增：子应用菜单树（可选）
  } & Record<string, any>  // 保留其他props的灵活性
}
```

#### 子应用 subAppInfoStore 新增字段

在`subs/siview-iot/src/store/modules/subAppInfo.ts`中新增菜单字段：

```typescript
// subs/siview-iot/src/store/modules/subAppInfo.ts

export interface ISubAppInfoState {
  appInfo: AppType | null
  appKey: string
  baseAppKey: string
  routePrefix: string
  baseData: Record<string, any>
  baseMethods: Record<string, Function>
  initialized: boolean
  menus: MenuTree[]  // 新增：子应用菜单树
}

export const useSubAppInfoStore = defineStore({
  id: 'sub-app-info',
  state: (): ISubAppInfoState => ({
    // 已存在的字段...
    menus: [],  // 新增
  }),
  getters: {
    // 已存在的getters...

    // 新增：获取子应用菜单
    getMenus(): MenuTree[] {
      return this.menus
    },
  },
  actions: {
    initFromBaseApp(props: any) {
      // 已存在的处理逻辑...

      // 新增：处理菜单信息
      if (props?.menus) {
        this.setMenus(props.menus)
        console.log('[SubAppInfo] 接收到菜单:', props.menus.length)
      }
    },

    // 新增：设置菜单
    setMenus(menus: MenuTree[]) {
      this.menus = menus
    },

    clear() {
      // 已存在的清空逻辑...
      this.menus = []  // 新增：清空菜单
    },
  }
})
```

### 核心实现逻辑

#### 步骤一：确认菜单获取时机（已存在）

**现状**：
- 菜单获取逻辑已在`asyncRouteStore.requestMenus()`中实现
- 在路由守卫或应用初始化时调用

**无需改动**：菜单获取时机已经正确，无需新增逻辑。

#### 步骤二：修改 buildMicroAppConfig

在`src/plugins/micro-frontend/config.ts`中修改props构建逻辑：

```typescript
// src/plugins/micro-frontend/config.ts

import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'

export function buildMicroAppConfig(app: App): MicroAppConfig | null {
  const entry = getAppEntry(app)
  if (!entry) {
    console.warn(`子应用 ${app.appKey} 缺少 entry URL`)
    return null
  }

  const appName = app.appKey

  // 新增：从asyncRouteStore获取子应用菜单
  const asyncRouteStore = useAsyncRouteStoreWithOut()
  const menus = asyncRouteStore.getMenusByAppKey(app.appKey as AppKeyEnum)

  console.log(`[微前端-config] 子应用 ${app.appKey} 菜单数量: ${menus.length}`)

  return {
    name: appName,
    appKey: app.appKey,
    entry: entry,
    container: `#${MICRO_APP_CONTAINER_PREFIX}${app.appKey}`,
    activeRule: `/${BASE_APP_KEY}/${app.appKey}`,
    props: {
      ...DEFAULT_MICRO_APP_CONFIG,
      appInfo: app,
      appName: appName,
      menus: menus,  // 新增：传递菜单信息
    },
  }
}
```

#### 步骤三：子应用接收菜单（已在subAppInfoStore中处理）

子应用的`subAppInfoStore.initFromBaseApp(props)`方法已统一处理props，只需在其中新增菜单处理逻辑（已在数据结构调整中说明）。

**无需在mount中单独处理**：子应用的mount方法中已调用`subAppInfoStore.initFromBaseApp(props)`，无需额外修改。

### 完整数据流程

```
用户登录
  ↓
路由守卫：获取用户信息、应用列表、菜单树
  ↓
asyncRouteStore.requestMenus() (已存在)
  ↓
asyncRouteStore.menuTree (已存在)
  ↓
初始化微前端 setupMicroFrontend()
  ↓
注册子应用 registerChildApps()
  ↓
构建子应用配置 buildMicroAppConfigs()
  - buildMicroAppConfig(app1)
    -> asyncRouteStore.getMenusByAppKey(app1.appKey)
    -> props.menus = menus
  - buildMicroAppConfig(app2)
    -> asyncRouteStore.getMenusByAppKey(app2.appKey)
    -> props.menus = menus
  ↓
注册到qiankun registerMicroApps()
  ↓
启动qiankun startQiankun()
  ↓
用户访问子应用 /siview-base/siview-iot/xxx
  ↓
子应用mount -> props传递给subAppInfoStore.initFromBaseApp()
  ↓
subAppInfoStore.setMenus(props.menus)
  ↓
子应用可通过subAppInfoStore.getMenus()使用菜单
```

### 错误处理和边界情况

#### 1. 菜单获取失败（已存在处理逻辑）

**现状**：`asyncRouteStore.requestMenus()`已处理菜单获取失败：

```typescript
// asyncRouteStore.requestMenus() 第83行
if (isEmpty(data)) throw new Error('您没有权限访问本系统')
```

**子应用处理**：
- 如果菜单获取失败，asyncRouteStore.menuTree为空数组
- 子应用接收空菜单数组`[]`
- 子应用应该自行处理无菜单的情况

#### 2. 子应用没有菜单

- `getMenusByAppKey()`返回空数组`[]`
- 不抛出错误，不影响子应用加载
- 子应用应该检查`menus.length`，自行处理

#### 3. 菜单树为空

- 用户无任何权限时，菜单树为空
- asyncRouteStore.requestMenus()会抛出错误："您没有权限访问本系统"
- 但如果只是某些子应用无菜单，不影响其他子应用加载

#### 4. 子应用未使用菜单

- 子应用不使用menus时，不影响子应用
- 子应用应该容错处理：检查menus是否存在和是否为空

#### 5. 菜单更新场景

**菜单更新时机**：
- 权限更新或角色切换时，需要重新获取菜单

**处理方案**：
```typescript
// 在asyncRouteStore中重新调用requestMenus()
async function reloadMenus() {
  const asyncRouteStore = useAsyncRouteStoreWithOut()
  await asyncRouteStore.requestMenus()  // 重新获取菜单

  // 清空并重新注册子应用（已存在的reloadChildApps函数）
  const vueApp = getCurrentVueApp()
  await reloadChildApps(vueApp)  // 会重新调用buildMicroAppConfig，传递新菜单
}
```

#### 6. 性能考虑

- 菜单树通常不超过几百个节点，过滤性能影响不大
- `filterMenuTreeByAppKey`使用递归过滤，性能可接受（<10ms）
- 可考虑按appKey预先分组缓存（可选优化，但增加复杂度）

### 测试场景

#### 正常场景

- ✅ 用户登录后，菜单树已正确存储到asyncRouteStore
- ✅ `getMenusByAppKey()`正确过滤出子应用菜单
- ✅ 子应用注册时，props.menus正确传递
- ✅ 子应用mount时，subAppInfoStore正确接收菜单
- ✅ 菜单树形结构完整保留，fullPath已包含基座前缀

#### 边界场景

- ✅ 子应用无菜单时，接收空数组但不报错
- ✅ 菜单树为空时，asyncRouteStore.requestMenus()抛出权限错误
- ✅ 子应用不使用菜单时，不影响子应用加载
- ✅ 子应用subAppInfoStore已有menus字段时，可以正常接收

#### 性能测试

- ✅ 菜单树包含100+节点时，过滤性能正常（<10ms）
- ✅ 注册多个子应用时，每个都正确获取各自的菜单

#### 兼容性测试

- ✅ 已存在的子应用（未使用menus）不受影响
- ✅ 新的子应用（使用menus）正常工作
- ✅ 子应用subAppInfoStore的clear()方法会清空menus

### 实现清单

#### 基座应用改动

需要修改的文件：

1. `src/store/modules/asyncRoute.ts`
   - ✅ 新增`getMenusByAppKey(appKey)` getter
   - ✅ 新增`filterMenuTreeByAppKey(menuTree, appKey)` 辅助方法
   - ✅ menuTree字段已存在，无需新增
   - ✅ requestMenus()方法已存在，无需新增

2. `src/plugins/micro-frontend/config.ts`
   - ✅ 修改`buildMicroAppConfig`，导入`useAsyncRouteStoreWithOut`
   - ✅ 调用`asyncRouteStore.getMenusByAppKey(app.appKey)`获取菜单
   - ✅ 在props中新增`menus`字段

3. 类型定义（部分已存在）
   - ✅ `typings/type/system/menu.ts` - MenuTree类型已存在
   - ✅ MenuTree类型中的appKey字段已存在
   - ✅ MicroAppConfig props类型需新增menus字段

#### 子应用改动

需要修改的文件：

4. `subs/siview-iot/src/store/modules/subAppInfo.ts`
   - ✅ 新增`menus: MenuTree[]`字段
   - ✅ 新增`getMenus` getter
   - ✅ 新增`setMenus(menus)` action
   - ✅ 在`initFromBaseApp(props)`中处理`props.menus`
   - ✅ 在`clear()`中清空menus字段

5. 类型定义
   - ✅ 需导入MenuTree类型：`import type { MenuTree } from '...'`

### Why

**为什么需要在基座应用中保存并下发子应用菜单？**

1. **权限统一管理**：菜单是用户权限的一部分，基座应用统一管理用户权限，避免子应用重复请求
2. **数据一致性**：基座应用获取的菜单数据是权威的，子应用直接使用，避免数据不一致
3. **性能优化**：子应用无需单独请求菜单，减少HTTP请求，提升加载速度
4. **架构清晰**：基座应用作为"主控方"，向子应用传递必要的上下文信息（包括菜单）
5. **路径统一**：asyncRouteStore已为所有菜单路径添加基座前缀，子应用无需再次处理

**为什么选择在asyncRouteStore而不是userStore中管理菜单传递？**

1. ✅ asyncRouteStore已有完整的菜单管理逻辑，避免重复实现
2. ✅ menuTree字段已在asyncRouteStore中，符合单一数据源原则
3. ✅ requestMenus()方法已实现菜单获取和处理逻辑
4. ✅ buildFullPaths()方法已为菜单路径添加基座前缀，无需再次处理
5. ✅ 改动范围小，只需新增getter和辅助方法

### How to apply

**如何应用这个设计？**

1. **基座应用改动**：
   - 在asyncRouteStore中新增getter和辅助方法（不改动现有逻辑）
   - 在buildMicroAppConfig中调用getter获取菜单并传递（新增逻辑）

2. **子应用改动**：
   - 在subAppInfoStore中新增menus字段和相关方法（新增字段）
   - 在initFromBaseApp中处理props.menus（新增逻辑）

3. **调用时机**：
   - 菜单获取时机不变，沿用asyncRouteStore.requestMenus()的现有时机
   - 子应用注册时自动传递菜单，无需额外调用

4. **后续扩展**：
   - 如果需要菜单更新，重新调用asyncRouteStore.requestMenus()并reloadChildApps()
   - 子应用通过subAppInfoStore.getMenus()获取菜单，无需额外逻辑

### 补充说明

#### 菜单的appKey字段

**现状**：MenuTree类型中的appKey字段已存在：

```typescript
// typings/type/system/menu.ts 第118行
export interface MenuTree {
  // ...
  appKey: AppKeyEnum
}
```

**验证**：需要确认后端返回的菜单数据中，appKey字段是否正确标识了子应用。如果appKey字段未正确设置，过滤逻辑会返回空数组。

#### 子应用是否需要菜单

**问题**：子应用subs/siview-iot/src/中无menu相关文件，可能不使用菜单。

**建议**：
- 先实现基座应用的下发逻辑（不影响子应用）
- 子应用可选择是否使用menus字段
- 如果子应用不需要菜单，props.menus为空数组也不影响加载

#### 菜单路径的使用

**现状**：asyncRouteStore已为菜单构建完整路径：

```typescript
menu.fullPath = BASE_PATH + currentPath  // 格式：/siview-base/siview-iot/xxx
```

**子应用使用**：
- 子应用可直接使用fullPath作为路由路径
- 无需再次处理路径前缀
- 如果子应用有自己的路由逻辑，需要考虑fullPath的基座前缀