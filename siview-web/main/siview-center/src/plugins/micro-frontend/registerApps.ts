/**
 * qiankun 启动壳 + 装配
 *
 * 仅负责：启动 qiankun、注入路由、挂全局错误处理、暴露生命周期钩子供 service 注册时使用。
 * 业务逻辑（注册/卸载/错误恢复）在 microAppService.ts。
 */

import type { App as VueApp } from 'vue'
import type { Router } from 'vue-router'
import type { FrameworkLifeCycles, ObjectType } from 'qiankun'
import { createLifecycleHooks } from './lifecycle'
import {
  attachGlobalErrorHandler,
  setRouter,
} from './microAppService'

/** 模块级生命周期钩子缓存，service.registerOrReplace 注册时使用 */
let _lifecycleHooks: FrameworkLifeCycles<ObjectType> | undefined

export function getLifecycleHooks(): FrameworkLifeCycles<ObjectType> | undefined {
  return _lifecycleHooks
}

/**
 * 主入口：在 main.ts 中调用一次
 */
export function setupMicroApp(vueApp: VueApp, router: Router): void {
  _lifecycleHooks = createLifecycleHooks(vueApp)
  setRouter(router)
  attachGlobalErrorHandler()
}

/**
 * 启动 qiankun（仅一次）
 */
export async function startQiankun(options?: {
  prefetch?: boolean | 'all' | string[]
  strictStyleIsolation?: boolean
  experimentalStyleIsolation?: boolean
}): Promise<boolean> {
  if ((window as any).__QIANKUN_STARTED__) {
    console.log('[microFrontend] qiankun 已启动，跳过')
    return false
  }
  const { start } = await import('qiankun')
  start({
    prefetch: false,
    strictStyleIsolation: false,
    experimentalStyleIsolation: false,
    ...options,
  })
  ;(window as any).__QIANKUN_STARTED__ = true
  console.log('[microFrontend] qiankun 已启动')
  return true
}
