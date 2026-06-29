# Qiankun 微前端架构设计文档

**日期**: 2026-05-18
**项目**: SiView 微前端改造
**版本**: v1.0

---

## 一、项目概述

### 1.1 项目背景

将 SiView 项目改造为基于 qiankun 的微前端架构：
- **基座应用**: main/siview-center (appKey: siview-base)
- **子应用**: subs/siview-iot (appKey: 动态获取)

### 1.2 核心目标

1. 基座应用加载子应用，下发相关方法和信息
2. 应用卡片页面作为完整独立页面，添加悬浮按钮进入后台管理
3. 子应用全屏显示，隐藏基座导航栏和菜单
4. 子应用路由动态加载，菜单从后端API获取
5. 完善的认证机制：baseToken → appToken + 过期检查 + 自动刷新

### 1.3 路由设计规则

| 应用类型 | 路由格式 | 示例 |
|---------|---------|------|
| 基座应用 | `/siview-base/{路由}` | `/siview-base/system/menu` |
| 子应用 | `/siview-base/{子应用appKey}/{子应用路由}` | `/siview-base/siview-iot/device/list` |

---

## 二、基座应用改造设计

### 2.1 应用卡片全屏页面

**文件位置**: `views/app-card-fullscreen/index.vue`

**功能要点**:
- 独立页面，不依赖 BaseLayout
- 展示用户拥有的应用卡片
- 点击卡片加载对应子应用
- 悬浮按钮（FAB）跳转后台管理页面

**悬浮按钮设计**:
- 位置：右下角固定
- 样式：渐变背景 + 浮动动画
- 交互：hover 时放大旋转 + 显示提示

**路由配置**:
```typescript
{
  path: '/app-card-fullscreen',
  name: 'AppCardFullscreen',
  component: () => import('@/views/app-card-fullscreen/index.vue'),
  meta: {
    title: '应用中心',
    requiresAuth: true,
    fullscreen: true,
  },
}
```

### 2.2 子应用全屏布局

**文件位置**: `layout/MicroAppFullscreenLayout.vue`

**功能要点**:
- 隐藏基座导航栏和左侧菜单
- 只渲染子应用容器
- 提供返回应用中心按钮

**路由配置**:
```typescript
{
  path: `${BASE_PATH}/:appKey/:pathMatch(.*)*`,
  name: 'MicroAppFullscreen',
  component: () => import('@/layout/MicroAppFullscreenLayout.vue'),
  meta: {
    title: '子应用',
    fullscreen: true,
  },
}
```

### 2.3 MicroAppMethodsProvider 设计

**文件位置**: `plugins/micro-frontend/methods-provider.ts`

**下发方法和数据**:

| 方法/数据 | 类型 | 说明 |
|-----------|------|------|
| `getUserInfo()` | 方法 | 返回当前用户信息对象 |
| `getSubAppInfo(appKey)` | 方法 | 返回指定子应用的完整信息 |
| `logout()` | 方法 | 登出并跳转登录页 |
| `getToken()` | 方法 | 返回 baseToken |
| `refreshToken()` | 方法 | 刷新 baseToken，返回新 token |
| `navigateTo(path, options)` | 方法 | 路由跳转，支持 replace 和 query |
| `updateUserInfo(data)` | 方法 | 更新用户信息并同步到基座 |
| `userInfo` | 数据 | 当前用户信息对象 |
| `baseToken` | 数据 | 基座认证 token |

**核心实现**:
```typescript
export function createMicroAppMethods(vueApp: VueApp): MicroAppMethods {
  const userStore = useUserStore()
  const microAppStore = useMicroAppStoreWithOut()
  const router = vueApp.config.globalProperties.$router
  
  return {
    getUserInfo: () => userStore.getUserInfo,
    userInfo: userStore.getUserInfo,
    
    getSubAppInfo: (appKey) => 
      microAppStore.getChildApps.find(app => app.appKey === appKey) || null,
    
    getToken: () => userStore.getToken(AppKeyEnum.SIVIEW_BASE),
    baseToken: userStore.getToken(AppKeyEnum.SIVIEW_BASE),
    
    refreshToken: async () => {
      return await userStore.refreshToken()
    },
    
    logout: () => {
      userStore.logout()
      router.push('/login')
    },
    
    updateUserInfo: (data) => {
      userStore.updateUserInfo(data)
    },
    
    navigateTo: (path, options) => {
      const { replace, query } = options || {}
      replace ? router.replace({ path, query }) : router.push({ path, query })
    },
  }
}
```

### 2.4 qiankun 注册改造

**文件位置**: `plugins/micro-frontend/registerApps.ts`

**改造要点**:
- 在 `registerChildApps` 中通过 props 下发方法
- 在 `beforeMount` 生命周期更新最新的 baseToken

```typescript
export function registerChildApps(apps: AppType[], vueApp: VueApp): void {
  const methods = createMicroAppMethods(vueApp)
  
  registerMicroApps(
    configs.map(config => ({
      name: config.name,
      entry: config.entry,
      container: config.container,
      activeRule: config.activeRule,
      props: {
        ...config.props,
        ...methods,
        baseToken: methods.getToken(),
      },
    })),
    lifecycleHooks
  )
}
```

---

## 三、子应用架构设计

### 3.1 项目结构

```
subs/siview-iot/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   ├── auth.ts              # 认证 API（baseToken → appToken）
│   │   ├── device.ts            # 设备相关 API
│   │   ├── alarm.ts             # 告警相关 API
│   │   ├── monitor.ts           # 数据监控 API
│   │   └── menu.ts              # 菜单动态加载 API
│   ├── assets/
│   ├── components/
│   │   ├── SidebarMenu.vue      # 左侧菜单组件
│   │   ├── HeaderBar.vue        # 顶部导航栏
│   │   └── LineChart.vue        # 图表组件
│   ├── enums/
│   │   ├── app-enums.ts         # 子应用枚举
│   │   ├── route-enums.ts       # 路由路径枚举
│   │   ├── token-enums.ts       # Token 相关枚举
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useAppAuth.ts        # 认证管理 hook
│   │   ├── useBaseAppMethods.ts # 基座方法 hook
│   │   ├── useDynamicMenu.ts    # 动态菜单 hook
│   │   └── index.ts
│   ├── layout/
│   │   ├── MainLayout.vue       # 主布局（左侧菜单 + 顶部导航）
│   │   └── BlankLayout.vue      # 空白布局
│   ├── plugins/
│   │   ├── qiankun/
│   │   │   ├── index.ts         # qiankun 生命周期入口
│   │   │   ├── lifecycle.ts     # mount/unmount 钩子
│   │   │   └── standalone.ts    # 独立运行配置
│   │   └── index.ts
│   ├── router/
│   │   ├── index.ts             # 路由配置
│   │   ├── dynamic.ts           # 动态路由加载
│   │   ├── guards.ts            # 路由守卫
│   │   └── constant.ts          # 常量路由
│   ├── store/
│   │   ├── modules/
│   │   │   ├── appAuth.ts       # appToken 状态管理
│   │   │   ├── menu.ts          # 菜单状态管理
│   │   │   └── user.ts          # 用户信息
│   │   └── index.ts
│   ├── types/
│   │   ├── api.d.ts             # API 响应类型
│   │   ├── menu.d.ts            # 菜单类型
│   │   ├── device.d.ts          # 设备类型
│   │   ├── alarm.d.ts           # 告警类型
│   │   └── global.d.ts          # 全局类型
│   ├── utils/
│   │   ├── token-manager.ts     # Token 管理器
│   │   ├── request.ts           # HTTP 请求封装
│   │   └── app-info.ts          # 子应用信息处理
│   ├── views/
│   │   ├── device/
│   │   │   ├── list.vue         # 设备列表
│   │   │   ├── detail.vue       # 设备详情
│   │   │   └── components/
│   │   ├── alarm/
│   │   │   ├── list.vue         # 告警列表
│   │   │   └── detail.vue       # 告警详情
│   │   ├── monitor/
│   │   │   ├── index.vue        # 数据监控主页
│   │   │   └── components/
│   │   └── error/
│   │       ├── 404.vue          # 404 页面
│   │       └── 403.vue          # 403 页面
│   ├── App.vue
│   ├── main.ts                  # 应用入口
│   ├── qiankun-entry.ts         # qiankun 挂载入口
│   └── env.d.ts
├── .env.development
├── .env.production
├── vite.config.ts
├── package.json
└── tsconfig.json
```

### 3.2 qiankun 生命周期

**文件位置**: `qiankun-entry.ts`

**生命周期钩子**:
- `bootstrap`: 预加载资源（可选）
- `mount`: 接收基座 props，初始化认证，加载菜单，挂载应用
- `unmount`: 清理应用状态和 token 管理器

**mount 流程**:
```
mount(props) 接收基座数据
    ↓
存储基座方法和数据到全局
    ↓
调用 initWithBaseToken(baseToken, getSubAppInfo)
    ↓
用 baseToken 换取 appToken
    ↓
初始化 TokenManager
    ↓
调用 loadMenus() 加载动态菜单
    ↓
挂载 Vue 应用
```

### 3.3 认证机制设计

**认证流程**:
```
基座 mount 子应用，下发 baseToken
    ↓
子应用接收 baseToken
    ↓
调用 getSubAppInfo(appKey) 获取子应用信息
    ↓
调用 API: POST /auth/app-token { baseToken, appKey }
    ↓
后端返回 { appToken, expiresIn, refreshToken }
    ↓
初始化 AppTokenManager
    ↓
启动过期检查定时器（每分钟）
    ↓
启动自动刷新定时器（过期前 5 分钟）
    ↓
后续请求携带 appToken
```

**AppTokenManager 类**:
- `init(tokenInfo)`: 初始化 token，启动定时器
- `getToken()`: 获取当前 token
- `isValid()`: 检查是否有效
- `refreshToken()`: 手动刷新 token
- `cleanup()`: 清理资源

**过期处理**:
```
Token 过期检测
    ↓
停止定时器
    ↓
调用基座 refreshToken() 获取新 baseToken
    ↓
用新 baseToken 换取新 appToken
    ↓
重新初始化 TokenManager
    ↓
如果失败，调用基座 logout()
```

### 3.4 动态菜单加载

**流程**:
```
mount 完成后
    ↓
获取 appToken
    ↓
调用 API: GET /menus?appKey={appKey}
    ↓
后端返回菜单树数据
    ↓
transformMenusToRoutes() 转换为路由配置
    ↓
router.addRoute() 动态添加路由
    ↓
渲染 SidebarMenu 组件
```

**菜单类型**:
```typescript
interface MenuItem {
  id: number
  parentId: number | null
  menuName: string
  menuKey: string
  path: string
  component?: string    // 组件路径
  icon?: string
  sort: number
  visible: number       // 0隐藏，1显示
  children?: MenuItem[]
}
```

**动态加载组件**:
```typescript
function loadComponent(componentPath: string): any {
  const fullPath = componentPath.startsWith('/') 
    ? componentPath.slice(1) 
    : componentPath
  return () => import(`@/${fullPath}`)
}
```

### 3.5 页面设计

| 页面 | 路由 | 功能 |
|------|------|------|
| 设备列表 | `/device/list` | 搜索、筛选、分页、表格展示 |
| 设备详情 | `/device/detail/:id` | 基本信息、实时数据、趋势图表 |
| 数据监控 | `/monitor/index` | 统计概览、实时图表、状态分布 |
| 告警管理 | `/alarm/list` | 告警筛选、批量处理、状态更新 |

---

## 四、配置和类型系统

### 4.1 Vite 配置（支持 qiankun）

```typescript
export default defineConfig({
  server: {
    port: 3001,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  
  base: window.__POWERED_BY_QIANKUN__ 
    ? `/${window.__BASE_APP_KEY__}/${window.__APP_KEY__}/` 
    : '/',
  
  build: {
    rollupOptions: {
      output: {
        format: 'es',
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
})
```

### 4.2 全局类型声明

```typescript
interface Window {
  __POWERED_BY_QIANKUN__: boolean
  __BASE_APP_KEY__: string
  __APP_KEY__: string
  __BASE_APP_METHODS__: MicroAppMethods
}

interface MicroAppMethods {
  getUserInfo(): UserInfo
  userInfo: UserInfo
  getSubAppInfo(appKey: string): App | null
  getToken(): string
  baseToken: string
  refreshToken(): Promise<string>
  logout(): void
  updateUserInfo(data: Partial<UserInfo>): void
  navigateTo(path: string, options?: NavigateOptions): void
}
```

---

## 五、关键技术点

### 5.1 容器 ID 格式

- 格式: `micro-app-container-{appKey}`
- 示例: `micro-app-container-siview-iot`

### 5.2 路由 base 处理

- 基座应用 base: `/siview-base`
- 子应用独立运行 base: `/`
- 子应用挂载后 base: `/siview-base/{appKey}`

### 5.3 样式隔离

- 使用 qiankun 的 `experimentalStyleIsolation: true`
- 启用 scoped CSS 方式隔离

### 5.4 预加载配置

- `prefetch: true`: 预加载子应用资源
- 提升子应用首次加载速度

---

## 六、注意事项

1. **不硬编码**: 所有 appKey、路由路径通过枚举定义
2. **目录规范**: 遵循已有项目结构（api、types、views、hooks）
3. **代码复用**: 合理使用 hooks 和 store，避免重复定义
4. **注释完善**: 关键函数添加注释，便于维护
5. **错误处理**: API 调用添加错误处理和提示

---

## 七、文档输出

完成后需输出以下文档：
1. 基座应用加载流程文档（含函数和代码）
2. 子应用加载流程文档（含函数和代码）
3. 认证机制流程文档
4. 动态菜单加载文档

文档存放位置: `docs/` 目录