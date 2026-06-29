import type { App as VueApp } from 'vue'
import type { FrameworkLifeCycles, LoadableApp, ObjectType } from 'qiankun'
import { notifyMounted, notifyUnmounted } from './microAppService'

/**
 * qiankun 生命周期钩子（卡片维度）。
 *
 * 注：qiankun 的 `app.name` 现在是 cardKey（不是 appKey），由 microAppService
 * 在 loadMicroApp 调用处设置。afterMount / afterUnmount 把状态变更回交给 service。
 */
export function createLifecycleHooks(_vueApp?: VueApp): FrameworkLifeCycles<ObjectType> {
  return {
    afterMount: [
      (app: LoadableApp<ObjectType>) => {
        const cardKey = app.name
        console.log(`[lifecycle] afterMount: card=${cardKey}`)
        notifyMounted(cardKey)
        window.$loadingBar?.finish()
        return Promise.resolve()
      },
    ],
    afterUnmount: [
      (app: LoadableApp<ObjectType>) => {
        const cardKey = app.name
        console.log(`[lifecycle] afterUnmount: card=${cardKey}`)
        notifyUnmounted(cardKey)
        return Promise.resolve()
      },
    ],
  } as FrameworkLifeCycles<ObjectType>
}
