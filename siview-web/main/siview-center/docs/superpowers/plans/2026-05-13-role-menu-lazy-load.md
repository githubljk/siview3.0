# 角色菜单权限懒加载与双请求提交 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 改造角色菜单权限页面，实现应用菜单懒加载和提交时分离为两个独立请求

**Architecture:** 在现有代码基础上增量修改，通过缓存机制实现懒加载，串行执行应用绑定和菜单绑定请求

**Tech Stack:** Vue 3 Composition API, Naive UI, TypeScript

---

## 文件改动清单

**修改文件：**
- `src/views/system/role-menu/index.vue` - 主要改动文件，约 80 行代码调整

**改动内容摘要：**
1. 新增缓存变量 `loadedAppMenuCache`
2. 新增懒加载函数 `loadAppMenus`
3. 简化 `loadData` 函数，删除菜单预加载逻辑
4. 改造 `toggleAppExpand` 函数，添加懒加载触发
5. 改造 `toggleApp` 函数，未展开应用选中时触发懒加载
6. 改造 `handleSave` 函数，拆分为串行双请求
7. 新增导入 `assignRoleApps`

---

### Task 1: 新增懒加载缓存变量和导入

**Files:**
- Modify: `src/views/system/role-menu/index.vue:129-134` (导入区域)
- Modify: `src/views/system/role-menu/index.vue:155-166` (变量定义区域)

- [x] **Step 1: 新增 assignRoleApps 导入**

在第 131 行 `getMenusByAppKey` 导入后，新增导入：

```typescript
import { getMenusByAppKey } from '@/api/system/menu'
import { assignRoleApps } from '@/api/system/role-app'  // 新增
```

- [x] **Step 2: 新增缓存变量定义**

在第 166 行 `appMenuIdMap` 变量定义后，新增：

```typescript
// 应用菜单ID映射
const appMenuIdMap = ref<Map<string, number[]>>(new Map())

// 已加载的应用菜单缓存（懒加载）
const loadedAppMenuCache = ref<Map<string, { menuTree: MenuTree[], menuIds: number[] }>>(new Map())
```

- [x] **Step 3: Commit**

```bash
git add src/views/system/role-menu/index.vue
git commit -m "feat(role-menu): add lazy load cache and import"
```

---

### Task 2: 新增菜单懒加载函数

**Files:**
- Modify: `src/views/system/role-menu/index.vue:204-216` (辅助函数区域)

- [x] **Step 1: 新增 loadAppMenus 懒加载函数**

在 `getExpandIdsFromTree` 函数后（约第 216 行），新增以下函数：

```typescript
// 获取菜单树中需要展开的节点ID（有子节点的）
function getExpandIdsFromTree(menus: MenuTree[]): number[] {
  const ids: number[] = []
  menus.forEach(menu => {
    if (menu.children && menu.children.length > 0) {
      ids.push(menu.id!)
      ids.push(...getExpandIdsFromTree(menu.children))
    }
  })
  return ids
}

/**
 * 懒加载单个应用的菜单列表
 * @param appKey 应用标识
 * @returns 菜单树和菜单ID列表，失败返回 null
 */
async function loadAppMenus(appKey: string): Promise<{ menuTree: MenuTree[], menuIds: number[] } | null> {
  // 检查缓存，已加载直接返回缓存数据
  const cached = loadedAppMenuCache.value.get(appKey)
  if (cached) {
    return cached
  }

  try {
    const { data: menus } = await getMenusByAppKey(appKey as any)
    const menuList = menus || []
    const menuTree = buildMenuTree(menuList)
    const menuIds = getAllMenuIdsFromTree(menuTree)

    // 缓存加载结果
    const result = { menuTree, menuIds }
    loadedAppMenuCache.value.set(appKey, result)

    // 更新 appMenuIdMap
    appMenuIdMap.value.set(appKey, menuIds)

    // 更新 allMenuIds
    allMenuIds.value = [...allMenuIds.value, ...menuIds]

    return result
  } catch (error) {
    console.error(`获取应用 ${appKey} 的菜单失败:`, error)
    window.$message?.error(`获取应用 ${appKey} 的菜单失败`)
    return null
  }
}
```

- [x] **Step 2: Commit**

```bash
git add src/views/system/role-menu/index.vue
git commit -m "feat(role-menu): add loadAppMenus lazy load function"
```

---

### Task 3: 简化 loadData 函数，删除菜单预加载逻辑

**Files:**
- Modify: `src/views/system/role-menu/index.vue:271-358` (loadData 函数)

- [x] **Step 1: 修改 loadData 函数**

将现有的 loadData 函数（第 271-358 行）替换为以下简化版本：

```typescript
async function loadData() {
  if (!roleId.value) {
    window.$message?.warning('缺少角色ID参数')
    handleBack()
    return
  }

  loading.value = true
  try {
    // 加载角色信息
    const { data: role } = await getRoleDetail(roleId.value)
    if (role) {
      roleInfo.roleName = role.roleName
      roleInfo.roleKey = role.roleKey
    }

    // 1. 获取应用列表（只获取基本信息，不预加载菜单）
    const { data: apps } = await getAppList()
    const appList: AppVO[] = apps || []

    // 2. 构建应用树结构（菜单树为空，等懒加载）
    const treeData: AppMenuTreeNode[] = []
    const allKeys: string[] = []

    for (const app of appList) {
      if (!app.appKey) continue

      allKeys.push(app.appKey)

      treeData.push({
        appKey: app.appKey,
        appName: app.appName || app.appKey,
        menuTree: [], // 懒加载，初始为空
      })

      // 初始化空菜单ID映射
      appMenuIdMap.value.set(app.appKey, [])
    }

    // 按应用名称排序
    treeData.sort((a, b) => a.appName.localeCompare(b.appName))

    appMenuTree.value = treeData
    allAppKeys.value = allKeys

    // 3. 获取角色已绑定的应用和菜单（回显数据）
    const { data: assignedAppKeys } = await getRoleAppKeys(roleId.value)
    checkedAppKeys.value = assignedAppKeys || []

    const { data: assignedMenuIds } = await getRoleMenuIds(roleId.value)
    checkedMenuIds.value = assignedMenuIds || []
  } catch (error) {
    console.error('加载数据失败:', error)
    window.$message?.error('加载数据失败')
  } finally {
    loading.value = false
  }
}
```

- [x] **Step 2: Commit**

```bash
git add src/views/system/role-menu/index.vue
git commit -m "feat(role-menu): simplify loadData, remove menu preload"
```

---

### Task 4: 改造 toggleAppExpand 函数，添加懒加载触发

**Files:**
- Modify: `src/views/system/role-menu/index.vue:376-384` (toggleAppExpand 函数)

- [x] **Step 1: 修改 toggleAppExpand 函数**

将现有的 `toggleAppExpand` 函数（第 376-384 行）替换为异步版本：

```typescript
// 切换应用展开状态（懒加载菜单）
async function toggleAppExpand(appKey: string) {
  const index = expandedApps.value.indexOf(appKey)

  if (index > -1) {
    // 已展开，执行折叠
    expandedApps.value.splice(index, 1)
  } else {
    // 未展开，执行展开
    // 检查是否已加载菜单
    if (!loadedAppMenuCache.value.has(appKey)) {
      // 懒加载菜单
      const result = await loadAppMenus(appKey)
      if (!result) {
        // 加载失败，不展开
        return
      }

      // 更新应用树的菜单数据
      const appNode = appMenuTree.value.find(app => app.appKey === appKey)
      if (appNode) {
        appNode.menuTree = result.menuTree

        // 更新展开的菜单节点
        const expandIds = getExpandIdsFromTree(result.menuTree)
        expandedMenuKeys.value.set(appKey, expandIds)
      }
    }

    // 展开应用
    expandedApps.value.push(appKey)
  }
}
```

- [x] **Step 2: Commit**

```bash
git add src/views/system/role-menu/index.vue
git commit -m "feat(role-menu): add lazy load trigger to toggleAppExpand"
```

---

### Task 5: 改造 toggleApp 函数，未展开应用选中时触发懒加载

**Files:**
- Modify: `src/views/system/role-menu/index.vue:360-374` (toggleApp 函数)

- [x] **Step 1: 修改 toggleApp 函数**

将现有的 `toggleApp` 函数（第 360-374 行）替换为异步版本：

```typescript
// 切换应用选中状态（未展开时触发懒加载）
async function toggleApp(appKey: string) {
  const index = checkedAppKeys.value.indexOf(appKey)

  if (index > -1) {
    // 取消选中应用，移除该应用下所有菜单的选中
    checkedAppKeys.value.splice(index, 1)
    const appMenuIds = appMenuIdMap.value.get(appKey) || []
    checkedMenuIds.value = checkedMenuIds.value.filter(id => !appMenuIds.includes(id))
  } else {
    // 选中应用
    // 检查是否已加载菜单
    if (!loadedAppMenuCache.value.has(appKey)) {
      // 懒加载菜单
      const result = await loadAppMenus(appKey)
      if (!result) {
        // 加载失败，不选中
        return
      }

      // 更新应用树的菜单数据
      const appNode = appMenuTree.value.find(app => app.appKey === appKey)
      if (appNode) {
        appNode.menuTree = result.menuTree

        // 自动展开该应用
        expandedApps.value.push(appKey)

        // 更新展开的菜单节点
        const expandIds = getExpandIdsFromTree(result.menuTree)
        expandedMenuKeys.value.set(appKey, expandIds)
      }
    }

    // 添加应用到选中列表
    checkedAppKeys.value.push(appKey)

    // 全选该应用下所有菜单
    const appMenuIds = appMenuIdMap.value.get(appKey) || []
    checkedMenuIds.value = [...checkedMenuIds.value, ...appMenuIds]
  }
}
```

- [x] **Step 2: Commit**

```bash
git add src/views/system/role-menu/index.vue
git commit -m "feat(role-menu): add lazy load trigger to toggleApp"
```

---

### Task 6: 改造 handleSave 函数，拆分为串行双请求

**Files:**
- Modify: `src/views/system/role-menu/index.vue:449-467` (handleSave 函数)

- [x] **Step 1: 修改 handleSave 函数**

将现有的 `handleSave` 函数（第 449-467 行）替换为串行双请求版本：

```typescript
async function handleSave() {
  if (!roleId.value) return

  saveLoading.value = true
  try {
    // 第一步：绑定应用
    await assignRoleApps({
      roleId: roleId.value,
      appKeys: checkedAppKeys.value,
    })

    // 第二步：绑定菜单（应用绑定成功后执行）
    await assignRoleMenus({
      roleId: roleId.value,
      menuIds: checkedMenuIds.value,
    })

    window.$message?.success('权限分配成功')
    handleBack()
  } catch (error) {
    console.error('保存失败:', error)
    // 错误已在 API 层处理，这里只需显示通用提示
    window.$message?.error('权限分配失败')
  } finally {
    saveLoading.value = false
  }
}
```

- [x] **Step 2: Commit**

```bash
git add src/views/system/role-menu/index.vue
git commit -m "feat(role-menu): split save into two serial requests"
```

---

### Task 7: 验证与最终提交

**Files:**
- Verify: `src/views/system/role-menu/index.vue`

- [x] **Step 1: 检查代码完整性**

运行 TypeScript 类型检查，确保无语法错误：

```bash
cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center
npm run type-check
```

预期输出：无错误或仅与本文件无关的错误

- [x] **Step 2: 手动功能验证**

在浏览器中测试以下场景：

1. **懒加载验证**：进入角色菜单页面，验证应用列表显示但菜单树为空
2. **展开触发加载**：点击应用展开箭头，验证菜单树加载并渲染
3. **缓存验证**：再次折叠/展开同一应用，验证不重复请求
4. **选中触发加载**：点击未展开应用的 checkbox，验证菜单加载并全选
5. **双请求提交**：修改选中状态后保存，验证网络请求为两个独立请求

- [x] **Step 3: 最终 Commit**

```bash
git add -A
git commit -m "feat(role-menu): implement lazy load and dual request save

- Menu tree lazy loads on first app expand
- Save splits into assignRoleApps + assignRoleMenus
- Unexpanded app selection triggers lazy load
- Cache loaded menus to avoid duplicate requests"
```

---

## 实现完成标志

- [x] 所有 7 个 Task 完成
- [x] TypeScript 类型检查通过
- [x] 手动功能验证通过
- [x] 最终提交完成

---

## 注意事项

1. **数据回显**：未展开应用的菜单勾选状态不渲染，只有展开后才能看到
2. **统计显示**：只显示已选择的应用数量，菜单数量在展开的应用下方局部显示
3. **错误中断**：应用绑定失败时直接报错退出，不执行菜单绑定
4. **缓存清理**：页面返回时组件销毁，缓存自动清空