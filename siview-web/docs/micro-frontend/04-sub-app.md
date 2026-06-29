# 04 - 子应用详解

> 详细了解子应用的职责、双模式运行机制和关键文件

---

## 目录

- [4.1 子应用的角色与职责](#4.1-子应用的角色与职责)
- [4.2 核心文件详解](#4.2-核心文件详解)
- [4.3 路由系统适配](#4.3-路由系统适配)
- [4.4 vite-plugin-qiankun 配置](#4.4-vite-plugin-qiankun-配置)
- [4.5 状态管理与数据通信](#4.5-状态管理与数据通信)
- [4.6 开发环境运行](#4.6-开发环境运行)

---

## 4.1 子应用的角色与职责

### 子应用的核心定位

**子应用（siview-iot）**是独立业务模块，可独立运行也可集成到基座应用。

**核心职责**：

1. **作为独立业务模块运行**
   - 管理特定业务逻辑（如设备管理、数据监控）
   - 可独立开发、独立测试

2. **可独立开发、独立部署**
   - 独立代码仓库（或同仓库独立目录）
   - 独立 CI/CD 流程
   - 独立发布周期

3. **集成到基座应用中运行**
   - 导出生命周期函数（bootstrap、mount、unmount、update）
   - 适配基座的 base 路径
   - 接收基座传递的数据

4. **生命周期管理**
   - bootstrap：首次加载初始化
   - mount：应用挂载与渲染
   - unmount：应用卸载（保留状态）
   - update：接收基座下发的更新

---

## 4.2 核心文件详解

### 4.2.1 双模式运行入口：main.ts

**文件路径**：`subs/siview-iot/src/main.ts`

**作用**：子应用的启动入口，支持独立运行和 qiankun集成两种模式。

**核心机制**：单例模式 + 环境检测

**详细代码解读**：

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
// 应用创建和挂载
// ============================================

/**
 * 创建 Vue 应用实例（单例模式）
 * 只创建一次，后续调用直接返回已创建的实例
 */
async function createAppInstance(props?: any): ReturnType<typeof createApp> {
  // 如果已创建且不是强制重建，直接返回
  if (app && isInitialized) {
    console.log('[子应用] 应用实例已存在，直接返回')
    return app
  }

  console.log('[子应用] 创建应用实例, props:', props)

  // 清理旧实例（如果存在）
  if (app) {
    app.unmount()
    app = null
    pinia = null
    router = null
    currentContainer = null
  }

  app = createApp(App)

  // 安装 Pinia（状态管理）
  pinia = createPinia()
  app.use(pinia)

  // 安装 Vue Router（动态导入，传递 props）
  const { setupRouter } = await import('./router')
  setupRouter(app, props)  // 重要：传递 props 让路由能正确判断环境

  // 注册 naive-ui 组件
  setupNaive(app)

  // 注册全局自定义组件
  setupCustomComponents(app)

  // 保存路由实例
  router = app.config.globalProperties.$router

  // 初始化子应用信息（从基座下发的 props）
  if (props?.appInfo) {
    const subAppInfoStore = useSubAppInfoStoreWithOut()
    subAppInfoStore.initFromBaseApp(props)
    console.log('[子应用] 接收基座 props:', props)
  }

  isInitialized = true
  console.log('[子应用] 应用实例创建完成')

  return app
}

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

  // 确定挂载目标
  const mountTarget = container
    ? container.querySelector('#app') || container
    : '#app'

  // 如果已挂载到其他容器，先卸载（但不销毁实例）
  if (currentContainer && app._container) {
    console.log('[子应用] 从旧容器卸载:', currentContainer)
    app.unmount()
  }

  // 挂载到新容器
  app.mount(mountTarget as Element | string)
  currentContainer = mountTarget as Element | string

  console.log('[子应用] 应用已挂载到:', mountTarget)
}
```

**单例模式说明**：

- **目的**：避免重复创建应用实例，保留 Pinia 状态
- **机制**：首次创建后保存到全局变量，后续直接返回
- **好处**：子应用切出后再进入，状态不会丢失

---

### 4.2.2 环境检测逻辑

**判断是否应该以独立模式运行**：

```typescript
function shouldRunStandalone(): Promise<boolean> {
  return new Promise((resolve) => {
    // 已经在 qiankun 环境，不需要独立运行
    if (window.__POWERED_BY_QIANKUN__) {
      console.log('[子应用] 检测到 __POWERED_BY_QIANKUN__，跳过独立渲染')
      resolve(false)
      return
    }

    // 等待 qiankun 设置标志（最多等待 3 秒）
    const maxWaitTime = 3000
    const checkInterval = 50
    let waitedTime = 0

    console.log('[子应用] 等待 qiankun 环境检测...')

    const checkTimer = setInterval(() => {
      waitedTime += checkInterval

      // 检测到 qiankun 环境（多种方式）
      if (window.__POWERED_BY_QIANKUN__ ||
          window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__ ||
          window.proxy) {
        console.log('[子应用] 等待期间检测到 qiankun 环境，跳过独立渲染')
        clearInterval(checkTimer)
        resolve(false)
        return
      }

      // 超时，以独立模式运行
      if (waitedTime >= maxWaitTime) {
        console.log('[子应用] 等待超时，以独立运行模式启动')
        clearInterval(checkTimer)
        resolve(true)
        return
      }
    }, checkInterval)
  })
}

/**
 * 独立运行入口
 * 先检测是否在 qiankun 环境，再决定是否独立启动
 */
async function runStandalone() {
  const shouldStandalone = await shouldRunStandalone()

  if (shouldStandalone) {
    console.log('[子应用] 开始独立运行')
    render()
  } else {
    console.log('[子应用] 等待 qiankun mount 调用')
  }
}

// 启动检测
runStandalone()
```

**环境检测说明**：

1. **检测标志**：
   - `window.__POWERED_BY_QIANKUN__`：qiankun 设置的标志
   - `window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__`：动态路径注入
   - `window.proxy`：qiankun 的 proxy 对象

2. **等待机制**：最多等待 3 秒，避免误判
   - qiankun 加载子应用时，可能延迟设置标志
   - 等待机制确保正确判断

3. **独立运行决策**：超时后以独立模式启动

---

### 4.2.3 生命周期函数实现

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
  await render(props)
}

/**
 * unmount 生命周期
 * 每次子应用切出/卸载都会调用
 * 只卸载，不销毁实例（保留状态）
 */
async function unmount(props: any) {
  console.log('[子应用] unmount - 子应用卸载')

  if (app && currentContainer) {
    // 只卸载，不销毁应用实例（保留 Pinia 状态）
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
  const subAppInfoStore = useSubAppInfoStoreWithOut()
  subAppInfoStore.initFromBaseApp(props)
}
```

---

### 4.2.4 生命周期注册机制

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

// 存储到 window.moudleQiankunAppLifeCycles
if (!window.moudleQiankunAppLifeCycles) {
  window.moudleQiankunAppLifeCycles = {}
}
window.moudleQiankunAppLifeCycles[SUB_APP_NAME] = lifeCycles

console.log('[子应用] 生命周期函数已注册到 window.moudleQiankunAppLifeCycles')

// ============================================
// 导出生命周期函数（ES module export）
// ============================================

export { bootstrap, mount, unmount, update }
```

**关键说明**：

1. **注册时机**：必须在模块加载时就注册，不能等到 qiankun 调用时才设置
2. **全局对象**：`window.moudleQiankunAppLifeCycles`（注意拼写 moudle）
3. **命名规范**：`SUB_APP_NAME` 必须与 `vite-plugin-qiankun` 的 name 配置一致
4. **导出方式**：同时导出为 ES module，供 vite-plugin-qiankun 使用

---

## 4.3 路由系统适配

### 路由适配逻辑

**文件路径**：`subs/siview-iot/src/router/index.ts`

**核心机制**：动态 base 路径设置

**路由 base 获取逻辑**：

```typescript
/**
 * 判断是否在 qiankun 环境下运行
 */
function isInQiankun(): boolean {
  if (window.__POWERED_BY_QIANKUN__) return true
  if (window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__) return true
  return false
}

/**
 * 获取路由 history base
 * - qiankun 环境：使用 __INJECTED_PUBLIC_PATH_BY_QIANKUN__ 的路径部分
 * - 独立运行：使用根路径 '/'
 */
function getRouterBase(props?: any): string {
  // 从 props 获取基座下发的信息
  if (props?.appInfo?.appKey) {
    const appKey = props.appInfo.appKey
    const basePath = `/${BASE_APP_KEY}/${appKey}/`
    console.log('[Router] 从 props 获取路由 base:', basePath)
    return basePath
  }

  if (isInQiankun() && window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__) {
    const injectedPath = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__
    console.log('[Router] __INJECTED_PUBLIC_PATH_BY_QIANKUN__:', injectedPath)

    if (injectedPath.startsWith('http://') || injectedPath.startsWith('https://')) {
      try {
        const urlObj = new URL(injectedPath)
        return urlObj.pathname
      } catch (e) {
        console.warn('[Router] 无法解析 URL:', injectedPath)
        return '/'
      }
    }
    return injectedPath
  }

  // 独立运行使用根路径
  console.log('[Router] 独立运行，使用根路径')
  return '/'
}
```

**路由配置差异**：

```typescript
/**
 * 获取子应用路由前缀
 * - qiankun 环境：路由前缀由 qiankun 的 activeRule 控制，子应用路由使用相对路径
 * - 独立运行时：使用默认路由前缀 /siview-base/siview-iot
 */
function getRoutePrefix(props?: any): string {
  // 从 props 获取基座下发的 appKey
  if (props?.appInfo?.appKey) {
    console.log('[Router] qiankun 环境，路由使用相对路径')
    return ''  // qiankun 环境使用相对路径
  }

  if (isInQiankun()) {
    console.log('[Router] qiankun 环境，路由使用相对路径')
    return ''  // qiankun 环境使用相对路径
  }

  // 独立运行时，使用完整的路由前缀
  const prefix = `/${BASE_APP_KEY}/${DEFAULT_SUB_APP_KEY}`
  console.log('[Router] 独立运行，路由前缀:', prefix)
  return prefix
}
```

**路由创建**：

```typescript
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

---

## 4.4 vite-plugin-qiankun 配置

**文件路径**：`subs/siview-iot/vite.config.ts`

**配置示例**：

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import qiankun from 'vite-plugin-qiankun'

export default defineConfig({
  plugins: [
    vue(),
    qiankun({
      name: 'siview-iot',  // 必须与 window.moudleQiankunAppLifeCycles 的 key 一致
      useDevMode: true     // 开发环境支持独立运行
    })
  ]
})
```

**配置说明**：

- `name`：子应用名称，必须与 `SUB_APP_NAME` 一致
- `useDevMode`：开发环境支持独立运行调试

---

## 4.5 状态管理与数据通信

### subAppInfo store：接收基座数据

**文件路径**：`subs/siview-iot/src/store/modules/subAppInfo.ts`

**作用**：接收基座传递的 props，提供全局访问。

**状态定义**：

```typescript
export const useSubAppInfoStore = defineStore('subAppInfo', {
  state: () => ({
    appKey: '',
    appName: '',
    baseData: null
  }),

  actions: {
    initFromBaseApp(props: any) {
      if (props?.appInfo) {
        this.appKey = props.appInfo.appKey
        this.appName = props.appInfo.appName
        this.baseData = props.appInfo
      }
    }
  }
})
```

---

## 4.6 开发环境运行

### 独立运行（调试）

```bash
cd subs/siview-iot
npm install
npm run dev  # 默认端口 3001
```

**访问**：`http://localhost:3001`

**特点**：
- 独立运行，不依赖基座应用
- 方便调试子应用内部功能
- 路由使用相对路径（base 为 `/`）

### 配合基座运行

```bash
# 1. 启动子应用（端口 3001）
cd subs/siview-iot
npm run dev

# 2. 启动基座应用（端口 3000）
cd main/siview-center
npm run dev

# 3. 登录基座应用
# 4. 点击导航加载子应用
# 5. 查看控制台日志验证加载流程
```

**配合运行时**：
- 子应用通过 qiankun 加载
- 路由 base 为 `/siview-base/siview-iot/`
- 接收基座传递的 props

---

## 小结

通过本章节，你应该理解：

1. ✓ 子应用作为独立业务模块，可独立运行也可集成到基座
2. ✓ 双模式运行机制：环境检测 + 单例模式
3. ✓ 生命周期函数：bootstrap、mount、unmount、update
4. ✓ 路由适配：动态 base 路径设置
5. ✓ vite-plugin-qiankun 配置
6. ✓ 状态管理：subAppInfo store 接收基座数据

**下一步**：阅读 [05-integration.md](./05-integration.md) 了解两者如何配合运行。