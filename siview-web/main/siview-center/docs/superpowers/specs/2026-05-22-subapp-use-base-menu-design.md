---
name: 子应用使用基座菜单设计方案
description: 子应用使用基座下发的菜单数据，通过路径转换实现正确路由匹配
created_at: 2026-05-22
type: project
---

# 子应用使用基座菜单设计方案

## 背景

当前微前端架构中，基座应用已实现向子应用传递菜单信息的功能：
- 基座应用通过 `asyncRouteStore.getMenusByAppKey(appKey)` 获取子应用菜单
- 通过 `buildMicroAppConfig` 的 `props.menus` 下发给子应用
- 子应用通过 `subAppInfoStore.initFromBaseApp(props)` 接收并存储菜单

**问题：** 子应用的 BaseLayout.vue 仍在使用 `asyncRouteStore.getMenuOptions` 渲染菜单，而不是使用基座下发的 `subAppInfoStore.menus`。导致：
1. 菜单路径包含基座前缀：`/siview-base/siview-iot/dashboard`
2. 子应用路由器使用相对路径：`/dashboard`
3. 路径不匹配，点击菜单后页面 404

**核心原因：** 子应用没有使用基座下发的菜单数据，也没有进行路径转换。

## 设计方案

### 方案选择

采用**方案：子应用使用基座菜单 + 路径转换**，理由：

1. **单一数据源**：菜单数据由基座统一管理，子应用直接使用，无需额外请求
2. **路径转换简单**：只需剥离路由前缀，将完整路径转换为子应用本地路径
3. **一致性**：与基座菜单保持一致，权限控制由基座统一处理
4. **性能优化**：子应用无需单独请求菜单接口，减少 HTTP 请求

### 整体架构

```
基座应用 asyncRouteStore.getMenusByAppKey('siview-iot')
  ↓ props.menus (fullPath: /siview-base/siview-iot/dashboard)
子应用 mount → subAppInfoStore.initFromBaseApp(props)
  ↓ subAppInfoStore.menus (已存储)
子应用 BaseLayout → subAppInfoStore.getMenuOptionsWithLocalPaths()
  ↓ 路径转换: stripRoutePrefix()
  ↓ fullPath /siview-base/siview-iot/dashboard → localPath /dashboard
  ↓ 生成 MenuOption[] 用于 NMenu 渲染
NMenu 渲染 → 点击菜单 → handleMenuSelect → router.push('/dashboard')
子应用路由匹配成功 ✓
```

**关键点：**
- 子应用**不再调用** `asyncRouteStore.requestMenus()` 获取菜单
- 菜单数据**唯一来源**：`subAppInfoStore.menus`（基座下发）
- 路径转换：剥离 `routePrefix`（如 `/siview-base/siview-iot/`），得到本地路径

### 核心逻辑

#### 路径转换逻辑

**输入：** 基座下发的菜单 fullPath，如 `/siview-base/siview-iot/dashboard`

**处理：** 剥离路由前缀 `routePrefix = /siview-base/siview-iot`

**输出：** 子应用本地路径 `/dashboard`

```typescript
// subAppInfoStore.stripRoutePrefix(fullPath: string)
stripRoutePrefix(fullPath: string): string {
  // fullPath: /siview-base/siview-iot/dashboard
  // routePrefix: /siview-base/siview-iot
  // result: /dashboard
  if (!this.routePrefix) return fullPath
  if (fullPath.startsWith(this.routePrefix)) {
    const stripped = fullPath.slice(this.routePrefix.length)
    return stripped || '/'
  }
  return fullPath
}
```

#### 菜单选项生成逻辑

将基座下发的 `MenuTree[]` 转换为 Naive UI NMenu 的 `MenuOption[]` 格式：

```typescript
// subAppInfoStore.getMenuOptionsWithLocalPaths(): MenuOption[]
getMenuOptionsWithLocalPaths(): MenuOption[] {
  if (!this.menus.length) return []
  return this.transformMenusToOptions(this.menus)
}

// 递归转换菜单树
transformMenusToOptions(menus: MenuTree[]): MenuOption[] {
  return menus.map(menu => {
    // 剥离路由前缀，得到本地路径
    const localPath = this.stripRoutePrefix(menu.fullPath || '')

    return {
      key: localPath,            // 用于菜单选中状态和路由跳转
      label: menu.menuName || menu.label,
      icon: menu.iconComp,       // 基座已加载的图标组件
      children: menu.children
        ? this.transformMenusToOptions(menu.children)
        : undefined
    }
  })
}
```

### 文件改动

#### 1. subAppInfoStore.ts - 新增菜单选项生成方法

**文件：** `subs/siview-iot/src/store/modules/subAppInfo.ts`

**改动：**
- 新增 `getMenuOptionsWithLocalPaths()` getter
- 新增 `transformMenusToOptions()` helper 方法
- 新增 `stripRoutePrefix()` helper 方法

**改动位置：** getters 部分（约第 51-103 行）和 actions 部分

#### 2. BaseLayout.vue - 使用 subAppInfoStore 的菜单

**文件：** `subs/siview-iot/src/layout/BaseLayout.vue`

**改动：**
- 导入 `useSubAppInfoStoreWithOut` 替代 `useAsyncRouteStoreWithOut`（菜单相关）
- `menuOptions` computed 使用 `subAppInfoStore.getMenuOptionsWithLocalPaths()`
- `breadcrumbItems` computed 使用 `subAppInfoStore.getMenus` 并转换路径
- 移除对 `asyncRouteStore.getMenuTree` 的依赖（菜单部分）

**改动位置：**
- 第 18-19 行：导入语句
- 第 28 行：store 引用
- 第 47-49 行：menuOptions computed
- 第 54-88 行：breadcrumbItems 和 findBreadcrumbItems

### 边界情况处理

#### 1. 菜单尚未加载

**场景：** 子应用刚 mount，props 尚未处理完成

**处理：**
- `subAppInfoStore.menus` 为空数组 `[]`
- `getMenuOptionsWithLocalPaths()` 返回 `[]`
- NMenu 渲染空菜单 → 等待 props 处理完成

#### 2. 外部链接菜单

**场景：** 菜单 fullPath 为外部 URL（如 `http://example.com`）

**处理：**
- `stripRoutePrefix()` 检测不以 `routePrefix` 开头，返回原路径
- `handleMenuSelect()` 检测 URL，使用 `window.open(key, '_blank')`
- 保持原有外部链接处理逻辑

#### 3. 多级嵌套菜单

**场景：** 菜单有 children，形成多级树结构

**处理：**
- `transformMenusToOptions()` 递归处理所有层级
- 每层菜单的 fullPath 都被转换为本地路径
- 保持树形结构完整

#### 4. 路由前缀未设置

**场景：** `subAppInfoStore.routePrefix` 为空字符串

**处理：**
- `stripRoutePrefix()` 检测 routePrefix 为空，返回原 fullPath
- 独立运行模式下的兼容处理

### 测试场景

#### 正常场景

- ✅ 基座下发菜单 → 子应用接收并存储
- ✅ BaseLayout 渲染菜单使用 subAppInfoStore
- ✅ 点击菜单 → 路径转换 → router.push(localPath) → 路由匹配成功
- ✅ 多级菜单展开、选中状态正确
- ✅ 面包屑导航正确显示

#### 边界场景

- ✅ 子应用独立运行（无基座菜单）→ 兼容处理
- ✅ 菜单包含外部链接 → 正确跳转
- ✅ 菜单尚未加载 → 空菜单等待
- ✅ routePrefix 未设置 → 返回原路径

### Why

**为什么子应用使用基座下发的菜单而不是自己请求？**

1. **权限统一管理**：菜单是用户权限的一部分，基座应用统一管理用户权限
2. **数据一致性**：基座应用的菜单数据是权威的，子应用直接使用避免数据不一致
3. **性能优化**：子应用无需单独请求菜单接口，减少 HTTP 请求
4. **架构清晰**：基座应用作为"主控方"，向子应用传递完整的上下文信息

**为什么需要路径转换？**

1. **路径格式不同**：基座菜单 fullPath 包含基座前缀 `/siview-base/siview-iot/xxx`
2. **路由匹配需要**：子应用路由器使用相对路径 `/xxx`（qiankun 环境）
3. **避免 404**：直接使用基座路径会导致子应用路由匹配失败

### How to apply

**如何应用这个设计？**

1. **修改 subAppInfoStore.ts**：
   - 新增 getter 和 helper 方法
   - 实现路径转换和菜单选项生成

2. **修改 BaseLayout.vue**：
   - 切换使用 subAppInfoStore 的菜单
   - 更新面包屑逻辑

3. **不再调用 asyncRouteStore.requestMenus()**：
   - 子应用菜单数据完全依赖基座下发
   - asyncRouteStore 其他功能仍可用（路由生成等）

4. **验证**：
   - 基座加载子应用 → 检查菜单渲染
   - 点击菜单 → 验证路由跳转成功
   - 检查面包屑导航正确

### 实现清单

**子应用改动：**

1. `subs/siview-iot/src/store/modules/subAppInfo.ts`
   - ✅ 新增 `getMenuOptionsWithLocalPaths()` getter
   - ✅ 新增 `transformMenusToOptions(menus: MenuTree[])` helper
   - ✅ 新增 `stripRoutePrefix(fullPath: string)` helper

2. `subs/siview-iot/src/layout/BaseLayout.vue`
   - ✅ 导入 `useSubAppInfoStoreWithOut`
   - ✅ `menuOptions` computed 使用 `subAppInfoStore.getMenuOptionsWithLocalPaths()`
   - ✅ `breadcrumbItems` 使用 `subAppInfoStore.getMenus` 并转换路径
   - ✅ 移除菜单部分对 asyncRouteStore 的依赖

**基座应用：**
- ✅ 已完成菜单下发功能（无需额外改动）