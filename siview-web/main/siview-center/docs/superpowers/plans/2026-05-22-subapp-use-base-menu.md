# 子应用使用基座菜单实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 子应用使用基座下发的菜单数据，通过路径转换实现正确路由匹配，解决点击菜单后 404 的问题。

**Architecture:** 子应用的 subAppInfoStore 新增路径转换和菜单选项生成方法，BaseLayout.vue 使用 subAppInfoStore 的菜单替代 asyncRouteStore。

**Tech Stack:** Vue 3, Pinia, Naive UI, TypeScript, qiankun

---

## 文件结构

**改动文件：**
- 修改：`subs/siview-iot/src/store/modules/subAppInfo.ts` - 新增 getter 和 helper 方法
- 修改：`subs/siview-iot/src/layout/BaseLayout.vue` - 使用 subAppInfoStore 菜单

**说明：**
- 所有改动集中在子应用（subs/siview-iot）
- 基座应用菜单下发功能已完成，无需改动
- 不涉及新建文件

---

## Task 1: subAppInfoStore 新增菜单选项生成方法

**Files:**
- 修改：`subs/siview-iot/src/store/modules/subAppInfo.ts:51-210`

**目标：** 在 subAppInfoStore 中新增 `getMenuOptionsWithLocalPaths` getter、`transformMenusToOptions` 和 `stripRoutePrefix` helper 方法

- [ ] **Step 1: 阅读 subAppInfoStore 现有代码，确认 menus 字段已存在**

文件：`subs/siview-iot/src/store/modules/subAppInfo.ts`

确认：
- `menus: MenuTree[]` 字段已存在（第 36 行）
- `getMenus()` getter 已存在（第 88-90 行）
- `routePrefix` 字段已存在（第 27 行）
- ISubAppInfoState 接口定义

- [ ] **Step 2: 在 getters 中新增 stripRoutePrefix helper 方法**

在 `subs/siview-iot/src/store/modules/subAppInfo.ts` 的 getters 部分（约第 103 行后）新增：

```typescript
/** 剥离路由前缀，将 fullPath 转换为本地路径 */
stripRoutePrefix: (state: ISubAppInfoState) => (fullPath: string): string => {
  // fullPath: /siview-base/siview-iot/dashboard
  // routePrefix: /siview-base/siview-iot
  // result: /dashboard
  if (!state.routePrefix) return fullPath
  if (fullPath.startsWith(state.routePrefix)) {
    const stripped = fullPath.slice(state.routePrefix.length)
    return stripped || '/'
  }
  return fullPath
},
```

位置：在 `buildFullPath` getter 之后

- [ ] **Step 3: 在 getters 中新增 getMenuOptionsWithLocalPaths getter**

在 `subs/siview-iot/src/store/modules/subAppInfo.ts` 的 getters 部分，在 `stripRoutePrefix` 之后新增：

```typescript
/** 获取子应用菜单选项（路径已转换为本地路径）用于 NMenu 渲染 */
getMenuOptionsWithLocalPaths(): MenuOption[] {
  if (!this.menus.length) return []
  return this.transformMenusToOptions(this.menus)
},
```

位置：在 `stripRoutePrefix` getter 之后

**说明：**
- 返回 `MenuOption[]` 类型，用于 Naive UI NMenu 组件
- 如果 menus 为空，返回空数组

- [ ] **Step 4: 导入 MenuOption 类型**

在文件顶部（约第 1-13 行）新增导入：

```typescript
import type { MenuOption } from 'naive-ui'
```

位置：在现有导入语句之后

- [ ] **Step 5: 在 actions 中新增 transformMenusToOptions helper 方法**

在 `subs/siview-iot/src/store/modules/subAppInfo.ts` 的 actions 部分（约第 207 行，在 `clear()` 方法之后）新增：

```typescript
/**
 * 递归转换菜单树为 NMenu MenuOption 格式
 * @param menus 菜单树（从基座下发）
 * @returns NMenu MenuOption 数组
 */
transformMenusToOptions(menus: MenuTree[]): MenuOption[] {
  return menus.map(menu => {
    // 剥离路由前缀，得到本地路径
    const localPath = this.stripRoutePrefix(menu.fullPath || '')

    return {
      key: localPath,              // 用于菜单选中状态和路由跳转
      label: menu.menuName || menu.label || '',
      icon: menu.iconComp,         // 基座已加载的图标组件
      children: menu.children && menu.children.length > 0
        ? this.transformMenusToOptions(menu.children)
        : undefined
    }
  })
},
```

位置：在 `clear()` 方法之后，文件末尾

**说明：**
- 递归处理多级菜单
- 使用 `stripRoutePrefix` 转换路径
- 保留 icon、label、children 等属性

- [ ] **Step 6: 验证 MenuTree 类型中有 iconComp 字段**

检查 `subs/siview-iot/typings/type/system/menu.ts` 确认 MenuTree 接口包含：

```typescript
iconComp?: any  // 或 Component 类型
```

如果不存在，需要添加此字段。

- [ ] **Step 7: 运行 TypeScript 编译检查**

命令：
```bash
cd subs/siview-iot
npm run type-check
```

或：
```bash
tsc --noEmit
```

预期：无新增类型错误

- [ ] **Step 8: Commit subAppInfoStore 改动**

命令：
```bash
git add subs/siview-iot/src/store/modules/subAppInfo.ts
git commit -m "feat(subAppInfoStore): add menu options getter with path transformation

- Add stripRoutePrefix() getter to convert fullPath to local path
- Add getMenuOptionsWithLocalPaths() getter for NMenu rendering
- Add transformMenusToOptions() helper for recursive menu conversion
- Sub-app now can use base menus for navigation

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 2: BaseLayout.vue 使用 subAppInfoStore 菜单

**Files:**
- 修改：`subs/siview-iot/src/layout/BaseLayout.vue:1-171`

**目标：** 修改 BaseLayout.vue，使用 subAppInfoStore 的菜单替代 asyncRouteStore，实现正确的路由匹配

- [ ] **Step 1: 阅读 BaseLayout.vue 现有代码，确认菜单使用方式**

文件：`subs/siview-iot/src/layout/BaseLayout.vue`

确认：
- 第 18-19 行：导入 `useAsyncRouteStoreWithOut`
- 第 28 行：`asyncRouteStore = useAsyncRouteStoreWithOut()`
- 第 47-49 行：`menuOptions` computed 使用 `asyncRouteStore.getMenuOptions`
- 第 54-88 行：面包屑使用 `asyncRouteStore.getMenuTree`
- 第 103-108 行：`handleMenuSelect` 使用 `router.push(key)`

- [ ] **Step 2: 新增 subAppInfoStore 导入**

在 `subs/siview-iot/src/layout/BaseLayout.vue` 第 18 行后新增导入：

```typescript
import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'
```

位置：在 `import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'` 之后

- [ ] **Step 3: 新增 subAppInfoStore 引用**

在 `subs/siview-iot/src/layout/BaseLayout.vue` 第 28 行后新增：

```typescript
const subAppInfoStore = useSubAppInfoStoreWithOut()
```

位置：在 `const asyncRouteStore = useAsyncRouteStoreWithOut()` 之后

- [ ] **Step 4: 修改 menuOptions computed 使用 subAppInfoStore**

修改 `subs/siview-iot/src/layout/BaseLayout.vue` 第 47-49 行：

**原代码**：
```typescript
const menuOptions = computed(() => {
  return asyncRouteStore.getMenuOptions || []
})
```

**改动后**：
```typescript
const menuOptions = computed(() => {
  // 使用基座下发的菜单（路径已转换为本地路径）
  return subAppInfoStore.getMenuOptionsWithLocalPaths || []
})
```

- [ ] **Step 5: 修改 breadcrumbItems computed 使用 subAppInfoStore**

修改 `subs/siview-iot/src/layout/BaseLayout.vue` 第 54-69 行：

**原代码**：
```typescript
const breadcrumbItems = computed(() => {
  const items = [{ title: '首页', path: `${routePrefix}/dashboard` }]
  const currentPath = route.path

  const matchedMenus = findBreadcrumbItems(currentPath, asyncRouteStore.getMenuTree)
  if (matchedMenus.length > 0) {
    matchedMenus.forEach(menu => {
      items.push({
        title: menu.menuName || menu.label || '',
        path: menu.fullPath || menu.path || ''
      })
    })
  }

  return items
})
```

**改动后**：
```typescript
const breadcrumbItems = computed(() => {
  // 首页路径：qiankun 环境使用相对路径，独立运行使用完整路径
  const homePath = window.__POWERED_BY_QIANKUN__ ? '/dashboard' : `${routePrefix}/dashboard`
  const items = [{ title: '首页', path: homePath }]
  const currentPath = route.path

  // 使用基座下发的菜单查找面包屑
  const matchedMenus = findBreadcrumbItems(currentPath, subAppInfoStore.getMenus)
  if (matchedMenus.length > 0) {
    matchedMenus.forEach(menu => {
      // 剥离路由前缀，使用本地路径
      const localPath = subAppInfoStore.stripRoutePrefix(menu.fullPath || menu.path || '')
      items.push({
        title: menu.menuName || menu.label || '',
        path: localPath
      })
    })
  }

  return items
})
```

- [ ] **Step 6: 修改 findBreadcrumbItems 函数参数**

修改 `subs/siview-iot/src/layout/BaseLayout.vue` 第 74-88 行的 `findBreadcrumbItems` 函数，保持不变，只是调用者传入的 menus 来源改变。

该函数本身无需修改，只需确保传入的 menus 使用本地路径进行匹配：

```typescript
/**
 * 递归查找面包屑项
 */
function findBreadcrumbItems(path: string, menus: any[], result: any[] = []): any[] {
  for (const menu of menus) {
    // 使用本地路径进行匹配（调用者已转换）
    const menuPath = menu.fullPath || menu.path
    if (menuPath === path) {
      return [...result, menu]
    }
    if (menu.children?.length) {
      const found = findBreadcrumbItems(path, menu.children, [...result, menu])
      if (found.length > result.length) {
        return found
      }
    }
  }
  return result
}
```

**说明：** 函数本身不变，但需要配合路径转换使用。

- [ ] **Step 7: 修改 watch 路由变化逻辑**

修改 `subs/siview-iot/src/layout/BaseLayout.vue` 第 129-136 行：

**原代码**：
```typescript
watch(
  () => route.path,
  (path) => {
    const parentMenus = findParentMenus(path, asyncRouteStore.getMenuTree)
    expandedKeys.value = parentMenus.map(menu => menu.fullPath || menu.path || menu.menuName)
  },
  { immediate: true }
)
```

**改动后**：
```typescript
watch(
  () => route.path,
  (path) => {
    // 使用基座下发的菜单查找父菜单
    const parentMenus = findParentMenus(path, subAppInfoStore.getMenus)
    // 展开的菜单 key 使用本地路径
    expandedKeys.value = parentMenus.map(menu => {
      return subAppInfoStore.stripRoutePrefix(menu.fullPath || menu.path || menu.menuName)
    })
  },
  { immediate: true }
)
```

- [ ] **Step 8: 修改 findParentMenus 函数**

修改 `subs/siview-iot/src/layout/BaseLayout.vue` 第 141-155 行的 `findParentMenus` 函数：

**原代码**：
```typescript
function findParentMenus(path: string, menus: any[], parents: any[] = []): any[] {
  for (const menu of menus) {
    const menuPath = menu.fullPath || menu.path
    if (menuPath === path) {
      return parents
    }
    if (menu.children?.length) {
      const found = findParentMenus(path, menu.children, [...parents, menu])
      if (found.length > 0 || menu.children.some(child => (child.fullPath || child.path) === path)) {
        return [...parents, menu]
      }
    }
  }
  return []
}
```

**改动后**：
```typescript
function findParentMenus(path: string, menus: any[], parents: any[] = []): any[] {
  for (const menu of menus) {
    // 使用本地路径进行匹配
    const menuPath = subAppInfoStore.stripRoutePrefix(menu.fullPath || menu.path || '')
    if (menuPath === path) {
      return parents
    }
    if (menu.children?.length) {
      const found = findParentMenus(path, menu.children, [...parents, menu])
      if (found.length > 0 || menu.children.some(child => {
        const childPath = subAppInfoStore.stripRoutePrefix(child.fullPath || child.path || '')
        return childPath === path
      })) {
        return [...parents, menu]
      }
    }
  }
  return []
}
```

- [ ] **Step 9: 确认 handleMenuSelect 函数无需修改**

检查 `subs/siview-iot/src/layout/BaseLayout.vue` 第 103-108 行的 `handleMenuSelect` 函数：

```typescript
function handleMenuSelect(key: string) {
  if (key.startsWith('http://') || key.startsWith('https://')) {
    window.open(key, '_blank')
  } else {
    router.push(key)
  }
}
```

**说明：** 此函数无需修改。因为 `menuOptions` 的 `key` 已经是本地路径（如 `/dashboard`），`router.push(key)` 会正确匹配子应用路由。

- [ ] **Step 10: 移除不再需要的 asyncRouteStore 菜单相关导入（可选）**

如果 asyncRouteStore 仅用于菜单，可以移除其导入。但 asyncRouteStore 可能还有其他用途（如路由生成），暂时保留导入。

保留 asyncRouteStore 导入和引用，但不用于菜单。

- [ ] **Step 11: 运行 TypeScript 编译检查**

命令：
```bash
cd subs/siview-iot
npm run type-check
```

预期：无新增类型错误

- [ ] **Step 12: Commit BaseLayout.vue 改动**

命令：
```bash
git add subs/siview-iot/src/layout/BaseLayout.vue
git commit -m "feat(BaseLayout): use base app menus with path transformation

- Import subAppInfoStore for menu rendering
- menuOptions computed uses subAppInfoStore.getMenuOptionsWithLocalPaths
- breadcrumbItems uses subAppInfoStore.getMenus with local paths
- expandedKeys use stripRoutePrefix for menu expansion
- Menu click now routes to local path correctly

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 3: 验证菜单路由功能

**目标：** 验证子应用使用基座菜单后，点击菜单能正确路由

- [ ] **Step 1: 启动基座应用和子应用**

在基座应用目录：
```bash
cd main/siview-center
npm run dev
```

在子应用目录：
```bash
cd subs/siview-iot
npm run dev
```

预期：基座应用和子应用都正常启动

- [ ] **Step 2: 通过基座访问子应用**

访问 URL：`http://localhost:8000/siview-base/siview-iot/dashboard`

预期：
- 子应用正常加载
- 浏览器控制台显示 `[SubAppInfo] 接收到菜单: X`
- 子应用侧边栏菜单正常渲染

- [ ] **Step 3: 在浏览器控制台验证菜单数据**

在子应用页面的浏览器控制台执行：
```javascript
const subAppInfoStore = useSubAppInfoStoreWithOut()
console.log('原始菜单:', subAppInfoStore.getMenus)
console.log('菜单选项:', subAppInfoStore.getMenuOptionsWithLocalPaths)
```

预期：
- 原始菜单的 fullPath 包含基座前缀：`/siview-base/siview-iot/xxx`
- 菜单选项的 key 是本地路径：`/xxx`

- [ ] **Step 4: 点击菜单验证路由跳转**

在子应用侧边栏点击任意菜单项（如"设备管理"）。

预期：
- URL 正确跳转到子应用内部路径（如 `/device`）
- 页面正常渲染，无 404 错误
- 菜单选中状态正确

- [ ] **Step 5: 验证面包屑导航**

检查子应用页面顶部的面包屑导航。

预期：
- 面包屑路径正确显示
- 点击面包屑项能正确跳转

- [ ] **Step 6: 验证多级菜单展开**

如果菜单有多级结构，验证：
- 点击父菜单能正确展开子菜单
- 子菜单点击能正确路由

- [ ] **Step 7: 验证外部链接菜单（如果有）**

如果菜单包含外部链接，验证点击后能正确打开新窗口。

- [ ] **Step 8: Commit 验证记录**

如果验证成功：
```bash
git add .
git commit -m "test: verify sub-app menu routing with base menus

Verified:
- Sub-app receives menus from base app via props
- MenuOptions have local paths (stripped routePrefix)
- Click menu routes correctly to sub-app internal path
- Breadcrumb navigation works correctly
- Multi-level menu expansion works

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## 自我审查

### Spec Coverage Check

对照设计文档检查：

**子应用改动：**
- ✅ Task 1 Step 2-5: subAppInfoStore 新增 getter 和 helper（设计文档要求）
- ✅ Task 2 Step 4: menuOptions 使用 subAppInfoStore（设计文档要求）
- ✅ Task 2 Step 5: breadcrumbItems 使用 subAppInfoStore（设计文档要求）
- ✅ Task 2 Step 7: watch 使用 subAppInfoStore（设计文档要求）

**验证：**
- ✅ Task 3: 验证菜单路由功能（设计文档测试场景）

**设计文档其他要求：**
- ✅ 路径转换逻辑：stripRoutePrefix 实现
- ✅ 菜单选项生成：transformMenusToOptions 实现
- ✅ 边界情况：menus 为空返回空数组、外部链接保持原行为

### Placeholder Scan

检查计划文档，无以下 placeholder：
- ❌ "TBD"、"TODO"、"implement later"
- ❌ "Add appropriate error handling"等模糊描述
- ❌ "Similar to Task N" - 每个任务都完整描述
- ❌ 无完整代码展示的步骤

### Type Consistency

检查类型使用：
- ✅ `MenuTree[]` - 在 subAppInfoStore 和 BaseLayout 中一致使用
- ✅ `MenuOption[]` - getMenuOptionsWithLocalPaths 返回类型明确
- ✅ `stripRoutePrefix(fullPath: string): string` - 方法签名明确
- ✅ `transformMenusToOptions(menus: MenuTree[]): MenuOption[]` - 方法签名明确

无类型不一致问题。

---

**计划完成，已保存到 `docs/superpowers/plans/2026-05-22-subapp-use-base-menu.md`**

**Two execution options:**

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**