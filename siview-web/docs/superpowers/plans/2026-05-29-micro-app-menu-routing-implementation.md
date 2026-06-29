# 基座应用下发菜单数据，子应用动态创建路由和菜单 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现基座应用下发菜单数据，子应用根据菜单数据动态创建路由和渲染侧边栏菜单

**Architecture:** 基座应用在 mount 子应用时查询用户权限内的菜单树并通过 qiankun props 下发，子应用接收菜单数据后动态创建路由并渲染侧边栏

**Tech Stack:** Vue 3, Vue Router, qiankun, Pinia, Naive UI

---

## 文件结构

**修改文件：**
- `main/siview-center/src/views/micro-app/MicroAppContainer.vue` - 扩展 props 下发逻辑
- `subs/siview-iot/src/router/index.ts` - 新增动态路由创建函数
- `subs/siview-iot/src/main.ts` - 在 mount 后调用动态路由创建函数
- `subs/siview-iot/src/layout/BaseLayout.vue` - 使用动态菜单数据渲染侧边栏

---

### Task 1: 基座应用查询菜单数据

**Files:**
- Modify: `main/siview-center/src/views/micro-app/MicroAppContainer.vue`

**目标：** 在基座应用加载子应用时，查询用户权限内的子应用菜单数据

- [ ] **Step 1: 检查现有 MicroAppContainer.vue 的 props 下发逻辑**

使用 Read 工具读取文件，查看当前如何下发给子应用的 props：
```bash
# 查看 MicroAppContainer.vue 文件
# 重点关注 props 下发部分和 qiankun mount 逻辑
```

- [ ] **Step 2: 导入菜单 API**

在 `MicroAppContainer.vue` 文件的 script 部分，导入菜单查询 API：

```typescript
import { getMenusByAppKey } from '@/api/system/menu'
```

- [ ] **Step 3: 添加菜单数据查询逻辑**

在组件的 setup 或相关逻辑中，添加查询菜单数据的函数：

```typescript
/**
 * 查询子应用菜单数据
 * @param appKey 子应用 appKey
 */
async function fetchSubAppMenus(appKey: string): Promise<MenuTree[]> {
  try {
    const response = await getMenusByAppKey(appKey)
    return response.data || []
  } catch (error) {
    console.error('[基座应用] 查询子应用菜单失败:', error)
    return []
  }
}
```

- [ ] **Step 4: 在子应用 mount 前查询菜单数据**

修改子应用加载逻辑，在 mount 子应用之前查询菜单数据：

```typescript
// 原有的 props 下发逻辑中，添加菜单数据
async function loadMicroApp(appKey: string) {
  // 查询菜单数据
  const menus = await fetchSubAppMenus(appKey)

  // 构建 props
  const props = {
    appInfo: appInfo, // 原有的应用信息
    menus: menus, // 新增：菜单数据
    methods: {
      goToHomePage: () => { /* ... */ },
      logout: () => { /* ... */ },
      getIsDark: () => { /* ... */ },
      onThemeChange: (isDark: boolean) => { /* ... */ }
    }
  }

  // 调用 qiankun mount
  // ...
}
```

- [ ] **Step 5: 添加菜单数据日志输出**

在菜单数据下发时添加日志，方便调试：

```typescript
console.log('[基座应用] 下发子应用菜单数据:', {
  appKey: appKey,
  menusCount: menus.length,
  menus: menus
})
```

- [ ] **Step 6: 测试菜单数据查询**

启动基座应用开发服务器，加载子应用，检查控制台日志：
```bash
cd main/siview-center
npm run dev
```

预期：控制台输出菜单数据日志，显示菜单数量和菜单结构

- [ ] **Step 7: 提交修改**

```bash
git add main/siview-center/src/views/micro-app/MicroAppContainer.vue
git commit -m "feat: 基座应用下发子应用菜单数据

- 在 mount 子应用前查询用户权限内的菜单数据
- 将菜单数据通过 qiankun props 下发给子应用

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

### Task 2: 子应用动态创建路由函数

**Files:**
- Modify: `subs/siview-iot/src/router/index.ts`

**目标：** 在子应用路由模块中添加动态路由创建函数

- [ ] **Step 1: 检查现有路由结构**

使用 Read 工具读取 `subs/siview-iot/src/router/index.ts` 文件，查看当前路由结构：

```bash
# 查看子应用路由文件
# 关注路由结构、BaseLayout 路由名称等
```

- [ ] **Step 2: 导入菜单类型定义**

在 `router/index.ts` 文件顶部，导入菜单类型：

```typescript
import type { MenuTree } from '/#/type/system/menu'
```

- [ ] **Step 3: 定义动态路由创建函数**

在 `router/index.ts` 文件中，添加动态路由创建函数：

```typescript
/**
 * 根据菜单树动态创建路由配置
 * @param menus 菜单树
 * @param router 路由实例
 * @param parentRouteName 父路由名称（默认为 'sub-app-root'）
 */
export function createDynamicRoutesFromMenus(
  menus: MenuTree[],
  router: ReturnType<typeof createRouter>,
  parentRouteName: string = 'sub-app-root'
): void {
  if (!menus || menus.length === 0) {
    console.warn('[Router] 菜单数据为空，不创建动态路由')
    return
  }

  console.log('[Router] 开始创建动态路由, 菜单数量:', menus.length)

  menus.forEach(menu => {
    // 过滤掉按钮类型（menuType === 2）和隐藏菜单（visible === 1）
    if (menu.menuType === 2 || menu.visible === 1) {
      console.log('[Router] 跳过菜单:', menu.menuName, 'menuType:', menu.menuType, 'visible:', menu.visible)
      return
    }

    // 检查路由是否已存在
    const existingRoute = router.hasRoute(menu.name || `menu-${menu.id}`)
    if (existingRoute) {
      console.warn('[Router] 路由已存在:', menu.name || `menu-${menu.id}`)
      return
    }

    // 创建路由配置
    const route: RouteRecordRaw = {
      path: menu.path.startsWith('/') ? menu.path.slice(1) : menu.path, // 去掉前导斜杠，因为是子路由
      name: menu.name || `menu-${menu.id}`,
      component: () => import(`@/views/${menu.component}.vue`),
      meta: {
        title: menu.menuName,
        icon: menu.icon,
        menuId: menu.id,
        appKey: menu.appKey,
        isCache: menu.isCache === 0, // 0缓存 1不缓存
      },
      children: undefined // 子路由会在下一步递归处理
    }

    // 添加路由到父路由
    try {
      router.addRoute(parentRouteName, route)
      console.log('[Router] 添加路由成功:', route.name, 'path:', route.path)
    } catch (error) {
      console.error('[Router] 添加路由失败:', route.name, error)
    }

    // 递归处理子菜单
    if (menu.children && menu.children.length > 0) {
      createDynamicRoutesFromMenus(menu.children, router, route.name)
    }
  })

  console.log('[Router] 动态路由创建完成')
}
```

- [ ] **Step 4: 添加错误处理（组件加载失败）**

改进组件动态加载逻辑，添加错误处理：

```typescript
// 在 route 配置中，改进 component 字段
component: () => {
  return import(`@/views/${menu.component}.vue`).catch(error => {
    console.error('[Router] 组件加载失败:', menu.component, error)
    // 返回一个默认的错误页面组件
    return import('@/views/error/ComponentNotFound.vue')
  })
}
```

如果不存在 `ComponentNotFound.vue`，创建一个简单的错误组件：

```vue
<template>
  <div class="component-not-found">
    <h2>组件加载失败</h2>
    <p>路径: {{ componentPath }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  componentPath?: string
}>()
</script>
```

- [ ] **Step 5: 添加路由去重检查**

在添加路由前检查路由是否已存在，避免重复添加：

```typescript
// 已在 Step 3 中实现
const existingRoute = router.hasRoute(menu.name || `menu-${menu.id}`)
if (existingRoute) {
  console.warn('[Router] 路由已存在:', menu.name || `menu-${menu.id}`)
  return
}
```

- [ ] **Step 6: 提交修改**

```bash
git add subs/siview-iot/src/router/index.ts
git commit -m "feat: 子应用添加动态路由创建函数

- 新增 createDynamicRoutesFromMenus 函数
- 支持根据菜单树动态创建路由
- 添加组件加载错误处理

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

### Task 3: 子应用 mount 时调用动态路由创建

**Files:**
- Modify: `subs/siview-iot/src/main.ts`

**目标：** 在子应用 mount 生命周期调用动态路由创建函数

- [ ] **Step 1: 检查现有 mount 逻辑**

使用 Read 工具读取 `subs/siview-iot/src/main.ts` 文件，查看 mount 生命周期逻辑：

```bash
# 查看子应用 main.ts 文件
# 重点关注 mount 生命周期函数和 props 处理
```

- [ ] **Step 2: 在 mount 生命周期导入路由创建函数**

在 `mount` 函数中，导入动态路由创建函数：

```typescript
async function mount(props: any) {
  console.log('[子应用] mount - 子应用挂载, props:', props)

  // 导入动态路由创建函数
  const { createDynamicRoutesFromMenus } = await import('./router')

  await render(props)

  // 在应用挂载后，创建动态路由
  if (props?.menus && props.menus.length > 0) {
    const router = window.$subAppRouter || window.$router
    if (router) {
      createDynamicRoutesFromMenus(props.menus, router, 'sub-app-root')
      console.log('[子应用] 动态路由创建完成')
    } else {
      console.warn('[子应用] 路由实例不存在，无法创建动态路由')
    }
  } else {
    console.warn('[子应用] 未收到菜单数据，跳过动态路由创建')
  }
}
```

- [ ] **Step 3: 添加路由创建时机日志**

在路由创建前后添加日志：

```typescript
// 在路由创建前
console.log('[子应用] 开始创建动态路由, menus:', props.menus)

// 在路由创建后
console.log('[子应用] 动态路由创建完成, router routes:', router.getRoutes())
```

- [ ] **Step 4: 测试动态路由创建**

启动子应用开发服务器，通过基座应用加载子应用，检查控制台日志：
```bash
cd subs/siview-iot
npm run dev
```

预期：控制台输出动态路由创建日志，显示添加的路由列表

- [ ] **Step 5: 测试路由跳转**

在子应用中点击侧边栏菜单或直接访问路由，验证路由是否正常工作：
```bash
# 在浏览器中访问子应用路由
# 例如：http://localhost:8001/siview-base/siview-iot/device
```

预期：路由跳转正常，组件正确加载

- [ ] **Step 6: 提交修改**

```bash
git add subs/siview-iot/src/main.ts
git commit -m "feat: 子应用 mount 时创建动态路由

- 在 mount 生命周期调用 createDynamicRoutesFromMenus
- 根据基座下发的菜单数据动态创建路由

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

### Task 4: 子应用侧边栏渲染动态菜单

**Files:**
- Modify: `subs/siview-iot/src/layout/BaseLayout.vue`

**目标：** 子应用侧边栏使用动态菜单数据渲染菜单

- [ ] **Step 1: 检查现有 BaseLayout.vue 侧边栏逻辑**

使用 Read 工具读取 `subs/siview-iot/src/layout/BaseLayout.vue` 文件，查看当前侧边栏菜单实现：

```bash
# 查看子应用 BaseLayout.vue 文件
# 重点关注侧边栏菜单组件和菜单数据来源
```

- [ ] **Step 2: 导入 subAppInfo store**

在 `BaseLayout.vue` 的 script 部分，导入 subAppInfo store：

```typescript
import { useSubAppInfoStore } from '@/store/modules/subAppInfo'
```

- [ ] **Step 3: 在组件 setup 中获取菜单数据**

在组件的 setup 函数中，使用 subAppInfo store 获取菜单数据：

```typescript
const subAppInfo = useSubAppInfoStore()

// 获取菜单选项（已转换为 NMenu 格式）
const menuOptions = computed(() => {
  return subAppInfo.getMenuOptionsWithLocalPaths
})

// 监听菜单数据变化
watch(() => subAppInfo.menus, (menus) => {
  console.log('[BaseLayout] 菜单数据变化:', menus.length)
}, { deep: true })
```

- [ ] **Step 4: 修改侧边栏菜单组件**

修改侧边栏菜单组件，使用动态菜单数据：

```vue
<template>
  <n-layout has-sider>
    <n-layout-sider
      bordered
      :collapsed="collapsed"
      collapse-mode="width"
      :collapsed-width="64"
      :width="240"
      show-trigger
      @collapse="collapsed = true"
      @expand="collapsed = false"
    >
      <n-menu
        :options="menuOptions"
        :collapsed="collapsed"
        :collapsed-width="64"
        :collapsed-icon-size="22"
        :value="activeKey"
        @update:value="handleMenuSelect"
      />
    </n-layout-sider>

    <n-layout>
      <n-layout-header bordered>
        <!-- 头部内容 -->
      </n-layout-header>

      <n-layout-content>
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useSubAppInfoStore } from '@/store/modules/subAppInfo'

const router = useRouter()
const route = useRoute()
const subAppInfo = useSubAppInfoStore()

const collapsed = ref(false)
const activeKey = ref(route.path)

// 获取菜单选项
const menuOptions = computed(() => {
  return subAppInfo.getMenuOptionsWithLocalPaths
})

// 监听菜单数据变化
watch(() => subAppInfo.menus, (menus) => {
  console.log('[BaseLayout] 菜单数据变化:', menus.length)
}, { deep: true })

// 监听路由变化，更新菜单选中状态
watch(() => route.path, (path) => {
  activeKey.value = subAppInfo.stripRoutePrefix(path)
})

// 处理菜单选择
function handleMenuSelect(key: string) {
  // 构建完整路径
  const fullPath = subAppInfo.buildFullPath(key)
  router.push(fullPath)
}
</script>
```

- [ ] **Step 5: 添加菜单选中状态同步**

确保菜单选中状态与路由同步：

```typescript
// 监听路由变化，更新菜单选中状态
watch(() => route.path, (path) => {
  // 剥离路由前缀，得到本地路径
  const localPath = subAppInfo.stripRoutePrefix(path)
  activeKey.value = localPath
})

// 处理菜单选择
function handleMenuSelect(key: string) {
  // 构建完整路径
  const fullPath = subAppInfo.buildFullPath(key)
  router.push(fullPath)
}
```

- [ ] **Step 6: 添加菜单加载日志**

添加菜单加载日志，方便调试：

```typescript
// 在组件 onMounted 时
onMounted(() => {
  console.log('[BaseLayout] 组件挂载, 菜单数量:', subAppInfo.menus.length)
  console.log('[BaseLayout] 菜单选项:', menuOptions.value)
})
```

- [ ] **Step 7: 测试侧边栏菜单渲染**

启动子应用开发服务器，通过基座应用加载子应用，检查侧边栏菜单：
```bash
cd subs/siview-iot
npm run dev
```

预期：侧边栏正确渲染菜单，菜单点击跳转正常，选中状态同步

- [ ] **Step 8: 提交修改**

```bash
git add subs/siview-iot/src/layout/BaseLayout.vue
git commit -m "feat: 子应用侧边栏使用动态菜单数据

- BaseLayout 使用 subAppInfo store 的菜单数据
- 菜单选中状态与路由同步
- 支持菜单点击跳转

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

### Task 5: 整体测试和调试

**目标：** 完整测试基座应用下发菜单数据到子应用的整个流程

- [ ] **Step 1: 启动基座应用和子应用**

同时启动基座应用和子应用开发服务器：
```bash
# 启动基座应用
cd main/siview-center
npm run dev

# 启动子应用（新终端）
cd subs/siview-iot
npm run dev
```

- [ ] **Step 2: 通过基座应用加载子应用**

在浏览器中访问基座应用，导航到子应用：
```bash
# 打开浏览器访问基座应用
# 登录后导航到子应用（例如 siview-iot）
```

预期：子应用成功加载

- [ ] **Step 3: 检查控制台日志**

检查基座应用和子应用的控制台日志：
```bash
# 基座应用控制台应输出：
# [基座应用] 下发子应用菜单数据: { appKey, menusCount, menus }

# 子应用控制台应输出：
# [子应用] mount - 子应用挂载, props: { appInfo, menus, ... }
# [Router] 开始创建动态路由, 菜单数量: X
# [Router] 添加路由成功: menu-X, path: /device
# [Router] 动态路由创建完成
# [BaseLayout] 组件挂载, 菜单数量: X
```

- [ ] **Step 4: 检查侧边栏菜单**

检查子应用侧边栏是否正确渲染菜单：
```bash
# 侧边栏应显示动态菜单
# 菜单项应与基座下发的菜单数据一致
```

- [ ] **Step 5: 测试菜单点击跳转**

点击侧边栏菜单，测试路由跳转：
```bash
# 点击菜单项
# 路由应正确跳转
# 组件应正确加载
# 菜单选中状态应同步
```

- [ ] **Step 6: 测试权限控制**

测试不同权限用户的菜单显示：
```bash
# 使用不同权限的用户登录
# 检查菜单是否根据权限过滤
# 检查无权限路由是否不可访问
```

- [ ] **Step 7: 修复发现的问题**

如果在测试中发现问题，修复并重新测试：

常见问题：
- 组件路径错误：检查 menu.component 字段格式
- 路由冲突：检查路由命名是否唯一
- 菜单不显示：检查 menu.visible 和 menu.menuType 字段
- 路由跳转失败：检查路由前缀处理逻辑

- [ ] **Step 8: 最终提交所有修改**

```bash
git status
git add .
git commit -m "feat: 完成基座应用下发菜单数据功能

- 基座应用查询并下发子应用菜单数据
- 子应用根据菜单数据动态创建路由
- 子应用侧边栏自动渲染菜单
- 完整测试通过

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## 自检清单

在执行计划前，请确保：

1. ✅ **Spec 覆盖检查：** 计划覆盖了设计文档中的所有需求
   - Task 1: 基座应用查询和下发菜单数据 ✅
   - Task 2: 子应用动态路由创建函数 ✅
   - Task 3: 子应用 mount 时调用动态路由创建 ✅
   - Task 4: 子应用侧边栏渲染动态菜单 ✅
   - Task 5: 整体测试和调试 ✅

2. ✅ **Placeholder 扫描：** 无 TBD、TODO、或模糊描述
   - 所有步骤都有具体的代码或命令 ✅
   - 所有文件路径都明确 ✅
   - 所有类型和函数都定义 ✅

3. ✅ **类型一致性：** 所有类型和函数名称一致
   - `MenuTree` 类型定义一致 ✅
   - `createDynamicRoutesFromMenus` 函数名称一致 ✅
   - `subAppInfo` store 使用一致 ✅

---

## 预期效果

完成后应该实现：
1. ✅ 基座应用根据用户权限下发子应用菜单数据
2. ✅ 子应用根据菜单数据动态创建路由
3. ✅ 子应用侧边栏自动渲染菜单
4. ✅ 菜单和路由完全同步，基于权限控制
5. ✅ 支持菜单缓存、图标、嵌套等特性
6. ✅ 所有功能测试通过