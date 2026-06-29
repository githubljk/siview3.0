# 06 - 关键代码块解读

> 逐行解读所有核心代码块的实现逻辑，深入理解微前端架构的技术细节

---

## 目录

- [6.1 基座应用关键代码块](#6.1-基座应用关键代码块)
- [6.2 子应用关键代码块](#6.2-子应用关键代码块)
- [6.3 关键工具函数与枚举](#6.3-关键工具函数与枚举)
- [6.4 API调用与数据处理](#6.4-api调用与数据处理)

---

## 6.1 基座应用关键代码块

### 6.1.1 微前端初始化

**文件**：`plugins/micro-frontend/index.ts`

```typescript
export async function setupMicroFrontend(vueApp: VueApp): Promise<void> {
  // ============================================
  // 第1步：检查初始化状态，避免重复初始化
  // ============================================
  if (initialized) {
    console.warn('[微前端] 已初始化，跳过')
    return
  }

  // 获取 store 实例（用于状态管理）
  const microAppStore = useMicroAppStoreWithOut()
  const userStore = useUserStore()

  try {
    // ============================================
    // 第2步：设置初始化状态（防止并发初始化）
    // ============================================
    microAppStore.setInitializing(true)
    console.log('[微前端] 开始初始化...')

    // ============================================
    // 第3步：获取用户应用列表
    // 重要：应用列表已在登录后通过 requestUserApps 加载到 userStore
    // ============================================
    const userApps = userStore.getUserApps
    console.log('[微前端] 用户应用列表:', userApps?.length || 0)

    // ============================================
    // 第4步：验证应用列表的有效性
    // 如果无子应用，直接返回，不初始化 qiankun
    // ============================================
    if (!userApps || userApps.length === 0) {
      console.log('[微前端] 无子应用需要注册')
      initialized = true
      microAppStore.setInitializing(false)
      return
    }

    // ============================================
    // 第5步：过滤出有效的子应用
    // 条件：有主分支(isMain=1)且有入口地址(url)
    // ============================================
    const validChildApps = userApps.filter(app => {
      const mainBranch = app.branches?.find(b => b.isMain === 1)
      return mainBranch?.url
    })

    // ============================================
    // 第6步：验证子应用配置（检查 appKey、entry 等）
    // ============================================
    const validCount = validateApps(validChildApps)
    console.log(`[微前端] 有效子应用数量: ${validCount}`)

    if (validChildApps.length === 0) {
      console.log('[微前端] 无有效子应用')
      initialized = true
      microAppStore.setInitializing(false)
      return
    }

    // ============================================
    // 第7步：注册子应用到 qiankun
    // 调用 registerChildApps，传入应用列表和 Vue 实例
    // ============================================
    registerChildApps(validChildApps, vueApp)

    // ============================================
    // 第8步：启动 qiankun
    // 配置：
    // - prefetch: true（预加载子应用资源）
    // - experimentalStyleIsolation: true（样式隔离）
    // ============================================
    startQiankun({
      prefetch: true,
      experimentalStyleIsolation: true,
    })

    // ============================================
    // 第9步：标记初始化完成
    // ============================================
    initialized = true
    microAppStore.setInitializing(false)

    console.log('[微前端] 初始化完成')
  } catch (error) {
    // ============================================
    // 第10步：错误处理
    // 初始化失败时，清理状态并抛出错误
    // ============================================
    console.error('[微前端] 初始化失败:', error)
    microAppStore.setInitializing(false)
    throw error
  }
}
```

**代码要点解读**：

1. **单例初始化**：通过 `initialized` 标志防止重复初始化
2. **状态管理**：使用 `microAppStore` 管理子应用状态，`userStore` 获取应用列表
3. **应用筛选**：只注册有主分支且有效 URL 的子应用
4. **配置启动**：启用 `prefetch`（预加载）和 `experimentalStyleIsolation`（样式隔离）

---

### 6.1.2 子应用注册与配置构建

**文件**：`plugins/micro-frontend/registerApps.ts`

```typescript
export function registerChildApps(apps: AppType[], vueApp: VueApp): void {
  // ============================================
  // 第1步：检查应用列表是否为空
  // ============================================
  if (!apps.length) {
    console.warn('[微前端] 没有需要注册的子应用')
    return
  }

  const microAppStore = useMicroAppStoreWithOut()

  // ============================================
  // 第2步：打印原始应用列表（调试）
  // ============================================
  console.log('[微前端] 原始应用列表:', apps.map(a => ({
    appKey: a.appKey,
    appName: a.appName,
    branches: a.branches?.map(b => ({ isMain: b.isMain, url: b.url }))
  })))

  // ============================================
  // 第3步：构建子应用配置列表
  // 调用 buildMicroAppConfigs，将 App 对象转换为 qiankun 配置
  // ============================================
  const configs = buildMicroAppConfigs(apps)

  console.log('[微前端] 构建后的配置:', configs.map(c => ({
    name: c.name,
    entry: c.entry,
    container: c.container,
    activeRule: c.activeRule
  })))

  // ============================================
  // 第4步：验证配置有效性
  // ============================================
  if (!configs.length) {
    console.warn('[微前端] 没有有效的子应用配置')
    return
  }

  // ============================================
  // 第5步：保存子应用列表到 store
  // 用于状态管理和路由判断
  // ============================================
  microAppStore.setChildApps(apps)

  // ============================================
  // 第6步：创建生命周期钩子
  // 钩子函数会在子应用加载、挂载、卸载时触发
  // ============================================
  lifecycleHooks = createLifecycleHooks(vueApp)

  // ============================================
  // 第7步：使用 registerMicroApps 注册子应用
  // 参数：
  // - name: 子应用名称（唯一标识）
  // - entry: 子应用入口地址
  // - container: 挂载容器的 DOM 选择器
  // - activeRule: 激活规则（路由匹配）
  // - props: 传递给子应用的 props
  // ============================================
  registerMicroApps(
    configs.map(config => ({
      name: config.name,
      entry: config.entry,
      container: config.container,
      activeRule: config.activeRule,
      props: config.props,
    })) as RegistrableApp<any>[],
    lifecycleHooks
  )

  console.log('[微前端] 子应用注册完成:', configs.map(c => ({ name: c.name, entry: c.entry })))
}
```

**配置构建详解**：

**文件**：`plugins/micro-frontend/config.ts`

```typescript
export function buildMicroAppConfig(app: App): MicroAppConfig | null {
  // ============================================
  // 第1步：获取入口地址
  // 优先使用后端 URL，开发环境可使用本地地址兜底
  // ============================================
  const entry = getAppEntry(app)
  if (!entry) {
    console.warn(`子应用 ${app.appKey} 缺少 entry URL`)
    return null
  }

  // ============================================
  // 第2步：设置子应用名称
  // qiankun name 直接使用 appKey
  // 例如：appKey = 'siview-iot'，name 也为 'siview-iot'
  // ============================================
  const appName = app.appKey
  console.log(`[微前端-config] 子应用 ${app.appKey} 的 qiankun name: ${appName}, entry: ${entry}`)

  // ============================================
  // 第3步：获取子应用菜单（用于传递给子应用）
  // ============================================
  const asyncRouteStore = useAsyncRouteStoreWithOut()
  const menus = asyncRouteStore.getMenusByAppKey(app.appKey as AppKeyEnum)

  // ============================================
  // 第4步：返回配置对象
  // ============================================
  return {
    name: appName,           // qiankun 注册名称
    appKey: app.appKey,      // 子应用标识
    entry: entry,            // 入口地址
    container: `#${MICRO_APP_CONTAINER_PREFIX}${app.appKey}`, // 容器选择器
    activeRule: `/${BASE_APP_KEY}/${app.appKey}`, // 激活规则
    props: {
      ...DEFAULT_MICRO_APP_CONFIG,
      appInfo: app,         // 应用信息
      appName: appName,     // 应用名称
      menus: menus,         // 菜单数据
    },
  }
}

// ============================================
// 入口地址提取逻辑（关键）
// ============================================
function extractEntryUrl(url: string, appKey: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    try {
      const urlObj = new URL(url)
      const pathParts = urlObj.pathname.split('/').filter(Boolean)

      console.log(`[微前端] URL解析: ${url}, pathname: ${urlObj.pathname}, pathParts:`, pathParts)

      // ============================================
      // 判断是否为开发环境（端口 8000-9000 或 localhost）
      // ============================================
      const isDevServer = isDevServerUrl(urlObj)

      if (isDevServer) {
        // 开发环境：子应用 dev server 只在根路径提供服务
        // entry 应该是根 URL，不带路径前缀
        const rootUrl = `${urlObj.protocol}//${urlObj.host}/`
        console.log(`[微前端] 开发环境 entry: ${url} -> ${rootUrl}`)
        return rootUrl
      }

      // ============================================
      // 生产环境：提取路径前缀
      // 例如：http://172.16.101.100/siview-base/siview-iot/ -> /siview-base/siview-iot/
      // ============================================
      if (pathParts.length >= 2 && pathParts[0] === BASE_APP_KEY) {
        const basePath = `/${pathParts[0]}/${pathParts[1]}/`
        const entryUrl = `${urlObj.protocol}//${urlObj.host}${basePath}`
        console.log(`[微前端] 生产环境完整路径 entry: ${url} -> ${entryUrl}`)
        return entryUrl
      }

      // ============================================
      // 根路径情况
      // ============================================
      const rootUrl = `${urlObj.protocol}//${urlObj.host}/`
      console.log(`[微前端] 根路径 entry: ${url} -> ${rootUrl}`)
      return rootUrl
    } catch (e) {
      console.warn('[微前端] URL 解析失败:', url)
      return url
    }
  }

  // 相对路径处理...
  if (url.startsWith('/')) {
    const origin = window.location.origin
    const isDev = isDevEnvironment()

    if (isDev) {
      return `${origin}/`
    }

    const pathParts = url.split('/').filter(Boolean)
    if (pathParts.length >= 2 && pathParts[0] === BASE_APP_KEY) {
      const basePath = `/${pathParts[0]}/${pathParts[1]}/`
      return `${origin}${basePath}`
    }

    return `${origin}/`
  }

  console.warn('[微前端] URL 格式不支持:', url)
  return url
}

// ============================================
// 开发服务器判断
// ============================================
function isDevServerUrl(urlObj: URL): boolean {
  const port = parseInt(urlObj.port)
  // 端口在 8000-9000 范围通常是开发服务器
  if (port >= 8000 && port < 9000) return true
  // localhost 或 127.0.0.1 也是开发环境
  if (urlObj.hostname === 'localhost' || urlObj.hostname === '127.0.0.1') return true
  return false
}
```

**关键要点**：

1. **entry 提取逻辑**：
   - 开发环境：提取根 URL（Vite dev server 只在根路径提供服务）
   - 生产环境：提取完整路径前缀（子应用部署在特定路径下）

2. **容器选择器**：`#micro-app-container-{appKey}`，对应 MicroAppContainer 组件的 DOM

3. **激活规则**：`/siview-base/{appKey}`，当路由匹配时自动激活子应用

4. **Props 传递**：包含 appInfo、appName、menus，供子应用使用

---

### 6.1.3 生命周期钩子管理

**文件**：`plugins/micro-frontend/lifecycle.ts`

```typescript
export function createLifecycleHooks(vueApp: VueApp): LifecycleCallbacks<any> {
  const microAppStore = useMicroAppStoreWithOut()

  return {
    // ============================================
    // beforeLoad：子应用加载前
    // ============================================
    beforeLoad: [
      (app: any) => {
        console.log(`main [生命周期] beforeLoad: ${app.name}`)

        // 设置加载状态为 LOADING
        microAppStore.setAppLoadStatus(app.name, MicroAppLoadStatusEnum.LOADING)

        // 传递基座应用信息给子应用（可选）
        return Promise.resolve()
      },
    ],

    // ============================================
    // beforeMount：子应用挂载前
    // ============================================
    beforeMount: [
      (app: any) => {
        console.log(`[生命周期] beforeMount: ${app.name}`)
        return Promise.resolve()
      },
    ],

    // ============================================
    // afterMount：子应用挂载后（关键）
    // ============================================
    afterMount: [
      (app: any) => {
        console.log(`[生命周期] afterMount: ${app.name}`)

        // 设置加载状态为 LOADED
        microAppStore.setAppLoadStatus(app.name, MicroAppLoadStatusEnum.LOADED)

        // 不在这里设置 activeAppKey - 路由守卫已经根据 URL 设置了正确的值
        // 避免 race condition（路由守卫是唯一权威）

        // 触发自定义事件（通知其他模块）
        emitLifecycleEvent(MicroAppLifecycleEnum.AFTER_MOUNT, app.name, vueApp)

        return Promise.resolve()
      },
    ],

    // ============================================
    // beforeUnmount：子应用卸载前
    // ============================================
    beforeUnmount: [
      (app: any) => {
        console.log(`[生命周期] beforeUnmount: ${app.name}`)
        return Promise.resolve()
      },
    ],

    // ============================================
    // afterUnmount：子应用卸载后（关键）
    // ============================================
    afterUnmount: [
      (app: any) => {
        console.log(`[生命周期] afterUnmount: ${app.name}`)

        // 设置加载状态为 UNLOADED
        microAppStore.setAppLoadStatus(app.name, MicroAppLoadStatusEnum.UNLOADED)

        // 如果当前激活的是这个子应用，清除激活状态
        if (microAppStore.getActiveAppKey === app.name) {
          microAppStore.setActiveApp('')
        }

        // 触发自定义事件
        emitLifecycleEvent(MicroAppLifecycleEnum.AFTER_UNLOAD, app.name, vueApp)

        return Promise.resolve()
      },
    ],
  }
}

// ============================================
// 触发生命周期事件（用于模块间通信）
// ============================================
function emitLifecycleEvent(
  lifecycle: MicroAppLifecycleEnum,
  appKey: string,
  vueApp: VueApp
): void {
  const eventName = `micro-app:${lifecycle}`
  vueApp.config.globalProperties.$emit?.(eventName, { appKey, lifecycle })
}
```

**生命周期流程图**：

```
qiankun 加载子应用
 ↓
beforeLoad
 ├── 设置加载状态为 LOADING
 └ 准备加载
 ↓
fetch HTML + 执行 JS
 ↓
beforeMount
 ├── 准备挂载
 └
 ↓
mount（子应用的 mount 函数）
 ├── 创建应用实例
 ├── 挂载到容器
 └ 渲染页面
 ↓
afterMount
 ├── 设置加载状态为 LOADED
 ├── 触发自定义事件
 └ 子应用加载完成
 ↓
用户使用子应用
 ↓
用户离开子应用路由
 ↓
beforeUnmount
 ├── 准备卸载
 └
 ↓
unmount（子应用的 unmount 函数）
 ├── 卸载应用（保留状态）
 └ 清理容器引用
 ↓
afterUnmount
 ├── 设置加载状态为 UNLOADED
 ├── 清除激活状态（如果需要）
 ├── 触发自定义事件
 └ 子应用卸载完成
```

---

### 6.1.4 路由守卫：子应用切换逻辑

**文件**：`router/guards/microAppGuard.ts`

```typescript
export function createMicroAppGuard(router: Router): void {
  microAppStore = useMicroAppStoreWithOut()

  router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized) => {
    // ============================================
    // 第1步：从路径中提取可能的 appKey
    // 路径格式：/siview-base/:appKey/:path
    // 例如：/siview-base/siview-iot/device → siview-iot
    // ============================================
    const potentialAppKey = extractChildAppKey(to.path)

    // ============================================
    // 第2步：如果无 appKey，说明路径不以基座前缀开头
    // 例如：/login、/404 → 直接放行
    // ============================================
    if (!potentialAppKey) {
      microAppStore.setActiveApp('')
      return true
    }

    // ============================================
    // 第3步：如果 appKey 为基座应用标识
    // 例如：/siview-base/dashboard → appKey = 'siview-base'
    // 清除激活状态，放行基座路由
    // ============================================
    if (potentialAppKey === AppKeyEnum.SIVIEW_BASE) {
      microAppStore.setActiveApp('')
      return true
    }

    // ============================================
    // 第4步：判断是否为已知的子应用
    // 两种判断方式：
    // 1. 枚举定义的子应用（isChildAppKey）
    // 2. 动态注册的子应用（从 microAppStore 检查）
    // ============================================
    const isKnownChildApp = isChildAppKey(potentialAppKey)
    const isRegisteredChildApp = microAppStore.getChildApps.some(app => app.appKey === potentialAppKey)
    const isChildApp = isKnownChildApp || isRegisteredChildApp

    if (isChildApp) {
      // ============================================
      // 第5步：是子应用路由 → 设置激活状态
      // ============================================
      microAppStore.setActiveApp(potentialAppKey)
      console.log(`[微前端守卫] 检测到子应用路由: ${potentialAppKey}, 设置 activeAppKey: ${microAppStore.activeAppKey}`)

      // ============================================
      // 第6步：检查子应用加载状态
      // ============================================
      const currentStatus = microAppStore.getAppLoadStatus(potentialAppKey)

      // 如果正在加载，显示进度条
      if (currentStatus === MicroAppLoadStatusEnum.LOADING) {
        window.$loadingBar?.start()
      }

      // 如果加载失败，记录错误
      if (currentStatus === MicroAppLoadStatusEnum.LOAD_ERROR) {
        console.error(`[微前端守卫] 子应用 ${potentialAppKey} 加载失败`)
      }

      // ============================================
      // 第7步：放行，让 qiankun 处理子应用加载
      // ============================================
      return true
    } else {
      // ============================================
      // 第8步：不是子应用，是基座路由 → 清除激活状态
      // ============================================
      microAppStore.setActiveApp('')
      console.log(`[微前端守卫] ${potentialAppKey} 不是子应用，是基座路由，清除 activeAppKey`)

      // ============================================
      // 第9步：直接放行，让基座路由处理
      // ============================================
      return true
    }
  })

  // ============================================
  // afterEach：离开子应用时记录日志
  // ============================================
  router.afterEach((to: RouteLocationNormalized) => {
    const appKey = extractChildAppKey(to.path)

    // 如果离开子应用
    if (microAppStore.getActiveAppKey && microAppStore.getActiveAppKey !== appKey) {
      console.log(`[微前端守卫] 离开子应用: ${microAppStore.getActiveAppKey}`)
    }
  })
}
```

**关键要点**：

1. **appKey 提取**：从路径第二段提取（`/siview-base/siview-iot/device` → `siview-iot`）
2. **双重判断**：枚举定义 + 动态注册，确保所有子应用都能识别
3. **状态设置**：路由守卫是设置 `activeAppKey` 的唯一权威
4. **状态检查**：根据加载状态显示进度条或错误提示

---

### 6.1.5 子应用容器组件

**文件**：`views/micro-app/MicroAppContainer.vue`

```vue
<template>
  <div class="micro-app-container" :id="containerId">
    <!-- ============================================
    第1部分：验证子应用有效性
    不是有效的子应用，显示错误提示
    ============================================ -->
    <div v-if="!isValidMicroApp" class="invalid-app-placeholder">
      <NResult status="warning" title="路由匹配异常" description="此路径不是有效的子应用路由，请刷新页面或返回首页。">
        <template #footer>
          <NButton type="primary" @click="handleGoHome">返回首页</NButton>
        </template>
      </NResult>
    </div>

    <!-- ============================================
    第2部分：子应用加载状态提示
    ============================================ -->
    <div v-else-if="isLoading" class="loading-placeholder">
      <NSpin size="large">
        <template #description>
          <span>正在加载子应用 {{ appName }}...</span>
        </template>
      </NSpin>
    </div>

    <!-- ============================================
    第3部分：子应用加载失败提示
    ============================================ -->
    <div v-else-if="isError" class="error-placeholder">
      <NResult status="error" title="子应用加载失败" :description="errorMsg">
        <template #footer>
          <NButton type="primary" @click="handleRetry">重新加载</NButton>
        </template>
      </NResult>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { NSpin, NResult, NButton } from 'naive-ui'
import { useMicroAppRoute, useMicroApp } from '@/hooks/micro-app'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { MicroAppLoadStatusEnum, getDevMicroAppEntry } from '@/enums/micro-app-enums'
import { AppKeyEnum, DEFAULT_ROUTE_AFTER_LOGIN, isChildAppKey } from '@/enums'

// ============================================
// Props：接收路由参数
// ============================================
const props = defineProps<{
  appKey?: string
  pathMatch?: string | string[]
}>()

const route = useRoute()
const router = useRouter()
const microAppStore = useMicroAppStoreWithOut()
const { getContainerId, getAppInfo } = useMicroAppRoute()
const { getAppLoadStatus } = useMicroApp()

// ============================================
// 计算属性1：检查是否是有效的子应用
// ============================================
const isValidMicroApp = computed(() => {
  const appKey = currentAppKey.value

  // 基座应用不是子应用
  if (appKey === AppKeyEnum.SIVIEW_BASE || !appKey) {
    return false
  }

  // 使用统一的判断方式
  // 1. 检查是否在枚举定义中
  if (isChildAppKey(appKey)) {
    return true
  }

  // 2. 检查是否在动态注册的子应用列表中
  const isRegistered = microAppStore.getChildApps.some(app => app.appKey === appKey)
  if (isRegistered) {
    return true
  }

  // 3. 检查是否有 entry 映射
  const hasEntry = microAppStore.appEntryMap[appKey]
  if (hasEntry) {
    return true
  }

  // 4. 检查是否有开发环境映射
  const hasDevEntry = getDevMicroAppEntry(appKey)
  if (hasDevEntry) {
    return true
  }

  return false
})

// ============================================
// 计算属性2：获取子应用 appKey
// ============================================
const currentAppKey = computed(() => {
  // 方式1: 从 props 获取
  if (props.appKey) {
    return props.appKey
  }
  // 方式2: 从路由 params 获取
  if (route.params.appKey) {
    return route.params.appKey as string
  }
  // 方式3: 从路由 meta 获取
  if (route.meta.appKey) {
    return route.meta.appKey as string
  }
  return ''
})

// ============================================
// 计算属性3：容器 ID
// ============================================
const containerId = computed(() => getContainerId(currentAppKey.value))

// ============================================
// 计算属性4：子应用名称
// ============================================
const appName = computed(() => getAppInfo(currentAppKey.value)?.appName || currentAppKey.value)

// ============================================
// 计算属性5：加载状态
// ============================================
const isLoading = computed(() => {
  const status = getAppLoadStatus(currentAppKey.value)
  return status === MicroAppLoadStatusEnum.LOADING || status === MicroAppLoadStatusEnum.NOT_LOADED
})

// ============================================
// 计算属性6：错误状态
// ============================================
const isError = computed(() => {
  return getAppLoadStatus(currentAppKey.value) === MicroAppLoadStatusEnum.LOAD_ERROR
})

// ============================================
// 计算属性7：错误信息
// ============================================
const errorMsg = computed(() => {
  return `子应用 ${appName.value} 加载失败，请检查网络连接或联系管理员`
})

// ============================================
// 用户交互1：重试加载
// ============================================
function handleRetry() {
  // 重置状态，让 qiankun 重新加载
  microAppStore.setAppLoadStatus(currentAppKey.value, MicroAppLoadStatusEnum.NOT_LOADED)
  // 刷新当前路由
  window.location.reload()
}

// ============================================
// 用户交互2：返回首页
// ============================================
function handleGoHome() {
  // 清除错误的子应用状态
  microAppStore.setActiveApp('')
  // 刷新页面，让路由重新匹配
  window.location.href = DEFAULT_ROUTE_AFTER_LOGIN
}

// ============================================
// 生命周期钩子
// ============================================
onMounted(() => {
  console.log(`子应用容器已挂载: ${currentAppKey.value}, 是否有效: ${isValidMicroApp.value}, 当前路由: ${route.path}`)
  // 不在这里设置 activeAppKey - 路由守卫才是决定哪个应用应该激活的唯一权威来源
})

onUnmounted(() => {
  console.log(`子应用容器已卸载: ${currentAppKey.value}`)
})

// ============================================
// 监听 appKey 变化
// ============================================
watch(currentAppKey, (newKey, oldKey) => {
  if (newKey !== oldKey) {
    console.log(`子应用切换: ${oldKey} -> ${newKey}, 是否有效: ${isValidMicroApp.value}, 当前路由: ${route.path}`)
    // 不在这里设置 activeAppKey - 路由守卫负责此职责
  }
})
</script>
```

**关键要点**：

1. **有效性判断**：多重检查（枚举、动态注册、entry 映射、开发环境映射）
2. **状态显示**：根据加载状态显示不同 UI（加载中、错误、无效）
3. **用户交互**：提供重试和返回首页功能
4. **路由守卫权威**：不在此组件设置 `activeAppKey`，避免状态冲突

---

## 6.2 子应用关键代码块

### 6.2.1 双模式运行入口

**文件**：`subs/siview-iot/src/main.ts`

```typescript
// ============================================
// 全局状态（单例模式）
// ============================================

/** Vue 应用实例（全局单例，只创建一次） */
let app: ReturnType<typeof createApp> | null = null

/** Pinia 实例（全局单例，保留状态） */
let pinia: ReturnType<typeof createPinia> | null = null

/** 路由实例 */
let router: any = null

/** 当前挂载容器 */
let currentContainer: Element | string | null = null

/** 子应用是否已初始化 */
let isInitialized = false

/** 子应用名称 */
const SUB_APP_NAME = 'siview-iot'

// ============================================
// 应用创建和挂载（单例模式）
// ============================================

/**
 * 创建 Vue 应用实例（单例模式）
 * 只创建一次，后续调用直接返回已创建的实例
 */
async function createAppInstance(props?: any): ReturnType<typeof createApp> {
  // ============================================
  // 第1步：检查是否已创建
  // 如果已创建且不是强制重建，直接返回
  // ============================================
  if (app && isInitialized) {
    console.log('[子应用] 应用实例已存在，直接返回')
    return app
  }

  console.log('[子应用] 创建应用实例, props:', props)

  // ============================================
  // 第2步：清理旧实例（如果需要重建）
  // ============================================
  if (app) {
    app.unmount()
    app = null
    pinia = null
    router = null
    currentContainer = null
  }

  // ============================================
  // 第3步：创建 Vue 应用实例
  // ============================================
  app = createApp(App)

  // ============================================
  // 第4步：安装 Pinia（状态管理）
  // 独立的 Pinia 实例，子应用状态隔离
  // ============================================
  pinia = createPinia()
  app.use(pinia)

  // ============================================
  // 第5步：安装 Vue Router（动态导入）
  // 重要：传递 props 让路由能正确判断环境
  // ============================================
  const { setupRouter } = await import('./router')
  setupRouter(app, props)

  // ============================================
  // 第6步：注册全局组件
  // ============================================
  setupNaive(app)
  setupCustomComponents(app)

  // ============================================
  // 第7步：保存路由实例
  // ============================================
  router = app.config.globalProperties.$router

  // ============================================
  // 第8步：初始化子应用信息（从基座下发的 props）
  // ============================================
  if (props?.appInfo) {
    const subAppInfoStore = useSubAppInfoStoreWithOut()
    subAppInfoStore.initFromBaseApp(props)
    console.log('[子应用] 接收基座 props:', props)
  }

  // ============================================
  // 第9步：标记初始化完成
  // ============================================
  isInitialized = true
  console.log('[子应用] 应用实例创建完成')

  return app
}

// ============================================
// 挂载逻辑
// ============================================

/**
 * 挂载子应用
 * qiankun 环境：挂载到传入容器中的 #app
 * 独立运行：挂载到 #app
 */
function mountApp(container?: Element | null) {
  if (!app) {
    console.error('[子应用] 应用实例不存在，无法挂载')
    return
  }

  // ============================================
  // 第1步：确定挂载目标
  // ============================================
  const mountTarget = container
    ? container.querySelector('#app') || container
    : '#app'

  // ============================================
  // 第2步：如果已挂载到其他容器，先卸载
  // 但不销毁实例（保留状态）
  // ============================================
  if (currentContainer && app._container) {
    console.log('[子应用] 从旧容器卸载:', currentContainer)
    app.unmount()
  }

  // ============================================
  // 第3步：挂载到新容器
  // ============================================
  app.mount(mountTarget as Element | string)
  currentContainer = mountTarget as Element | string

  console.log('[子应用] 应用已挂载到:', mountTarget)
}
```

**单例模式要点**：

1. **目的**：避免重复创建应用实例，保留 Pinia 状态
2. **机制**：首次创建后保存到全局变量，后续直接返回
3. **好处**：子应用切出后再进入，状态不会丢失（如表单数据、筛选条件）

---

### 6.2.2 生命周期函数实现

```typescript
// ============================================
// qiankun 生命周期函数
// ============================================

/**
 * bootstrap 生命周期
 * 只会在子应用首次加载时调用一次
 */
async function bootstrap() {
  console.log('[子应用] bootstrap - 子应用首次加载')
}

/**
 * mount 生命周期
 * 每次子应用进入都会调用
 */
async function mount(props: any) {
  console.log('[子应用] mount - 子应用挂载, props:', props)

  // ============================================
  // 第1步：创建应用实例（如果需要）
  // ============================================
  await createAppInstance(props)

  // ============================================
  // 第2步：挂载应用
  // ============================================
  mountApp(props.container)
}

/**
 * unmount 生命周期
 * 每次子应用切出/卸载都会调用
 * 只卸载，不销毁实例（保留状态）
 */
async function unmount(props: any) {
  console.log('[子应用] unmount - 子应用卸载')

  if (app && currentContainer) {
    // ============================================
    // 只卸载，不销毁应用实例
    // 保留 Pinia 状态（用户数据、筛选条件等）
    // ============================================
    app.unmount()
    currentContainer = null
    console.log('[子应用] 应用已卸载，状态已保留')
  }
}

/**
 * update 生命周期
 * 仅当主应用手动调用 loadMicroApp 时触发
 */
async function update(props: any) {
  console.log('[子应用] update - 接收更新 props:', props)

  // ============================================
  // 更新子应用信息（接收基座新的数据）
  // ============================================
  const subAppInfoStore = useSubAppInfoStoreWithOut()
  subAppInfoStore.initFromBaseApp(props)
}
```

---

### 6.2.3 生命周期注册机制

```typescript
// ============================================
// 关键：注册生命周期函数到全局对象
// vite-plugin-qiankun 需要 window.moudleQiankunAppLifeCycles['app-name']
// 注意拼写是 moudle（不是 module）
// ============================================

// 注册生命周期函数到全局对象
const lifeCycles = {
  bootstrap,
  mount,
  unmount,
  update,
}

// ============================================
// 第1步：检查全局对象是否存在
// ============================================
if (!window.moudleQiankunAppLifeCycles) {
  window.moudleQiankunAppLifeCycles = {}
}

// ============================================
// 第2步：注册到全局对象
// key = SUB_APP_NAME，value = lifeCycles
// ============================================
window.moudleQiankunAppLifeCycles[SUB_APP_NAME] = lifeCycles

console.log('[子应用] 生命周期函数已注册到 window.moudleQiankunAppLifeCycles')

// ============================================
// 第3步：导出生命周期函数（ES module）
// vite-plugin-qiankun 同时使用 ES module 导出
// ============================================
export { bootstrap, mount, unmount, update }
```

**关键要点**：

1. **注册时机**：必须在模块加载时就注册，不能等到 qiankun 调用时才设置
2. **全局对象**：`window.moudleQiankunAppLifeCycles`（注意拼写 moudle）
3. **命名规范**：`SUB_APP_NAME` 必须与 `vite-plugin-qiankun` 的 name 配置一致
4. **双重导出**：同时注册到全局对象和导出为 ES module

---

### 6.2.4 路由适配逻辑

**文件**：`subs/siview-iot/src/router/index.ts`

```typescript
// ============================================
// qiankun 环境判断
// ============================================

/**
 * 判断是否在 qiankun 环境下运行
 * 多种方式判断，确保可靠性
 */
function isInQiankun(): boolean {
  // 方式1: qiankun 标志变量
  if (window.__POWERED_BY_QIANKUN__) return true
  // 方式2: 动态路径注入
  if (window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__) return true
  return false
}

// ============================================
// 路由 base 获取
// ============================================

/**
 * 获取路由 history base
 * - qiankun 环境：使用 __INJECTED_PUBLIC_PATH_BY_QIANKUN__ 的路径部分
 * - 独立运行：使用根路径 '/'
 */
function getRouterBase(props?: any): string {
  // ============================================
  // 方式1：从 props 获取基座下发的信息
  // ============================================
  if (props?.appInfo?.appKey) {
    const appKey = props.appInfo.appKey
    const basePath = `/${BASE_APP_KEY}/${appKey}/`
    console.log('[Router] 从 props 获取路由 base:', basePath)
    return basePath
  }

  // ============================================
  // 方式2：从 qiankun 全局变量获取
  // ============================================
  if (isInQiankun() && window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__) {
    const injectedPath = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__
    console.log('[Router] __INJECTED_PUBLIC_PATH_BY_QIANKUN__:', injectedPath)

    // 如果是完整 URL，提取路径部分
    if (injectedPath.startsWith('http://') || injectedPath.startsWith('https://')) {
      try {
        const urlObj = new URL(injectedPath)
        return urlObj.pathname  // 如 /siview-base/siview-iot/
      } catch (e) {
        console.warn('[Router] 无法解析 URL:', injectedPath)
        return '/'
      }
    }
    return injectedPath
  }

  // ============================================
  // 方式3：独立运行，使用根路径
  // ============================================
  console.log('[Router] 独立运行，使用根路径')
  return '/'
}

// ============================================
// 路由前缀获取
// ============================================

/**
 * 获取子应用路由前缀
 * - qiankun 环境：路由前缀由 qiankun 的 activeRule 控制，子应用路由使用相对路径
 * - 独立运行时：使用默认路由前缀 /siview-base/siview-iot
 */
function getRoutePrefix(props?: any): string {
  // ============================================
  // qiankun 环境：使用相对路径（前缀为空）
  // ============================================
  if (props?.appInfo?.appKey) {
    console.log('[Router] qiankun 环境，路由使用相对路径')
    return ''
  }

  if (isInQiankun()) {
    console.log('[Router] qiankun 环境，路由使用相对路径')
    return ''
  }

  // ============================================
  // 独立运行：使用完整路径前缀
  // ============================================
  const prefix = `/${BASE_APP_KEY}/${DEFAULT_SUB_APP_KEY}`
  console.log('[Router] 独立运行，路由前缀:', prefix)
  return prefix
}

// ============================================
// 路径构建
// ============================================

/**
 * 构建路由路径
 * prefix + relativePath
 */
function buildRoutePath(prefix: string, relativePath: string): string {
  const normalizedPath = relativePath.startsWith('/') ? relativePath : `/${relativePath}`
  return prefix ? `${prefix}${normalizedPath}` : normalizedPath
}

// ============================================
// 路由创建
// ============================================

/**
 * 创建路由配置
 */
function createRoutes(props?: any): RouteRecordRaw[] {
  const prefix = getRoutePrefix(props)

  console.log('[Router] 创建路由, prefix:', prefix)

  const routes: RouteRecordRaw[] = [
    // 登录页面
    {
      path: buildRoutePath(prefix, '/login'),
      name: 'login',
      component: () => import('@/views/login.vue'),
      meta: { title: '登录 | SiView IoT', requiresAuth: false }
    },
    // 子应用根路由
    {
      path: buildRoutePath(prefix, '/'),
      name: 'sub-app-root',
      component: () => import('@/layout/BaseLayout.vue'),
      redirect: buildRoutePath(prefix, '/dashboard'),
      meta: { title: 'SiView IoT' },
      children: [
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/views/Dashboard.vue'),
          meta: { title: '仪表盘' }
        },
        {
          path: 'device',
          name: 'DeviceList',
          component: () => import('@/views/device/DeviceList.vue'),
          meta: { title: '设备管理' }
        },
        // 更多路由...
      ]
    },
    // 根路径重定向
    {
      path: '/',
      redirect: buildRoutePath(prefix, '/dashboard')
    }
  ]

  return routes
}

// ============================================
// 路由安装
// ============================================

/**
 * 安装路由
 */
export function setupRouter(app: App, props?: any) {
  const base = getRouterBase(props)
  const routes = createRoutes(props)

  console.log('[Router] setupRouter, base:', base, 'routes count:', routes.length)

  router = createRouter({
    history: createWebHistory(base),
    routes,
  })

  app.use(router)
  createRouterGuards(router)
  window.$router = router

  console.log('[Router] 路由安装完成')
}
```

**路由适配要点**：

1. **base 获取**：从 props 或 qiankun 全局变量获取 base 路径
2. **路径构建**：qiankun 环境使用相对路径，独立运行使用完整路径
3. **动态配置**：根据环境动态创建路由配置

---

### 6.2.5 状态管理：接收基座数据

**文件**：`subs/siview-iot/src/store/modules/subAppInfo.ts`

```typescript
import { defineStore } from 'pinia'
import { store } from '@/store'

// ============================================
// 子应用信息 Store
// ============================================

export const useSubAppInfoStore = defineStore('subAppInfo', {
  state: () => ({
    appKey: '',
    appName: '',
    baseData: null as any
  }),

  actions: {
    // ============================================
    // 初始化：从基座下发的 props 接收数据
    // ============================================
    initFromBaseApp(props: any) {
      if (props?.appInfo) {
        // 提取应用信息
        this.appKey = props.appInfo.appKey
        this.appName = props.appInfo.appName

        // 保存完整的基座数据
        this.baseData = props.appInfo

        console.log('[SubAppInfo] 接收基座数据:', {
          appKey: this.appKey,
          appName: this.appName,
          baseData: this.baseData
        })
      }
    }
  },

  getters: {
    // ============================================
    // 获取应用标识
    // ============================================
    getAppKey(): string {
      return this.appKey
    },

    // ============================================
    // 获取应用名称
    // ============================================
    getAppName(): string {
      return this.appName
    },

    // ============================================
    // 获取基座数据
    // ============================================
    getBaseData(): any {
      return this.baseData
    }
  }
})

// ============================================
// 用于外部调用（不通过 useStore）
// ============================================
export function useSubAppInfoStoreWithOut() {
  return useSubAppInfoStore(store)
}
```

**使用示例**：

```typescript
// 在子应用的任何组件中访问基座数据
import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'

const subAppInfoStore = useSubAppInfoStoreWithOut()

// 获取 appKey
const appKey = subAppInfoStore.getAppKey

// 获取 appName
const appName = subAppInfoStore.getAppName

// 获取完整基座数据
const baseData = subAppInfoStore.getBaseData
```

---

## 小结

通过本章节，你应该深入理解：

1. ✓ 基座应用关键代码块：微前端初始化、子应用注册、配置构建、生命周期钩子、路由守卫、容器组件
2. ✓ 子应用关键代码块：双模式运行、单例模式、生命周期函数、路由适配、状态接收
3. ✓ 所有代码块的逐行解读和关键要点
4. ✓ 微前端架构的技术实现细节

**下一步**：阅读 [07-guide.md](./07-guide.md) 了解如何运行和开发这两个项目。