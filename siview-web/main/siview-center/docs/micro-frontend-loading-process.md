# 微前端加载子应用流程分析文档

> 文档创建时间：2026-05-19
> 项目：SiView 微前端架构
> 框架：qiankun v2.10.16

---

## 一、架构概述

### 1.1 技术选型

本项目采用 **qiankun** 作为微前端框架，同时保留 **@micro-zoe/micro-app** 作为备选方案。

**核心依赖：**
```json
{
  "qiankun": "^2.10.16",
  "@micro-zoe/micro-app": "^1.0.0-beta.5"
}
```

### 1.2 架构模式

采用**基座应用 + 子应用**的经典模式：

```
┌─────────────────────────────────────────┐
│           基座应用 (siview-center)        │
│  ┌─────────────────────────────────┐    │
│  │         布局系统                  │    │
│  │  ┌───────────────────────────┐  │    │
│  │  │   子应用容器区域            │  │    │
│  │  │  ┌─────────┐ ┌─────────┐  │  │    │
│  │  │  │子应用A  │ │子应用B  │  │  │    │
│  │  │  │(siview │ │(siview  │  │  │    │
│  │  │  │-admin) │ │-monitor)│  │  │    │
│  │  │  └─────────┘ └─────────┘  │  │    │
│  │  └───────────────────────────┘  │    │
│  └─────────────────────────────────┘    │
│                                         │
│  功能：路由、权限、菜单、应用管理         │
└─────────────────────────────────────────┘
```

---

## 二、核心模块介绍

### 2.1 目录结构

```
src/
├── plugins/
│   └── micro-frontend/           # 微前端核心模块
│       ├── index.ts              # 初始化入口
│       ├── registerApps.ts       # 子应用注册
│       ├── config.ts             # 配置构建
│       ├── lifecycle.ts          # 生命周期钩子
│       └── utils.ts              # 工具函数
├── store/
│   └── modules/
│       ├── microApp.ts           # 微前端状态管理
│       └── user.ts               # 用户应用列表
├── router/
│   ├── index.ts                  # 路由配置
│   ├── router-guards.ts          # 路由守卫
│   └── guards/
│       └── microAppGuard.ts      # 子应用路由守卫
├── hooks/
│   └── micro-app/
│       ├── useMicroApp.ts        # 子应用操作 Hook
│       └── useMicroAppRoute.ts   # 路由解析 Hook
├── layout/
│   └── BaseLayout.vue            # 布局组件（含子应用容器）
└── enums/
    └── micro-app-enums.ts        # 微前端枚举
```

### 2.2 模块职责

| 模块 | 职责 |
|------|------|
| `plugins/micro-frontend` | 微前端核心逻辑：初始化、注册、生命周期 |
| `store/modules/microApp` | 状态管理：子应用列表、加载状态、激活状态 |
| `router/guards/microAppGuard` | 路由守卫：检测子应用路由、触发加载 |
| `hooks/micro-app` | 组合式函数：路由解析、应用操作 |
| `layout/BaseLayout` | UI 容器：提供子应用挂载点 |

---

## 三、详细加载流程

### 3.1 启动流程

```
┌──────────────┐
│   应用启动    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  main.ts     │
│  创建 Vue 应用 │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────────┐
│        路由守卫初始化              │
│  (router-guards.ts)              │
│                                  │
│  1. 检查登录状态 (token)          │
│  2. 加载用户信息                  │
│  3. 加载菜单和动态路由             │
│  4. 初始化微前端 ◄────────────────┤ 关键步骤
└──────┬─────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│     微前端初始化                   │
│  (plugins/micro-frontend/index.ts)│
│                                  │
│  1. 从 userStore 获取用户应用列表  │
│  2. 过滤有效子应用                 │
│  3. 注册子应用                     │
│  4. 启动 qiankun                  │
└──────────────────────────────────┘
```

### 3.2 关键代码解析

#### 3.2.1 主应用入口 (`src/main.ts`)

```typescript
const app = createApp(App)

// 按顺序安装插件
app.use(createPinia())           // 1. 状态管理
setupRouter(app)                // 2. 路由（内部初始化微前端）
setupNaive(app)                 // 3. UI 组件库
setupCustomComponents(app)      // 4. 自定义组件

app.mount('#app')
```

#### 3.2.2 路由守卫初始化微前端 (`src/router/router-guards.ts`)

```typescript
// 路由守卫：在加载菜单和路由后初始化微前端
router.beforeEach(async (to, from) => {
  // ... 登录检查等逻辑 ...

  // 首次进入时
  if (!isInitialized) {
    // 1. 加载菜单和动态路由
    const firstRoutePath = await loadMenuAndRoutes(router)

    // 2. 初始化微前端（关键步骤）
    await initMicroFrontend(router)

    isInitialized = true
    return firstRoutePath
  }

  return true
})
```

#### 3.2.3 微前端初始化函数 (`src/plugins/micro-frontend/index.ts`)

```typescript
let initialized = false

export async function setupMicroFrontend(vueApp: VueApp): Promise<void> {
  // 防止重复初始化
  if (initialized) return

  // 1. 获取用户有权限的应用列表
  const userApps = userStore.getUserApps

  // 2. 过滤出有效的子应用
  //    有效条件：有主分支 且 主分支有入口地址
  const validChildApps = userApps.filter(app => {
    const mainBranch = app.branches?.find(b => b.isMain === 1)
    return mainBranch?.url
  })

  // 3. 注册子应用到 qiankun
  registerChildApps(validChildApps, vueApp)

  // 4. 启动 qiankun
  startQiankun({
    prefetch: true,                    // 开启预加载
    experimentalStyleIsolation: true,  // 开启样式隔离
  })

  initialized = true
}
```

### 3.3 子应用注册流程

#### 3.3.1 注册函数 (`src/plugins/micro-frontend/registerApps.ts`)

```typescript
let lifecycleHooks: LifecycleCallbacks<any>

export function registerChildApps(apps: AppType[], vueApp: VueApp): void {
  // 1. 构建子应用配置
  const configs = buildMicroAppConfigs(apps)

  // 2. 保存子应用列表到 Store
  microAppStore.setChildApps(apps)

  // 3. 创建生命周期钩子
  lifecycleHooks = createLifecycleHooks(vueApp)

  // 4. 使用 qiankun API 注册子应用
  registerMicroApps(
    configs.map(config => ({
      name: config.name,           // 子应用唯一标识
      entry: config.entry,         // 子应用入口 URL
      container: config.container, // 挂载容器选择器
      activeRule: config.activeRule, // 路由激活规则
      props: config.props,         // 传递给子应用的 props
    })),
    lifecycleHooks
  )
}
```

#### 3.3.2 配置构建 (`src/plugins/micro-frontend/config.ts`)

```typescript
export function buildMicroAppConfig(app: App): MicroAppConfig | null {
  // 获取主分支
  const mainBranch = app.branches?.find(b => b.isMain === 1)

  if (!mainBranch?.url) return null

  return {
    name: app.appKey,                                    // 如: 'siview-admin'
    entry: mainBranch.url,                               // 子应用入口地址
    container: `#micro-app-container-${app.appKey}`,    // 容器选择器
    activeRule: `/siview-base/${app.appKey}`,           // 激活规则
    props: {
      ...DEFAULT_MICRO_APP_CONFIG,
      appInfo: app,                                      // 传递应用信息
    },
  }
}
```

**配置说明：**

| 字段 | 说明 | 示例 |
|------|------|------|
| `name` | 子应用唯一标识 | `siview-admin` |
| `entry` | 子应用入口地址 | `http://localhost:3001` |
| `container` | 挂载容器选择器 | `#micro-app-container-siview-admin` |
| `activeRule` | 路由激活规则 | `/siview-base/siview-admin` |
| `props` | 传递给子应用的数据 | `{ appInfo, ... }` |

---

## 四、路由与加载触发

### 4.1 路由结构

**基座路由配置 (`src/router/index.ts`)：**

```typescript
const BASE_PATH = '/siview-base'

const routes: RouteRecordRaw[] = [
  // 登录页
  { path: '/login', name: 'Login', component: Login },

  // 基座应用根路由
  {
    path: BASE_PATH,  // '/siview-base'
    name: 'base-root',
    component: BaseLayout,
    children: [
      { path: 'app-card', name: 'AppCard', component: AppCard },
      { path: 'dashboard', name: 'Dashboard', component: Dashboard },
      // ... 其他基座路由
      // 动态路由通过 router.addRoute 动态添加
    ],
  },

  // 根路径重定向
  { path: '/', redirect: DEFAULT_ROUTE_AFTER_LOGIN },
]
```

**子应用路由规则：**
```
/siview-base/:appKey/:path*

例如：
- /siview-base/siview-admin/user/list    → siview-admin 子应用
- /siview-base/siview-monitor/dashboard  → siview-monitor 子应用
```

### 4.2 路由解析 Hook (`src/hooks/micro-app/useMicroAppRoute.ts`)

```typescript
/**
 * 从路径解析出子应用标识和子路径
 * @param path 完整路径，如 /siview-base/siview-admin/user/list
 * @returns { appKey: 'siview-admin', childPath: ['user', 'list'] }
 */
export function parseAppKeyFromPath(path: string) {
  const basePath = '/siview-base'
  const remainingPath = path.slice(basePath.length)
  const segments = remainingPath.split('/').filter(Boolean)

  // 第一个 segment 可能是子应用 appKey
  const potentialAppKey = segments[0]

  // 检查是否为已注册的子应用
  const childApps = microAppStore.getChildApps
  const isChildApp = childApps.some(app => app.appKey === potentialAppKey)

  if (isChildApp) {
    return {
      appKey: potentialAppKey,
      childPath: segments.slice(1)
    }
  }

  // 不是子应用，则是基座应用路由
  return { appKey: 'siview-base', childPath: segments }
}
```

### 4.3 子应用路由守卫 (`src/router/guards/microAppGuard.ts`)

```typescript
export function setupMicroAppGuard(router: Router) {
  router.beforeEach(async (to, from) => {
    const { appKey } = parseAppKeyFromPath(to.path)

    // 1. 如果是基座应用路由，放行
    if (appKey === AppKeyEnum.SIVIEW_BASE) {
      return true
    }

    // 2. 如果路由已匹配，说明是基座的动态路由，放行
    if (to.matched.length > 0) {
      return true
    }

    // 3. 检查是否为已注册的子应用
    const appInfo = getAppInfo(appKey)
    if (!appInfo) {
      return true  // 不是子应用，放行（可能404）
    }

    // 4. 设置当前激活的子应用
    microAppStore.setActiveApp(appKey)

    // 5. 检查加载状态
    const currentStatus = microAppStore.getAppLoadStatus(appKey)
    if (currentStatus === MicroAppLoadStatusEnum.LOADING) {
      window.$loadingBar?.start()  // 显示加载进度条
    }

    return true
  })
}
```

### 4.4 子应用容器 (`src/layout/BaseLayout.vue`)

```vue
<template>
  <NLayout has-sider>
    <!-- 侧边栏 -->
    <NLayoutSider>
      <Sidebar />
    </NLayoutSider>

    <!-- 内容区域 -->
    <NLayout>
      <NLayoutHeader>
        <Header />
      </NLayoutHeader>

      <NLayoutContent>
        <!-- 子应用容器：根据激活状态显示 -->
        <div
          v-if="isShowingMicroApp"
          :id="microAppContainerId"
          class="micro-app-container"
        >
          <NSpin :show="isLoading">
            <template #description>
              正在加载子应用...
            </template>
            <!-- qiankun 将子应用挂载到这里 -->
          </NSpin>
        </div>

        <!-- 基座应用内容 -->
        <router-view v-else />
      </NLayoutContent>
    </NLayout>
  </NLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMicroAppStore } from '@/store/modules/microApp'
import { AppKeyEnum } from '@/enums/app-enums'

const microAppStore = useMicroAppStore()

// 判断是否显示子应用容器
const isShowingMicroApp = computed(() => {
  const appKey = microAppStore.getActiveAppKey
  return appKey !== '' && appKey !== AppKeyEnum.SIVIEW_BASE
})

// 子应用容器 ID
const microAppContainerId = computed(() => {
  const appKey = microAppStore.getActiveAppKey
  return `micro-app-container-${appKey}`
})

// 加载状态
const isLoading = computed(() => {
  const appKey = microAppStore.getActiveAppKey
  return microAppStore.getAppLoadStatus(appKey) === MicroAppLoadStatusEnum.LOADING
})
</script>
```

---

## 五、生命周期管理

### 5.1 生命周期钩子 (`src/plugins/micro-frontend/lifecycle.ts`)

```typescript
export function createLifecycleHooks(vueApp: VueApp): LifecycleCallbacks<any> {
  return {
    // ===== 加载前 =====
    beforeLoad: [
      (app: RegistrableApp<any>) => {
        console.log(`[qiankun] beforeLoad: ${app.name}`)

        // 设置加载状态
        microAppStore.setAppLoadStatus(
          app.name,
          MicroAppLoadStatusEnum.LOADING
        )

        return Promise.resolve()
      }
    ],

    // ===== 挂载前 =====
    beforeMount: [
      (app: RegistrableApp<any>) => {
        console.log(`[qiankun] beforeMount: ${app.name}`)
        return Promise.resolve()
      }
    ],

    // ===== 挂载后 =====
    afterMount: [
      (app: RegistrableApp<any>) => {
        console.log(`[qiankun] afterMount: ${app.name}`)

        // 更新加载状态
        microAppStore.setAppLoadStatus(
          app.name,
          MicroAppLoadStatusEnum.LOADED
        )

        // 设置当前激活应用
        microAppStore.setActiveApp(app.name)

        // 触发挂载完成事件
        emitLifecycleEvent(
          MicroAppLifecycleEnum.AFTER_MOUNT,
          app.name,
          vueApp
        )

        // 停止加载进度条
        window.$loadingBar?.finish()

        return Promise.resolve()
      }
    ],

    // ===== 卸载前 =====
    beforeUnmount: [
      (app: RegistrableApp<any>) => {
        console.log(`[qiankun] beforeUnmount: ${app.name}`)
        return Promise.resolve()
      }
    ],

    // ===== 卸载后 =====
    afterUnmount: [
      (app: RegistrableApp<any>) => {
        console.log(`[qiankun] afterUnmount: ${app.name}`)

        // 更新加载状态
        microAppStore.setAppLoadStatus(
          app.name,
          MicroAppLoadStatusEnum.UNLOADED
        )

        // 清除激活状态
        if (microAppStore.getActiveAppKey === app.name) {
          microAppStore.setActiveApp('')
        }

        // 触发卸载完成事件
        emitLifecycleEvent(
          MicroAppLifecycleEnum.AFTER_UNLOAD,
          app.name,
          vueApp
        )

        return Promise.resolve()
      }
    ],
  }
}
```

### 5.2 加载状态枚举 (`src/enums/micro-app-enums.ts`)

```typescript
/**
 * 子应用加载状态
 */
export enum MicroAppLoadStatusEnum {
  NOT_LOADED = 'NOT_LOADED',   // 未加载
  LOADING = 'LOADING',         // 加载中
  LOADED = 'LOADED',           // 已加载
  LOAD_ERROR = 'LOAD_ERROR',   // 加载失败
  UNLOADED = 'UNLOADED',       // 已卸载
}

/**
 * 子应用生命周期事件
 */
export enum MicroAppLifecycleEnum {
  BEFORE_LOAD = 'beforeLoad',
  BEFORE_MOUNT = 'beforeMount',
  AFTER_MOUNT = 'afterMount',
  BEFORE_UNLOAD = 'beforeUnmount',
  AFTER_UNLOAD = 'afterUnmount',
}
```

### 5.3 生命周期流程图

```
┌─────────────────────────────────────────────────────────────┐
│                     子应用生命周期                           │
└─────────────────────────────────────────────────────────────┘

用户访问子应用路由 (/siview-base/siview-admin/xxx)
        │
        ▼
┌─────────────────┐
│   beforeLoad    │  • 设置状态为 LOADING
│                 │  • 显示加载进度条
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   加载资源       │  • fetch entry HTML
│                 │  • 解析并加载 JS/CSS
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   beforeMount   │  • 子应用即将挂载
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   挂载到容器     │  • 执行子应用 mount 生命周期
│                 │  • 将子应用渲染到 #micro-app-container-xxx
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   afterMount    │  • 设置状态为 LOADED
│                 │  • 设置当前激活应用
│                 │  • 隐藏加载进度条
│                 │  • 触发 AFTER_MOUNT 事件
└────────┬────────┘
         │
         ▼
    子应用运行中
         │
         │ 用户离开子应用路由
         ▼
┌─────────────────┐
│  beforeUnmount  │  • 子应用即将卸载
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   卸载子应用     │  • 执行子应用 unmount 生命周期
│                 │  • 清理子应用 DOM
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  afterUnmount   │  • 设置状态为 UNLOADED
│                 │  • 清除激活状态
│                 │  • 触发 AFTER_UNLOAD 事件
└─────────────────┘
```

---

## 六、状态管理

### 6.1 Pinia Store (`src/store/modules/microApp.ts`)

```typescript
import { defineStore } from 'pinia'
import type { App } from '@/api/system/model/appModel'
import { MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'

interface IMicroAppState {
  childApps: App[]                              // 子应用列表
  activeAppKey: string                          // 当前激活子应用
  appLoadStatus: Record<string, MicroAppLoadStatusEnum>  // 加载状态映射
  appEntryMap: Record<string, string>           // entry URL 映射
  initializing: boolean                         // 是否正在初始化
}

export const useMicroAppStore = defineStore('micro-app', {
  state: (): IMicroAppState => ({
    childApps: [],
    activeAppKey: '',
    appLoadStatus: {},
    appEntryMap: {},
    initializing: false,
  }),

  getters: {
    getChildApps: state => state.childApps,
    getActiveAppKey: state => state.activeAppKey,
    getAppLoadStatus: state => (appKey: string) => {
      return state.appLoadStatus[appKey] || MicroAppLoadStatusEnum.NOT_LOADED
    },
  },

  actions: {
    // 设置子应用列表
    setChildApps(apps: App[]) {
      this.childApps = apps
      // 初始化加载状态
      apps.forEach(app => {
        if (!this.appLoadStatus[app.appKey]) {
          this.appLoadStatus[app.appKey] = MicroAppLoadStatusEnum.NOT_LOADED
        }
      })
    },

    // 设置当前激活子应用
    setActiveApp(appKey: string) {
      this.activeAppKey = appKey
    },

    // 设置加载状态
    setAppLoadStatus(appKey: string, status: MicroAppLoadStatusEnum) {
      this.appLoadStatus[appKey] = status
    },

    // 添加单个子应用
    addChildApp(app: App) {
      const exists = this.childApps.find(a => a.appKey === app.appKey)
      if (!exists) {
        this.childApps.push(app)
        this.appLoadStatus[app.appKey] = MicroAppLoadStatusEnum.NOT_LOADED
      }
    },

    // 移除子应用
    removeChildApp(appKey: string) {
      const index = this.childApps.findIndex(a => a.appKey === appKey)
      if (index > -1) {
        this.childApps.splice(index, 1)
        delete this.appLoadStatus[appKey]
      }
    },

    // 清空所有状态
    clear() {
      this.childApps = []
      this.activeAppKey = ''
      this.appLoadStatus = {}
      this.appEntryMap = {}
    },
  },
})
```

---

## 七、完整流程图

### 7.1 启动到加载子应用完整流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant R as Router
    participant G as Guard
    participant M as MicroFrontend
    participant S as Store
    participant Q as Qiankun
    participant L as Layout
    participant SA as 子应用

    U->>R: 访问应用
    R->>G: 触发路由守卫

    Note over G: 首次访问
    G->>G: 检查登录状态
    G->>S: 加载用户信息
    G->>S: 加载菜单和动态路由

    G->>M: 初始化微前端
    M->>S: 获取用户应用列表
    M->>M: 过滤有效子应用
    M->>Q: registerMicroApps()
    M->>Q: startQiankun()

    Q-->>M: 初始化完成
    M-->>G: 初始化完成
    G-->>R: 放行

    Note over U: 用户导航到子应用
    U->>R: 访问 /siview-base/siview-admin/xxx
    R->>G: 触发路由守卫

    G->>G: 解析路径获取 appKey
    G->>S: 检查是否为子应用

    alt 是子应用
        G->>S: 设置 activeAppKey
        G->>L: 渲染布局

        L->>L: 判断显示子应用容器
        L->>L: 创建容器 #micro-app-container-xxx

        Q->>Q: 检测 activeRule 匹配
        Q->>SA: beforeLoad
        Q->>SA: 加载子应用资源
        Q->>SA: beforeMount
        Q->>SA: mount
        Q->>SA: afterMount

        SA-->>L: 渲染到容器
        L-->>U: 显示子应用
    else 不是子应用
        G->>R: 放行到基座路由
    end
```

### 7.2 状态流转图

```
┌─────────────────────────────────────────────────────────────────┐
│                        状态流转                                  │
└─────────────────────────────────────────────────────────────────┘

用户 Store                    微前端 Store
    │                             │
    │ getUserApps()               │
    │                             │
    ▼                             ▼
┌─────────┐                  ┌─────────────┐
│ userApps │                 │ childApps   │
│  [ ]     │                 │ activeAppKey│
└────┬────┘                  │ appLoadStatus│
     │                       └──────┬──────┘
     │ 过滤有效子应用                │
     │                              │
     └──────────────────────────────┤
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
              ┌──────────┐   ┌──────────┐   ┌──────────┐
              │ NOT_LOADED│   │ LOADING  │   │ LOADED   │
              └──────────┘   └──────────┘   └──────────┘
                    │               │               │
                    │ beforeLoad    │ afterMount   │
                    └───────────────┴───────────────┘
                                    │
                                    │ beforeUnmount
                                    │
                                    ▼
                              ┌──────────┐
                              │ UNLOADED │
                              └──────────┘
```

---

## 八、数据类型定义

### 8.1 应用类型 (`typings/type/system/app.ts`)

```typescript
/**
 * 应用信息
 */
export interface AppVO {
  id?: string | number
  appKey: string              // 应用唯一标识
  appName: string             // 应用名称
  description?: string        // 描述
  icon?: string               // 图标
  branches?: AppBranchVO[]    // 分支列表
  serviceCodes?: string[]     // 依赖的微服务标识
  status?: number             // 状态 (0禁用 1启用)
  sort?: number               // 排序
  createTime?: string
  updateTime?: string
}

/**
 * 应用分支信息
 */
export interface AppBranchVO {
  branchId: string            // 分支标识
  branchName?: string         // 分支名称
  isMain?: number             // 是否主分支 (0否 1是)
  url?: string                // 入口地址
  visibility?: number         // 可见性 (0公开 1私有)
  developers?: string[]      // 开发人员列表
  status?: number
  createTime?: string
  updateTime?: string
}
```

### 8.2 微前端配置类型 (`src/plugins/micro-frontend/type.ts`)

```typescript
import type { RegistrableApp } from 'qiankun'

/**
 * 微前端应用配置
 */
export interface MicroAppConfig {
  name: string                    // 应用名称
  entry: string                   // 入口地址
  container: string               // 容器选择器
  activeRule: string | Function   // 激活规则
  props?: Record<string, any>     // 传递给子应用的 props
}

/**
 * 生命周期回调
 */
export interface LifecycleCallbacks<T = any> {
  beforeLoad?: Array<(app: RegistrableApp<T>) => Promise<void>>
  beforeMount?: Array<(app: RegistrableApp<T>) => Promise<void>>
  afterMount?: Array<(app: RegistrableApp<T>) => Promise<void>>
  beforeUnmount?: Array<(app: RegistrableApp<T>) => Promise<void>>
  afterUnmount?: Array<(app: RegistrableApp<T>) => Promise<void>>
}
```

---

## 九、API 接口

### 9.1 获取用户应用列表 (`src/api/system/login.ts`)

```typescript
import { http } from '@/utils/http'
import type { App } from './model/appModel'

/**
 * 获取当前用户拥有的应用列表
 */
export function getUserApps() {
  return http.request<App[]>({
    url: '/user/apps',
    method: 'GET',
  })
}
```

### 9.2 接口返回示例

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "appKey": "siview-admin",
      "appName": "系统管理",
      "icon": "settings",
      "branches": [
        {
          "branchId": "main",
          "branchName": "主分支",
          "isMain": 1,
          "url": "http://localhost:3001",
          "visibility": 0
        }
      ],
      "status": 1
    },
    {
      "appKey": "siview-monitor",
      "appName": "监控中心",
      "icon": "monitor",
      "branches": [
        {
          "branchId": "main",
          "branchName": "主分支",
          "isMain": 1,
          "url": "http://localhost:3002",
          "visibility": 0
        }
      ],
      "status": 1
    }
  ]
}
```

---

## 十、最佳实践与注意事项

### 10.1 子应用开发注意事项

1. **生命周期导出**
   ```javascript
   // 子应用 main.ts
   export async function bootstrap() {
     console.log('子应用 bootstrap')
   }

   export async function mount(props) {
     console.log('子应用 mount', props)
     render(props)
   }

   export async function unmount(props) {
     console.log('子应用 unmount', props)
     app.unmount()
   }
   ```

2. **资源路径处理**
   ```javascript
   // vite.config.ts
   export default defineConfig({
     base: window.__POWERED_BY_QIANKUN__ ? '/siview-admin/' : '/',
     // ...
   })
   ```

3. **路由配置**
   ```javascript
   // 子应用路由
   const router = createRouter({
     history: createWebHistory(
       window.__POWERED_BY_QIANKUN__ ? '/siview-base/siview-admin' : '/'
     ),
     routes
   })
   ```

### 10.2 开发环境配置

```javascript
// 主应用 vite.config.ts
export default defineConfig({
  server: {
    port: 3000,
    headers: {
      'Access-Control-Allow-Origin': '*',  // 允许跨域
    },
  },
})

// 子应用 vite.config.ts
export default defineConfig({
  server: {
    port: 3001,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
})
```

### 10.3 常见问题

1. **子应用样式污染**
   - 使用 qiankun 的 `experimentalStyleIsolation` 配置
   - 子应用使用 CSS Modules 或 Scoped CSS

2. **子应用全局变量冲突**
   - 避免在全局 window 上挂载变量
   - 使用沙箱隔离机制

3. **子应用路由问题**
   - 确保 activeRule 与子应用路由前缀匹配
   - 注意路由 base 配置

---

## 十一、关键文件清单

| 文件路径 | 功能描述 |
|---------|---------|
| `src/main.ts` | 主应用入口 |
| `src/plugins/micro-frontend/index.ts` | 微前端初始化入口 |
| `src/plugins/micro-frontend/registerApps.ts` | 子应用注册核心逻辑 |
| `src/plugins/micro-frontend/config.ts` | 子应用配置构建 |
| `src/plugins/micro-frontend/lifecycle.ts` | 生命周期钩子管理 |
| `src/store/modules/microApp.ts` | 微前端状态管理 |
| `src/store/modules/user.ts` | 用户应用列表管理 |
| `src/router/index.ts` | 路由配置 |
| `src/router/router-guards.ts` | 路由守卫（初始化微前端） |
| `src/router/guards/microAppGuard.ts` | 子应用路由守卫 |
| `src/hooks/micro-app/useMicroAppRoute.ts` | 路由解析 Hook |
| `src/hooks/micro-app/useMicroApp.ts` | 子应用操作 Hook |
| `src/layout/BaseLayout.vue` | 布局组件（含子应用容器） |
| `src/enums/micro-app-enums.ts` | 微前端相关枚举 |
| `src/api/system/login.ts` | 用户应用获取 API |
| `typings/type/system/app.ts` | 应用数据类型定义 |

---

## 十二、总结

本项目采用 qiankun 微前端框架，通过以下核心流程实现子应用的加载和管理：

1. **初始化阶段**：路由守卫触发微前端初始化，从后端获取用户应用列表并注册到 qiankun
2. **路由匹配阶段**：路由守卫解析路径，识别子应用路由并设置激活状态
3. **容器准备阶段**：布局组件根据激活状态创建子应用容器
4. **生命周期阶段**：qiankun 自动触发 beforeLoad → beforeMount → afterMount → beforeUnmount → afterUnmount

整个流程通过 Pinia Store 统一管理状态，实现了子应用的动态加载、状态追踪和生命周期管理。