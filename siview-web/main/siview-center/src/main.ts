import { createApp } from 'vue'
import { setupRouter } from './router'
import router from './router'
import { setupMicroApp, startQiankun } from '@/plugins/micro-frontend/registerApps'
import { setupStore } from '@/store'
import App from './App.vue'

// plugin
import { setupNaive, setupCustomComponents } from '@/plugins'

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
;(window as any).__VUE_APP__ = app

/**
 * 安装 Pinia 状态管理（含 persistedstate 插件）
 * 挂载到 #app 元素
 */
setupStore(app)

/**
 * 安装 Vue Router 路由管理
 * 挂载到 #app 元素
 */
setupRouter(app)

setupMicroApp(app, router)
startQiankun()

// 注册全局常用的 naive-ui 组件
setupNaive(app)

// 注册全局自定义组件
setupCustomComponents(app)

console.log('init app', window)

app.mount('#app')