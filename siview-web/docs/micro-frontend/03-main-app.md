# 03 - 基座应用详解

> 详细了解基座应用的职责、关键文件和核心模块实现

---

## 目录

- [3.1 基座应用的角色与职责](#3.1-基座应用的角色与职责)
- [3.2 核心文件详解](#3.2-核心文件详解)
- [3.3 路由系统详解](#3.3-路由系统详解)
- [3.4 状态管理详解](#3.4-状态管理详解)
- [3.5 子应用容器组件](#3.5-子应用容器组件)
- [3.6 其他关键模块](#3.6-其他关键模块)

---

## 3.1 基座应用的角色与职责

### 基座应用的核心定位

**基座应用（siview-center）**是微前端架构的容器，负责：

1. **作为容器承载子应用**
   - 提供子应用挂载的 DOM 容器
   - 管理子应用的加载与卸载生命周期

2. **路由管理与导航控制**
   - 配置全局路由，区分基座路由与子应用路由
   - 通过路由守卫判断当前路由属于哪个应用
   - 控制路由跳转和导航

3. **用户权限与应用加载管理**
   - 用户登录后获取用户拥有的应用列表
   - 根据应用列表动态注册子应用
   - 管理子应用的加载状态

4. **全局状态维护**
   - 维护用户信息、权限数据
   - 维护子应用列表、加载状态
   - 维护全局配置（主题、字典等）

### 基座应用与子应用的职责边界

| 职责 | 基座应用 | 子应用 |
|------|---------|--------|
| **路由管理** | 全局路由，判断子应用路由 | 内部路由，适配 base 路径 |
| **状态管理** | 全局状态（用户、应用列表） | 独立状态，接收基座数据 |
| **用户认证** | 登录、获取应用列表 | 接收用户信息（从基座传递） |
| **应用加载** | 注册、加载、卸载子应用 | 导出生命周期函数 |
| **导航控制** | 控制全局导航 | 控制子应用内部导航 |
| **容器渲染** | 渲染子应用容器组件 | 渲染子应用页面 |

---

## 3.2 核心文件详解

### 3.2.1 入口文件：main.ts

**文件路径**：`main/siview-center/src/main.ts`

**作用**：基座应用的启动入口，初始化 Vue 应用和相关插件。

**核心代码解读**：

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupRouter } from './router'
import App from './App.vue'

// plugin
import { setupNaive, setupGlobalMethods, setupCustomComponents } from '@/plugins'

// debug tools
import '@/utils/debug-token'

// 导入Tailwind 的三个核心样式层
import '@/styles/tailwind.css'

// 导入自定义样式类
import '@/styles/index.scss'

// 引入全局样式
import './assets/styles/main.css'

/**
 *  创建 Vue 应用实例
 */
const app = createApp(App)

// 设置全局 Vue 应用实例（供微前端初始化使用）
window.__VUE_APP__ = app

/**
 * 安装 Pinia 状态管理
 * 挂载到 #app 元素
 */
app.use(createPinia())

/**
 * 安装 Vue Router 路由管理
 * 挂载到 #app 元素
 */
setupRouter(app)

// 注册全局常用的 naive-ui 组件
setupNaive(app)

// 注册全局自定义组件
setupCustomComponents(app)

console.log('init app', window)

app.mount('#app')
```

**关键步骤**：

1. **创建 Vue 应用实例**：`createApp(App)` 创建 Vue 3 应用
2. **设置全局实例**：`window.__VUE_APP__ = app`，供微前端模块访问
3. **安装 Pinia**：`app.use(createPinia())`，状态管理
4. **安装路由**：`setupRouter(app)`，配置路由系统
5. **注册组件**：`setupNaive(app)` 和 `setupCustomComponents(app)`，全局组件
6. **挂载应用**：`app.mount('#app')`，挂载到 DOM

**注意**：微前端初始化在登录后进行（详见 3.3 路由系统详解）。

### 3.2.2 微前端初始化：plugins/micro-frontend/index.ts

**文件路径**：`main/siview-center/src/plugins/micro-frontend/index.ts`

**作用**：初始化 qiankun 微前端框架，注册用户拥有的子应用。

**核心函数**：`setupMicroFrontend`

**详细代码解读**：

```typescript
export async function setupMicroFrontend(vueApp: VueApp): Promise<void> {
  // 1. 检查是否已初始化，避免重复初始化
  if (initialized) {
    console.warn('[微前端] 已初始化，跳过')
    return
  }

  const microAppStore = useMicroAppStoreWithOut()
  const userStore = useUserStore()

  try {
    // 2. 设置初始化状态（避免并发初始化）
    microAppStore.setInitializing(true)
    console.log('[微前端] 开始初始化...')

    // 3. 获取用户应用列表（已在登录后通过 requestUserApps 加载）
    const userApps = userStore.getUserApps
    console.log('[微前端] 用户应用列表:', userApps?.length || 0)

    if (!userApps || userApps.length === 0) {
      console.log('[微前端] 无子应用需要注册')
      initialized = true
      microAppStore.setInitializing(false)
      return
    }

    // 4. 过滤出有效的子应用（有主分支且有入口地址）
    const validChildApps = userApps.filter(app => {
      const mainBranch = app.branches?.find(b => b.isMain === 1)
      return mainBranch?.url
    })

    // 5. 验证子应用列表（检查 appKey、entry 等）
    const validCount = validateApps(validChildApps)
    console.log(`[微前端] 有效子应用数量: ${validCount}`)

    if (validChildApps.length === 0) {
      console.log('[微前端] 无有效子应用')
      initialized = true
      microAppStore.setInitializing(false)
      return
    }

    // 6. 注册子应用到 qiankun（调用 registerChildApps）
    registerChildApps(validChildApps, vueApp)

    // 7. 启动 qiankun（启用预加载和样式隔离）
    startQiankun({
      prefetch: true,           // 预加载子应用资源
      experimentalStyleIsolation: true,  // 实验性样式隔离
    })

    // 8. 标记初始化完成
    initialized = true
    microAppStore.setInitializing(false)

    console.log('[微前端] 初始化完成')
  } catch (error) {
    console.error('[微前端] 初始化失败:', error)
    microAppStore.setInitializing(false)
    throw error
  }
}
```

**执行流程总结**：

```
用户登录
 ↓
获取用户应用列表（userStore.requestUserApps）
 ↓
调用 setupMicroFrontend
 ↓
过滤有效子应用（有主分支且有 URL）
 ↓
注册子应用（registerChildApps）
 ↓
启动 qiankun（prefetch、样式隔离）
 ↓
初始化完成
```

---

## 3.3 路由系统详解

### 路由配置结构

**文件路径**：`main/siview-center/src/router/index.ts`

**基座应用路由配置示例**：

```typescript
// 基座应用路径前缀
const BASE_PATH = `/${AppKeyEnum.SIVIEW_BASE}`

const routes: RouteRecordRaw[] = [
  // 登录页面（不需要布局）
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login.vue'),
    meta: { title: '登录 | SiView', requiresAuth: false }
  },
  // 基座应用根路由（包含布局组件）
  {
    path: BASE_PATH,
    name: 'base-root',
    component: () => import('@/layout/BaseLayout.vue'),
    redirect: DEFAULT_ROUTE_AFTER_LOGIN,
    meta: { title: 'SiView', appKey: AppKeyEnum.SIVIEW_BASE },
    children: [
      // 应用卡片页面（登录后首页）
      {
        path: 'app-card',
        name: 'AppCard',
        component: () => import('@/views/app-card/index.vue'),
        meta: { title: '我的应用', appKey: AppKeyEnum.SIVIEW_BASE }
      },
      // Dashboard 页面
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: '仪表盘', appKey: AppKeyEnum.SIVIEW_BASE }
      },
      // 动态路由会通过 router.addRoute 添加
      // 子应用通配路由（必须放在最后）
      {
        path: ':appKey/:pathMatch(.*)*',
        name: 'micro-app-catchall',
        component: () => import('@/views/micro-app/MicroAppContainer.vue'),
        props: true, // 将路由参数作为 props 传递
        meta: { title: '子应用', isMicroApp: true }
      }
    ]
  },
  // 根路径重定向
  {
    path: '/',
    redirect: DEFAULT_ROUTE_AFTER_LOGIN
  }
]
```

**路由配置说明**：

1. **基座应用路由**：`/siview-base/*` 路径，如 `/siview-base/dashboard`、`/siview-base/app-card`
2. **子应用路由**：`/siview-base/:appKey/*` 路径，如 `/siview-base/siview-iot/device`
3. **子应用通配路由**：`path: ':appKey/:pathMatch(.*)*'`，匹配所有子应用路由
4. **路由参数传递**：`props: true`，将路由参数（appKey、pathMatch）传递给容器组件

### 路由守卫机制

**文件路径**：`main/siview-center/src/router/router-guards.ts`

**全局路由守卫职责**：

1. **权限验证**：检查用户是否登录，未登录跳转到登录页
2. **动态路由生成**：根据用户权限动态添加路由
3. **页面标题设置**：根据路由 meta 设置页面标题

**子应用路由守卫**：见 3.3.1 节

### 3.3.1 路由守卫：子应用切换逻辑

**文件路径**：`main/siview-center/src/router/guards/microAppGuard.ts`

**作用**：判断当前路由是否属于子应用，设置激活状态。

**详细代码解读**：

```typescript
export function createMicroAppGuard(router: Router): void {
  microAppStore = useMicroAppStoreWithOut()

  router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized) => {
    // 1. 从路径中提取可能的 appKey（路径格式: /siview-base/:appKey/:path）
    const potentialAppKey = extractChildAppKey(to.path)

    // 2. 如果无 appKey，说明路径不以基座前缀开头，直接放行
    if (!potentialAppKey) {
      microAppStore.setActiveApp('')
      return true
    }

    // 3. 如果 appKey 为基座应用标识（如访问 /siview-base 本身），清除激活状态
    if (potentialAppKey === AppKeyEnum.SIVIEW_BASE) {
      microAppStore.setActiveApp('')
      return true
    }

    // 4. 判断是否为已知的子应用
    //    - 枚举定义的子应用（如 siview-iot）
    //    - 动态注册的子应用（从后端获取）
    const isKnownChildApp = isChildAppKey(potentialAppKey)
    const isRegisteredChildApp = microAppStore.getChildApps.some(app => app.appKey === potentialAppKey)
    const isChildApp = isKnownChildApp || isRegisteredChildApp

    if (isChildApp) {
      // === 是子应用路由 ===
      // 5. 设置当前激活的子应用
      microAppStore.setActiveApp(potentialAppKey)
      console.log(`[微前端守卫] 检测到子应用路由: ${potentialAppKey}, 设置 activeAppKey: ${microAppStore.activeAppKey}`)

      // 6. 检查子应用加载状态
      const currentStatus = microAppStore.getAppLoadStatus(potentialAppKey)

      if (currentStatus === MicroAppLoadStatusEnum.LOADING) {
        window.$loadingBar?.start()
      }

      if (currentStatus === MicroAppLoadStatusEnum.LOAD_ERROR) {
        console.error(`[微前端守卫] 子应用 ${potentialAppKey} 加载失败`)
      }

      // 7. 放行，让 qiankun 处理子应用加载
      return true
    } else {
      // === 不是子应用，是基座路由 ===
      // 8. 清除子应用激活状态
      microAppStore.setActiveApp('')
      console.log(`[微前端守卫] ${potentialAppKey} 不是子应用，是基座路由，清除 activeAppKey`)

      // 9. 直接放行，让基座路由处理
      return true
    }
  })

  router.afterEach((to: RouteLocationNormalized) => {
    const appKey = extractChildAppKey(to.path)

    // 如果离开子应用
    if (microAppStore.getActiveAppKey && microAppStore.getActiveAppKey !== appKey) {
      console.log(`[微前端守卫] 离开子应用: ${microAppStore.getActiveAppKey}`)
    }
  })
}
```

**路由判断逻辑总结**：

```
路由变化（beforeEach）
 ↓
从路径提取 appKey（extractChildAppKey）
 ↓
判断是否为子应用
 ├── 是子应用 → 设置 activeAppKey，放行
 ├── 是基座应用 → 清除 activeAppKey，放行
 └ 不是已知应用 → 清除 activeAppKey，放行
```

---

## 3.4 状态管理详解

### Pinia Store 模块划分

基座应用使用 Pinia 进行状态管理，主要模块：

| Store 模块 | 文件路径 | 作用 |
|-----------|---------|------|
| **microApp** | `store/modules/microApp.ts` | 子应用状态管理（核心） |
| **user** | `store/modules/user.ts` | 用户信息与权限 |
| **asyncRoute** | `store/modules/asyncRoute.ts` | 动态路由管理 |
| **dict** | `store/modules/dict.ts` | 字典数据 |
| **theme** | `store/modules/theme.ts` | 主题设置 |
| **systemSetting** | `store/modules/systemSetting.ts` | 系统配置 |

### 3.4.1 microApp store：子应用状态管理

**文件路径**：`main/siview-center/src/store/modules/microApp.ts`

**作用**：管理子应用列表、加载状态、激活状态。

**状态定义**：

```typescript
export interface IMicroAppState {
  /** 子应用列表（从 getUserApps 获取） */
  childApps: App[]
  /** 当前激活的子应用 appKey */
  activeAppKey: string
  /** 子应用加载状态映射 */
  appLoadStatus: Record<string, MicroAppLoadStatusEnum>
  /** 子应用 entry 映射 */
  appEntryMap: Record<string, string>
  /** 是否正在初始化子应用 */
  initializing: boolean
}
```

**核心 Actions**：

```typescript
actions: {
  /** 设置子应用列表 */
  setChildApps(apps: App[]) {
    this.childApps = apps
    // 构建 entry 映射（从后端 URL 提取入口地址）
    this.buildEntryMap()
  },

  /** 构建子应用 entry 映射 */
  buildEntryMap() {
    const entryMap: Record<string, string> = {}
    const isDev = isDevEnvironment()

    this.childApps.forEach(app => {
      // 优先使用后端返回的 URL
      const mainBranch = app.branches?.find(b => b.isMain === 1)
      if (mainBranch?.url) {
        const entryUrl = extractEntryUrl(mainBranch.url)
        entryMap[app.appKey] = entryUrl
        return
      }

      // 后端 URL 无效时，开发环境尝试使用本地地址
      if (isDev) {
        const localEntry = DEV_MICRO_APP_ENTRY_MAP[app.appKey]
        if (localEntry) {
          entryMap[app.appKey] = localEntry
          return
        }
      }

      console.warn(`[MicroAppStore] 无法获取入口: ${app.appKey}`)
    })
    this.appEntryMap = entryMap
  },

  /** 设置当前激活子应用 */
  setActiveApp(appKey: string) {
    this.activeAppKey = appKey
  },

  /** 设置子应用加载状态 */
  setAppLoadStatus(appKey: string, status: MicroAppLoadStatusEnum) {
    this.appLoadStatus[appKey] = status
  },

  /** 清空状态 */
  clear() {
    this.childApps = []
    this.activeAppKey = ''
    this.appLoadStatus = {}
    this.appEntryMap = {}
    this.initializing = false
  }
}
```

**核心 Getters**：

```typescript
getters: {
  /** 获取子应用列表 */
  getChildApps(): App[] {
    return this.childApps
  },

  /** 获取当前激活子应用 */
  getActiveApp(): App | undefined {
    return this.childApps.find(app => app.appKey === this.activeAppKey)
  },

  /** 获取当前激活子应用 appKey */
  getActiveAppKey(): string {
    return this.activeAppKey
  },

  /** 判断是否为基座应用 */
  isBaseApp(): boolean {
    return this.activeAppKey === AppKeyEnum.SIVIEW_BASE || this.activeAppKey === ''
  },

  /** 获取子应用加载状态 */
  getAppLoadStatus(): (appKey: string) => MicroAppLoadStatusEnum {
    return (appKey: string) => this.appLoadStatus[appKey] || MicroAppLoadStatusEnum.NOT_LOADED
  },

  /** 获取子应用 entry */
  getAppEntry(): (appKey: string) => string | undefined {
    return (appKey: string) => this.appEntryMap[appKey]
  }
}
```

### 3.4.2 user store：用户信息与应用权限

**文件路径**：`main/siview-center/src/store/modules/user.ts`

**作用**：管理用户信息、权限数据、应用列表。

**核心功能**：

- 用户登录后获取用户信息
- 获取用户拥有的应用列表（`requestUserApps`）
- 管理用户权限数据
- 用户退出时清理状态

---

## 3.5 子应用容器组件

**文件路径**：`main/siview-center/src/views/micro-app/MicroAppContainer.vue`

**作用**：渲染子应用容器，显示加载状态和错误状态。

**组件 Props**：

```typescript
const props = defineProps<{
  /** 子应用标识（从路由参数传递） */
  appKey?: string
  /** 子应用路径（从路由参数传递） */
  pathMatch?: string | string[]
}>()
```

**核心逻辑**：

```typescript
// 1. 检查是否是有效的子应用
const isValidMicroApp = computed(() => {
  const appKey = currentAppKey.value

  // 基座应用不是子应用
  if (appKey === AppKeyEnum.SIVIEW_BASE || !appKey) {
    return false
  }

  // 检查是否在枚举定义中
  if (isChildAppKey(appKey)) {
    return true
  }

  // 检查是否在动态注册的子应用列表中
  const isRegistered = microAppStore.getChildApps.some(app => app.appKey === appKey)
  if (isRegistered) {
    return true
  }

  // 检查是否有 entry 映射
  const hasEntry = microAppStore.appEntryMap[appKey]
  if (hasEntry) {
    return true
  }

  // 检查是否有开发环境映射
  const hasDevEntry = getDevMicroAppEntry(appKey)
  if (hasDevEntry) {
    return true
  }

  return false
})

// 2. 加载状态
const isLoading = computed(() => {
  const status = getAppLoadStatus(currentAppKey.value)
  return status === MicroAppLoadStatusEnum.LOADING || status === MicroAppLoadStatusEnum.NOT_LOADED
})

// 3. 错误状态
const isError = computed(() => {
  return getAppLoadStatus(currentAppKey.value) === MicroAppLoadStatusEnum.LOAD_ERROR
})
```

**用户交互**：

- **重试加载**：`handleRetry()` - 重置状态并刷新页面
- **返回首页**：`handleGoHome()` - 清除子应用状态，跳转到首页

---

## 3.6 其他关键模块

### 3.6.1 子应用注册与配置构建

**文件路径**：`main/siview-center/src/plugins/micro-frontend/registerApps.ts`

**作用**：使用 qiankun 的 registerMicroApps 注册子应用。

**详细说明**：见 06-code-analysis.md#6.1.2

### 3.6.2 生命周期钩子管理

**文件路径**：`main/siview-center/src/plugins/micro-frontend/lifecycle.ts`

**作用**：创建 qiankun 的生命周期钩子（beforeLoad、afterMount 等）。

**详细说明**：见 06-code-analysis.md#6.1.3

### 3.6.3 API 接口定义

**文件路径**：`main/siview-center/src/api/system/app.ts`

**作用**：定义应用管理相关的 API 接口。

**核心 API**：

- `requestUserApps()` - 获取用户拥有的应用列表
- `requestAppList()` - 获取所有应用列表（管理员）
- `requestAppBranchList()` - 获取应用分支列表

---

## 小结

通过本章节，你应该理解：

1. ✓ 基座应用作为容器，负责路由管理、用户认证、子应用加载
2. ✓ 基座应用的核心文件：main.ts、plugins/micro-frontend/index.ts、router/guards/microAppGuard.ts
3. ✓ 路由系统：基座路由配置、子应用路由通配、路由守卫判断逻辑
4. ✓ 状态管理：microApp store 管理子应用状态、user store 管理用户信息
5. ✓ 子应用容器组件：渲染容器、显示状态、处理错误

**下一步**：阅读 [04-sub-app.md](./04-sub-app.md) 详细了解子应用的职责和关键文件。