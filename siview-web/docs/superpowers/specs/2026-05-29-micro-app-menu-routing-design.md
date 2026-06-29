---
title: 基座应用下发菜单数据，子应用动态创建路由和菜单
date: 2026-05-29
type: design
---

# 设计方案：基座应用下发菜单数据，子应用动态创建路由和菜单

## 需求概述

基座应用加载子应用时，将对应的子应用菜单数据下发给子应用，然后子应用根据菜单数据动态创建自己的菜单和路由。

**核心需求：**
1. 基座应用查询用户权限内的子应用菜单并下发
2. 子应用完全动态创建路由（基于菜单数据）
3. 子应用侧边栏自动渲染菜单（基于菜单数据）
4. 动态路由组件使用动态 import 加载
5. 所有菜单页面在 BaseLayout 内渲染

## 技术方案

### 方案选择

**采用方案：一次性下发完整菜单树**

**理由：**
- 符合现有架构（子应用已有 `props.menus` 接收机制）
- 实现简单，只需要扩展基座 props 下发逻辑和子应用动态路由创建逻辑
- 一次性下发，减少通信开销
- 完整的菜单树可以渲染完整的侧边栏
- 支持菜单权限控制（基于用户权限过滤）

## 架构设计

### 数据流

```
基座应用 (siview-center)
  ├─ mount 子应用时
  │   ├─ 调用 API: getMenusByAppKey(appKey)
  │   ├─ 构建菜单树
  │   └─ 下发 props: { appInfo, menus, ... }
  │
子应用 (siview-iot)
  ├─ mount(props) 生命周期
  │   ├─ 接收 props.menus
  │   ├─ 保存到 subAppInfo store
  │   ├─ 动态创建路由
  │   │   ├─ 遍历菜单树
  │   │   ├─ 动态 import 组件
  │   │   └─ router.addRoute()
  │   └─ 挂载应用
  │
  ├─ BaseLayout 侧边栏
  │   ├─ 监听 subAppInfo.menus
  │   ├─ 转换为 NMenu MenuOption
  │   └─ 渲染侧边栏菜单
```

## 实现细节

### 第一部分：基座应用下发菜单数据

**文件位置：** `main/siview-center/src/views/micro-app/MicroAppContainer.vue` 或相关的子应用加载逻辑

**实现步骤：**

1. **查询菜单数据**
   - 在 mount 子应用之前，调用 `getMenusByAppKey(appKey)` API
   - 获取用户权限内的子应用菜单树
   - 构建完整的 `MenuTree[]` 数据结构

2. **下发菜单数据**
   - 通过 qiankun props 传递菜单数据
   - props 结构：
     ```typescript
     {
       appInfo: AppType,
       menus: MenuTree[],  // 新增菜单数据
       methods: { goToHomePage, logout, ... }
     }
     ```

**关键代码位置：**
- `main/siview-center/src/api/system/menu.ts` - 已有 `getMenusByAppKey(appKey)` API
- `main/siview-center/src/views/micro-app/MicroAppContainer.vue` - 需要扩展 props 下发逻辑

### 第二部分：子应用接收和保存菜单数据

**文件位置：** `subs/siview-iot/src/main.ts` 和 `subs/siview-iot/src/store/modules/subAppInfo.ts`

**实现步骤：**

1. **接收菜单数据**
   - 在 `mount(props)` 生命周期接收 `props.menus`
   - 当前已有接收逻辑（见 `main.ts:95-99` 和 `subAppInfo.ts:243-246`）

2. **保存菜单数据**
   - 调用 `subAppInfoStore.setMenus(props.menus)`
   - 当前已有保存逻辑（见 `subAppInfo.ts:301-303`）

**当前状态：** ✅ 已实现（无需修改）

### 第三部分：子应用动态创建路由

**文件位置：** `subs/siview-iot/src/router/index.ts`

**实现步骤：**

1. **创建动态路由生成函数**
   ```typescript
   /**
    * 根据菜单树动态创建路由配置
    * @param menus 菜单树
    * @param parentRouteName 父路由名称（用于添加子路由）
    */
   function createDynamicRoutesFromMenus(
     menus: MenuTree[],
     parentRouteName: string = 'sub-app-root'
   ): void {
     menus.forEach(menu => {
       // 过滤掉按钮类型（menuType === 2）和隐藏菜单（visible === 1）
       if (menu.menuType === 2 || menu.visible === 1) return

       // 创建路由配置
       const route: RouteRecordRaw = {
         path: menu.path,
         name: menu.name || `menu-${menu.id}`,
         component: () => import(`@/views/${menu.component}.vue`),
         meta: {
           title: menu.menuName,
           icon: menu.icon,
           menuId: menu.id,
           appKey: menu.appKey,
           isCache: menu.isCache === 0, // 0缓存 1不缓存
         },
         children: menu.children && menu.children.length > 0
           ? [] // 子路由会在下一步递归添加
           : undefined
       }

       // 添加路由到父路由
       router.addRoute(parentRouteName, route)

       // 递归处理子菜单
       if (menu.children && menu.children.length > 0) {
         createDynamicRoutesFromMenus(menu.children, route.name)
       }
     })
   }
   ```

2. **在 mount 时调用动态路由创建函数**
   - 在 `setupRouter(app, props)` 之后调用
   - 确保 props.menus 存在且不为空
   - 调用 `createDynamicRoutesFromMenus(props.menus, 'sub-app-root')`

3. **处理组件动态加载**
   - 使用 `() => import(`@/views/${menu.component}.vue`)` 动态加载组件
   - 确保 component 字段格式正确（如 `device/DeviceList`）

**关键代码位置：**
- `subs/siview-iot/src/router/index.ts` - 需要添加 `createDynamicRoutesFromMenus` 函数
- `subs/siview-iot/src/main.ts` - 需要在 mount 后调用动态路由创建函数

### 第四部分：子应用侧边栏渲染菜单

**文件位置：** `subs/siview-iot/src/layout/BaseLayout.vue` 或侧边栏组件

**实现步骤：**

1. **监听菜单数据**
   - 在侧边栏组件中使用 `useSubAppInfoStore()`
   - 监听 `subAppInfo.menus` 变化

2. **转换菜单格式**
   - 调用 `subAppInfo.transformMenusToOptions(menus)` 转换为 NMenu 格式
   - 当前已有转换逻辑（见 `subAppInfo.ts:181-188`）

3. **渲染侧边栏菜单**
   - 使用 `<n-menu :options="menuOptions" />` 渲染
   - 处理菜单选中状态和路由跳转

**关键代码位置：**
- `subs/siview-iot/src/layout/BaseLayout.vue` - 需要修改侧边栏组件使用动态菜单数据

## 数据结构

### MenuTree 接口（已有）

```typescript
export interface MenuTree {
  id: number
  menuName: string
  path: string
  component: string
  menuType: number // 0目录 1菜单 2按钮
  visible: number // 0显示 1隐藏
  icon: string
  appKey: AppKeyEnum
  isCache?: number // 0缓存 1不缓存
  name?: string // 路由名称
  children?: MenuTree[]
  fullPath?: string
  redirect?: string
}
```

### Props 下发结构

```typescript
{
  appInfo: AppType,         // 子应用信息
  menus: MenuTree[],        // 子应用菜单树（新增）
  methods: {
    goToHomePage: Function,
    logout: Function,
    getIsDark: Function,
    onThemeChange: Function
  }
}
```

## 注意事项

1. **路由命名冲突**
   - 动态创建的路由名称应该唯一，建议使用 `menu-${menu.id}` 或菜单配置中的 name 字段
   - 确保不与静态路由（如 login、error pages）冲突

2. **组件路径格式**
   - 菜单的 `component` 字段应该是相对于 `@/views/` 的路径
   - 例如：`device/DeviceList` → `@/views/device/DeviceList.vue`

3. **权限控制**
   - 基座应用已经根据用户权限过滤菜单
   - 子应用不需要再次过滤权限

4. **路由缓存**
   - 根据 `menu.isCache` 字段控制路由缓存
   - `isCache === 0` 表示缓存路由

5. **错误处理**
   - 组件加载失败时应该有 fallback 处理
   - 菜单数据为空时应该有默认路由

6. **性能优化**
   - 动态路由创建应该在 mount 之前完成
   - 避免重复创建路由（检查路由是否已存在）

## 测试要点

1. **基座应用下发菜单数据**
   - 验证 `getMenusByAppKey(appKey)` API 返回正确的菜单树
   - 验证 props 下发的菜单数据结构正确

2. **子应用动态创建路由**
   - 验证路由正确添加到 router
   - 验证路由跳转正常工作
   - 验证组件动态加载成功

3. **子应用侧边栏渲染菜单**
   - 验证菜单正确渲染
   - 验证菜单选中状态与路由同步
   - 验证菜单点击跳转正常

4. **权限控制**
   - 验证不同权限用户看到的菜单不同
   - 验证无权限路由不可访问

## 已完成部分

✅ 子应用接收和保存菜单数据逻辑（`subAppInfo.ts:243-246`）
✅ 菜单转换为 NMenu 格式逻辑（`subAppInfo.ts:181-188`）
✅ 基座应用菜单 API（`main/siview-center/src/api/system/menu.ts:getMenusByAppKey`）

## 待实现部分

❌ 基座应用下发菜单数据逻辑（需要扩展 props 下发）
❌ 子应用动态创建路由逻辑（需要新增 `createDynamicRoutesFromMenus` 函数）
❌ 子应用侧边栏渲染逻辑（需要修改 BaseLayout 使用动态菜单）

## 影响范围

**基座应用：**
- `main/siview-center/src/views/micro-app/MicroAppContainer.vue` - 扩展 props 下发逻辑

**子应用：**
- `subs/siview-iot/src/router/index.ts` - 新增动态路由创建函数
- `subs/siview-iot/src/main.ts` - 在 mount 后调用动态路由创建函数
- `subs/siview-iot/src/layout/BaseLayout.vue` - 使用动态菜单数据渲染侧边栏

## 预期效果

1. ✅ 基座应用根据用户权限下发子应用菜单数据
2. ✅ 子应用根据菜单数据动态创建路由
3. ✅ 子应用侧边栏自动渲染菜单
4. ✅ 菜单和路由完全同步，基于权限控制
5. ✅ 支持菜单缓存、图标、嵌套等特性