# 应用卡片与微前端架构实现文档

## 一、概述

本文档描述了应用卡片页面和微前端架构的实现流程，包括从登录验证后的路由跳转、应用卡片数据获取、子应用加载等核心功能。

### 核心流程图

```
登录验证
    ↓
路由守卫拦截
    ↓
跳转到应用卡片页面 (/siview-base/app-card)
    ↓
调用 getUserApps API 获取用户应用列表
    ↓
筛选主分支应用 (isMain=1)
    ↓
展示应用卡片网格
    ↓
用户点击应用卡片
    ↓
设置加载状态 → 保存子应用信息 → 跳转子应用路由
    ↓
qiankun 根据 activeRule 自动加载子应用
```

---

## 二、核心文件结构

### 2.1 文件清单

```
src/
├── enums/
│   ├── index.ts                    # 枚举导出入口
│   ├── router-enums.ts             # 路由路径枚举
│   ├── micro-app-enums.ts          # 微前端状态枚举
│   └── app-key.enum.ts             # 应用标识枚举
│
├── router/
│   ├── index.ts                    # 路由配置入口
│   ├── router-guards.ts            # 路由守卫
│   ├── constant.ts                 # 常量路由定义
│   └── route.ts                    # 动态路由生成
│
├── store/
│   └── modules/
│       ├── user.ts                 # 用户状态管理
│       └── microApp.ts             # 微前端状态管理
│
├── hooks/
│   └── micro-app/
│       ├── index.ts                # 微前端 Hook 入口
│       └── useMicroApp.ts          # 子应用加载状态管理
│
├── plugins/
│   └── micro-frontend/
│       ├── index.ts                # 微前端初始化入口
│       ├── registerApps.ts         # 子应用注册
│       ├── lifecycle.ts            # 生命周期钩子
│       └── config.ts               # 子应用配置构建
│       └── utils.ts                # 工具函数
│
├── views/
│   └── app-card/
│       └── index.vue               # 应用卡片页面组件
│
└── api/
    └── system/
        └── app.ts                  # 应用相关 API
```

---

## 三、路由管理

### 3.1 路径枚举定义 (`src/enums/router-enums.ts`)

统一管理所有路由路径，避免硬编码：

```typescript
// 基座应用路径前缀
export const BASE_APP_ROUTE_PREFIX = '/siview-base'

// 基座应用路由枚举
export enum BaseAppRouteEnum {
  APP_CARD = '/app-card',           // 应用卡片页面（登录后首页）
  DASHBOARD = '/dashboard',         // 仪表盘页面
  // ... 其他路由
}

// 登录后默认跳转路径
export const DEFAULT_ROUTE_AFTER_LOGIN = `${BASE_APP_ROUTE_PREFIX}${BaseAppRouteEnum.APP_CARD}`

// 子应用路由路径构建函数
export function buildChildAppPath(appKey: string, childPath: string = '/'): string {
  return `${BASE_APP_ROUTE_PREFIX}/${appKey}${childPath}`
}

// 从路径提取子应用标识
export function extractChildAppKey(fullPath: string): string | null {
  const match = fullPath.match(/^\/siview-base\/([^\/]+)/)
  return match ? match[1] : null
}
```

**使用示例：**

```typescript
// 获取子应用路由路径
const childPath = buildChildAppPath('siview-app1', '/dashboard')
// 结果: '/siview-base/siview-app1/dashboard'

// 从当前路由提取子应用标识
const appKey = extractChildAppKey('/siview-base/siview-app1/users')
// 结果: 'siview-app1'
```

### 3.2 路由配置 (`src/router/index.ts`)

基座应用根路由包含布局组件和静态子路由：

```typescript
const routes: RouteRecordRaw[] = [
  // 登录页面 - 不需要布局
  { path: '/login', name: 'login', component: () => import('@/views/login.vue') },

  // 基座应用根路由
  {
    path: BASE_PATH,                 // '/siview-base'
    name: 'base-root',
    component: () => import('@/layout/BaseLayout.vue'),
    redirect: DEFAULT_ROUTE_AFTER_LOGIN,  // 默认跳转到应用卡片
    meta: { title: 'SiView', appKey: AppKeyEnum.SIVIEW_BASE },
    children: [
      // 应用卡片页面 - 静态路由
      {
        path: 'app-card',
        name: 'AppCard',
        component: () => import('@/views/app-card/index.vue'),
        meta: { title: '我的应用', appKey: AppKeyEnum.SIVIEW_BASE },
      },
      // Dashboard 页面
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: '仪表盘', appKey: AppKeyEnum.SIVIEW_BASE },
      },
      // 动态路由通过 router.addRoute 添加
    ],
  },
  // 根路径重定向
  { path: '/', redirect: DEFAULT_ROUTE_AFTER_LOGIN },
]
```

### 3.3 路由守卫 (`src/router/router-guards.ts`)

核心逻辑：登录后首次访问时加载菜单和初始化微前端：

```typescript
router.beforeEach(async (to, from) => {
  // 1. 无 token，跳转登录
  if (!checkToken()) {
    return { path: LoginRoute.path, replace: true }
  }

  // 2. 已登录访问登录页，跳转基座首页
  if (to.path === LoginRoute.path) {
    return { path: BASE_PATH, replace: true }
  }

  // 3. 需要加载菜单
  if (routeStore.getToUpdateMenus) {
    const firstRoutePath = await loadMenuAndRoutes(router)

    // 初始化微前端
    await initMicroFrontend(router)

    // 根路径重定向到应用卡片
    if (to.path === '/') {
      return { path: DEFAULT_ROUTE_AFTER_LOGIN, replace: true }
    }
  }

  // 4. 访问根路径，重定向到应用卡片
  if (to.path === '/') {
    return { path: DEFAULT_ROUTE_AFTER_LOGIN, replace: true }
  }
})
```

---

## 四、微前端架构

### 4.1 架构概述

使用 qiankun 微前端框架管理子应用加载：

```
基座应用 (siview-center)
    ↓
qiankun 注册子应用 (registerMicroApps)
    ↓
根据 activeRule 自动激活子应用
    ↓
子应用挂载到指定容器 (#sub-app-container)
    ↓
生命周期钩子管理加载状态
```

### 4.2 初始化流程 (`src/plugins/micro-frontend/index.ts`)

```typescript
export async function setupMicroFrontend(vueApp: VueApp): Promise<void> {
  // 1. 检查是否已初始化
  if (initialized) return

  // 2. 获取用户应用列表
  const userApps = userStore.getUserApps

  // 3. 过滤有效子应用
  const validChildApps = userApps.filter(app => {
    const mainBranch = app.branches?.find(b => b.isMain === 1)
    return mainBranch?.url
  })

  // 4. 注册子应用到 qiankun
  registerChildApps(validChildApps, vueApp)

  // 5. 启动 qiankun
  startQiankun({
    prefetch: true,                   // 预加载子应用资源
    experimentalStyleIsolation: true, // 样式隔离
  })
}
```

### 4.3 子应用注册 (`src/plugins/micro-frontend/registerApps.ts`)

```typescript
export function registerChildApps(apps: AppType[], vueApp: VueApp): void {
  // 1. 构建子应用配置
  const configs = buildMicroAppConfigs(apps)

  // 2. 保存到 microAppStore
  microAppStore.setChildApps(apps)

  // 3. 创建生命周期钩子
  lifecycleHooks = createLifecycleHooks(vueApp)

  // 4. 注册到 qiankun
  registerMicroApps(
    configs.map(config => ({
      name: config.name,           // 子应用名称（appKey）
      entry: config.entry,         // 子应用入口地址（branches.main.url）
      container: config.container, // 挂载容器 '#sub-app-container'
      activeRule: config.activeRule, // 激活规则
      props: config.props,         // 传递给子应用的 props
    })),
    lifecycleHooks
  )
}
```

### 4.4 子应用配置构建 (`src/plugins/micro-frontend/config.ts`)

activeRule 规则决定了子应用的激活时机：

```typescript
export function buildMicroAppConfig(app: AppType) {
  const mainBranch = app.branches?.find(b => b.isMain === 1)
  
  return {
    name: app.appKey,
    entry: mainBranch.url,
    container: '#sub-app-container',
    activeRule: (location: Location) => {
      // 路由匹配: /siview-base/:appKey/*
      return location.pathname.startsWith(`${BASE_APP_ROUTE_PREFIX}/${app.appKey}`)
    },
    props: {
      appKey: app.appKey,
      appName: app.appName,
      // ... 其他传递数据
    },
  }
}
```

### 4.5 微前端状态枚举 (`src/enums/micro-app-enums.ts`)

```typescript
// 子应用加载状态
export enum MicroAppLoadStatusEnum {
  NOT_LOADED = 'NOT_LOADED',   // 未加载
  LOADING = 'LOADING',         // 加载中
  LOADED = 'LOADED',           // 已加载
  LOAD_ERROR = 'LOAD_ERROR',   // 加载失败
}

// 分支类型枚举
export enum AppBranchTypeEnum {
  MAIN = 1,    // 主分支（用于应用卡片）
  NORMAL = 0,  // 普通分支
}
```

---

## 五、应用卡片页面

### 5.1 组件结构 (`src/views/app-card/index.vue`)

页面布局：
- 页面标题区域
- 应用卡片网格（4列布局）
- 单个卡片包含：图标、名称、描述、技术栈标签、加载状态

### 5.2 数据获取

```typescript
const appList = computed(() => {
  const apps = userStore.getUserApps || []
  // 筛选有主分支且有入口地址的应用
  return apps.filter(app => {
    const mainBranch = app.branches?.find(b => b.isMain === AppBranchTypeEnum.MAIN)
    return mainBranch?.url
  })
})
```

### 5.3 点击处理流程

```typescript
async function handleAppClick(app: App): Promise<void> {
  // 1. 获取主分支入口地址
  const mainBranch = app.branches?.find(b => b.isMain === AppBranchTypeEnum.MAIN)
  
  // 2. 设置加载状态
  setAppLoadStatus(app.appKey, MicroAppLoadStatusEnum.LOADING)

  // 3. 保存子应用信息到 Store
  microAppStore.addChildApp(app)

  // 4. 构建子应用路由路径
  const childAppPath = buildChildAppPath(app.appKey, '/')

  // 5. 跳转到子应用路由
  router.push(childAppPath)
}
```

---

## 六、状态管理

### 6.1 用户 Store (`src/store/modules/user.ts`)

管理用户应用列表：

```typescript
// 获取用户应用列表
async requestUserApps() {
  const result = await getUserApps()
  this.userApps = result
}

// Getter: 获取应用列表
get getUserApps(): App[] {
  return this.userApps
}
```

### 6.2 微前端 Store (`src/store/modules/microApp.ts`)

管理子应用加载状态：

```typescript
// 子应用列表
childApps: App[]

// 加载状态映射
appLoadStatusMap: Record<string, MicroAppLoadStatusEnum>

// 设置加载状态
setAppLoadStatus(appKey: string, status: MicroAppLoadStatusEnum) {
  this.appLoadStatusMap[appKey] = status
}

// Getter: 返回获取状态的函数
getAppLoadStatus(): (appKey: string) => MicroAppLoadStatusEnum {
  return (appKey: string) => this.appLoadStatusMap[appKey] || MicroAppLoadStatusEnum.NOT_LOADED
}
```

---

## 七、API 接口

### 7.1 应用相关 API (`src/api/system/app.ts`)

```typescript
// 获取用户应用列表
export function getUserApps(): Promise<App[]> {
  return defHttp.get({ url: Api.GetUserApps })
}

// API 路径定义
enum Api {
  GetUserApps = '/system/app/user-apps',
}
```

### 7.2 应用数据结构 (`src/types/system/app.ts`)

```typescript
export interface App {
  appKey: string       // 应用唯一标识
  appName: string      // 应用名称
  description?: string // 应用描述
  framework?: string   // 技术框架
  language?: string    // 开发语言
  branches: AppBranch[] // 分支列表
}

export interface AppBranch {
  branchId: number
  branchName: string
  isMain: number       // 是否主分支 (1=主分支, 0=普通分支)
  url: string          // 子应用入口地址
}
```

---

## 八、扩展与修改指南

### 8.1 添加新的静态路由

1. 在 `src/enums/router-enums.ts` 中添加路由枚举：
```typescript
export enum BaseAppRouteEnum {
  // 添加新路由
  NEW_PAGE = '/new-page',
}
```

2. 在 `src/router/index.ts` 中添加路由配置：
```typescript
children: [
  {
    path: 'new-page',
    name: 'NewPage',
    component: () => import('@/views/new-page/index.vue'),
    meta: { title: '新页面', appKey: AppKeyEnum.SIVIEW_BASE },
  },
]
```

### 8.2 添加新的子应用

1. 确保子应用已配置 qiankun 生命周期钩子
2. 在后台管理中添加应用记录，设置主分支入口地址
3. 用户登录后自动出现在应用卡片页面

### 8.3 修改默认跳转路径

修改 `src/enums/router-enums.ts`：
```typescript
// 修改登录后默认跳转路径
export const DEFAULT_ROUTE_AFTER_LOGIN = `${BASE_APP_PREFIX}${BaseAppRouteEnum.DASHBOARD}`
```

### 8.4 添加新的加载状态

1. 在 `src/enums/micro-app-enums.ts` 中添加状态：
```typescript
export enum MicroAppLoadStatusEnum {
  // 添加新状态
  UNMOUNTING = 'UNMOUNTING',
}
```

2. 在 Store 和 Hook 中处理新状态

### 8.5 自定义子应用激活规则

修改 `src/plugins/micro-frontend/config.ts`：
```typescript
activeRule: (location: Location) => {
  // 自定义激活规则
  // 例如：根据 query 参数激活
  return location.pathname.startsWith(`/custom-prefix/${app.appKey}`)
}
```

---

## 九、注意事项

### 9.1 路由路径规范

- 动态路由的 path 不能以 `/` 开头，否则会变成绝对路径
- 子应用路由格式必须为 `/siview-base/:appKey/*`
- 使用 `buildBaseAppPath()` 函数构建路由路径

### 9.2 Pinia Getter 规范

- Pinia getter 不能直接接收参数
- 需要返回一个函数来实现参数化 getter：
```typescript
getAppLoadStatus(): (appKey: string) => MicroAppLoadStatusEnum {
  return (appKey) => this.appLoadStatusMap[appKey]
}
```

### 9.3 子应用开发规范

- 子应用需要导出 qiankun 生命周期钩子
- 子应用需要配置 CORS 允许跨域访问
- 子应用入口 HTML 需要正确配置 base 标签

### 9.4 样式隔离

- 当前使用 `experimentalStyleIsolation` 进行样式隔离
- 如果样式冲突严重，可启用 `strictStyleIsolation`（shadow DOM）

---

## 十、调试技巧

### 10.1 查看注册的子应用

```typescript
import { getRegisteredApps } from '@/plugins/micro-frontend'
console.log('已注册子应用:', getRegisteredApps())
```

### 10.2 查看当前加载状态

```typescript
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
const microAppStore = useMicroAppStoreWithOut()
console.log('加载状态:', microAppStore.appLoadStatusMap)
```

### 10.3 查看当前路由匹配

```typescript
import router from '@/router'
console.log('当前路由:', router.currentRoute.value)
console.log('所有路由:', router.getRoutes())
```

---

## 十一、相关文档

- [qiankun 官方文档](https://qiankun.umijs.org/)
- [Vue Router 官方文档](https://router.vuejs.org/)
- [Pinia 官方文档](https://pinia.vuejs.org/)

---

*文档版本: 1.0*
*创建日期: 2026-05-15*
*最后更新: 2026-05-15*