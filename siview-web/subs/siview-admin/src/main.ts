import { createApp } from 'vue'
import App from './App.vue'

// plugin
// import { setupNaive, setupCustomComponents } from '@/plugins'
import { setupNaive } from '@/plugins'

// styles
import '@/styles/tailwind.css'
import '@/styles/index.scss'
import './assets/styles/main.css'

// store 单例（Pinia 已在 store/index.ts 创建并设置到 window.__PINIA__）
import { store as piniaStore, useSubAppInfoStoreWithOut, useUserStoreWithOut, useAsyncRouteStoreWithOut } from '@/store'

// router
import { setupRouter } from './router'

// ============================================
// 全局状态（单例模式）
// ============================================

/** Vue 应用实例（全局单例，只创建一次） */
let app: ReturnType<typeof createApp> | null = null

/** Pinia 实例（全局单例，保留状态） */
let pinia: typeof piniaStore | null = null

/** 路由实例 */
// let router: any = null

/** 当前挂载容器 */
let currentContainer: Element | string | null = null

/** 子应用是否已初始化 */
let isInitialized = false

/** 子应用标识,与基座调用的子应用标识保持一致,根据实际情况更改 */
const SUB_APP_KEY = 'siview-admin'

// ============================================
// 应用创建和挂载
// ============================================

/**
 * 创建 Vue 应用实例（单例模式）
 * 只创建一次，后续调用直接返回已创建的实例
 *
 * 重要：路由的 base 和 routes 在创建时就确定了
 * - qiankun 环境：路由 base 使用 __INJECTED_PUBLIC_PATH_BY_QIANKUN__，routes 使用相对路径
 * - 独立运行：路由 base 使用 '/'，routes 使用完整前缀
 */
async function createAppInstance(props?: any): Promise<ReturnType<typeof createApp>> {
  // 如果已创建且不是强制重建，直接返回
  if (app && isInitialized) {
    console.log('[子应用] 应用实例已存在，直接返回')
    return app
  }

  console.log('[子应用] 创建应用实例, props:', props)

  // 清理旧实例（如果存在）
  if (app) {
    try {
      console.log('[子应用] 清理旧实例')
      app.unmount()

    } catch (e) {
      console.warn('[子应用] 卸载旧实例失败:', e)
    }
    app = null
    pinia = null
    // router = null
    currentContainer = null
    isInitialized = false
  }

  app = createApp(App)

  // 安装 Pinia（状态管理）- 使用 store 模块的单例，与 window.__PINIA__ 一致
  pinia = piniaStore
  app.use(pinia)

  // alert('init')


  // 初始化子应用信息（从基座下发的 props）
  // 必须在 setupRouter 之前，因为路由预加载需要 appKey 构建路径前缀
  if (props?.appInfo) {
    // debugger
    const subAppInfoStore = useSubAppInfoStoreWithOut()
    // 设置用户信息到store中
    const userInfoStore = useUserStoreWithOut()
    await subAppInfoStore.initFromBaseApp(props)
    userInfoStore.setUserInfo(props.userInfo)

    console.log('[子应用] 接收基座 props:', props)
  }
  // 设置基座下发的用户信息保存到store中
  if (props.userInfo) {
    const userInfoStore = useUserStoreWithOut()
    userInfoStore.setUserInfo(props.userInfo)
  }

  // 安装 Vue Router（会预加载动态路由）
  await setupRouter(app, props)

  // 注册 naive-ui 组件
  setupNaive(app)

  // 注册全局自定义组件
  // setupCustomComponents(app)

  // 保存路由实例
  // router = app.config.globalProperties.$router

  isInitialized = true
  console.log('[子应用] 应用实例创建完成')

  return app
}

/**
 * 挂载子应用
 * @param container 挂载容器（qiankun 传入的 DOM 容器）
 */
function mountApp(container?: Element | null) {
  if (!app) {
    console.error('[子应用] 应用实例不存在，无法挂载')
    return
  }

  // 确定挂载目标
  // qiankun 环境：直接挂载到传入的容器（不要查找 #app）
  // 独立运行：挂载到 #app
  const mountTarget = container
    ? container  // 直接使用容器，不要查找 #app
    : '#app'

  // 挂载到新容器
  app.mount(mountTarget as Element | string)
  currentContainer = mountTarget as Element | string

  console.log('[子应用] 应用已挂载到:', mountTarget)
}

/**
 * 渲染子应用
 * @param props qiankun 传递的 props（包含 container、appInfo 等）
 */
async function render(props: any = {}) {
  const { container } = props
  // 检查是否需要重建应用实例
  // Vue 3 应用实例不能重复挂载，如果已挂载到其他容器，需要重建
  const needRecreate = app && currentContainer && container && currentContainer !== container

  if (needRecreate) {
    console.log('[子应用] 需要重建应用实例（容器变化）')
    // 强制重建
    isInitialized = false
    if (app) {
      try {
        app.unmount()
      } catch (e) {
        console.warn('[子应用] 卸载旧实例失败:', e)
      }
      app = null
      currentContainer = null
    }
  }

  // 创建应用实例
  await createAppInstance(props)

  // 挂载应用
  mountApp(container)
}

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
 * @param props qiankun 传递的 props
 */
async function mount(props: any) {
  console.log('[子应用] mount - 子应用挂载, props:', props)
  // 判断基座要记载的子应用名字和本子应用是否一致
  if (
    props.appInfo.appKey != SUB_APP_KEY) {
    // 加载子应用失败，跳转到基座应用首页路由
    props.goToHomePage && props.goToHomePage()

    window.$message.error('基座加载子应用appKey不一致')
    return Promise.reject(new Error('基座加载子应用appKey错误不一致'))
  }
  // 挂载应用，菜单由子应用路由守卫自行获取和注册
  await render(props)
}

/**
 * unmount 生命周期
 * 每次子应用切出/卸载都会调用
 * Vue 3 应用卸载后不能重新挂载，需要重建实例
 */
async function unmount(_props: any) {
  console.log('[子应用] unmount - 子应用卸载')

  // 清除子应用的用户状态和菜单数据，避免重新进入时使用旧数据导致 401
  try {
    const subAppInfoStore = useSubAppInfoStoreWithOut()
    const userStore = useUserStoreWithOut()
    const asyncRouteStore = useAsyncRouteStoreWithOut()

    // 清除菜单和路由
    asyncRouteStore.clear()
    // 清除用户信息（内存），不调用 userStore.clear() 避免清除基座 baseToken
    userStore.removeUserInfo()
    userStore.setUsers([])
    // 清除子应用信息和 appToken（会从 localStorage 移除 appToken）
    subAppInfoStore.clear()

    console.log('[子应用] 用户状态和菜单已清除')
    // window.$message?.success('退出成功')
  } catch (e) {
    console.warn('[子应用] 清除状态失败:', e)
    // window.$message?.error('退出失败')
  }

  if (app) {
    try {
      app.unmount()
    } catch (e) {
      console.warn('[子应用] 卸载失败:', e)
    }
    // Vue 3 应用实例不能重复挂载，需要标记为未初始化
    // 下次 mount 时会重新创建实例
    app = null
    currentContainer = null
    isInitialized = false
    console.log('[子应用] 应用已卸载，实例已清除')
  }
}

/**
 * update 生命周期
 * 仅当主应用手动调用 loadMicroApp 时触发
 */
async function update(props: any) {
  console.log('[子应用] update - 接收更新 props:', props)

  // 判断基座要记载的子应用名字和本子应用是否一致
  if (
    props.appInfo.appKey != SUB_APP_KEY) {
    // 加载子应用失败，跳转到基座应用首页路由
    props.goToHomePage && props.goToHomePage()
    return Promise.reject(new Error('基座加载子应用appKey错误不一致'))
  }
  const subAppInfoStore = useSubAppInfoStoreWithOut()
  await subAppInfoStore.initFromBaseApp(props)
}

// ============================================
// 关键：注册生命周期函数到全局对象
// vite-plugin-qiankun 需要 window.moudleQiankunAppLifeCycles['app-name']
// ============================================

// 注册生命周期函数到全局对象，让 vite-plugin-qiankun 能找到它们
const lifeCycles = {
  bootstrap,
  mount,
  unmount,
  update,
}

// 存储到 window.moudleQiankunAppLifeCycles（vite-plugin-qiankun 会检查这个变量）
// 注意：必须在模块加载时就设置，不能等到 qiankun 调用时才设置
if (!window.moudleQiankunAppLifeCycles) {
  window.moudleQiankunAppLifeCycles = {}
}
window.moudleQiankunAppLifeCycles[SUB_APP_KEY] = lifeCycles

console.log('[子应用] 生命周期函数已注册到 window.moudleQiankunAppLifeCycles')

// ============================================
// 独立运行入口
// ============================================

/**
 * 判断是否应该以独立模式运行
 *
 * vite-plugin-qiankun 的机制：
 * - 在 qiankun 环境下，qiankun 会先 fetch HTML，然后执行脚本
 * - 执行脚本时，__POWERED_BY_QIANKUN__ 应该已经被设置
 * - 但在某些情况下（如 dev mode），这个设置可能延迟
 *
 * 解决方案：
 * 1. 增加等待时间，让 qiankun 有足够时间设置标志
 * 2. 同时监听 qiankun 的 mount 调用（通过全局变量）
 */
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

// ============================================
// 导出生命周期函数（ES module export）
// ============================================

export { bootstrap, mount, unmount, update }