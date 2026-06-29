import type { App } from 'vue'
import { CacheEnum } from '@/enums'
import { createPinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate'

const store = createPinia()
store.use(createPersistedState({ key: storeName => `${CacheEnum.BASE_CACHE_KEY}${storeName}` }))

  // 保存到全局，供外部使用（避免循环依赖）
  ; (window as any).__PINIA__ = store

export function setupStore(app: App<Element>) {
  app.use(store)
}

export { store }

export * from './modules/user'
export * from './modules/asyncRoute'
export * from './modules/subAppInfo'
export * from './modules/dict'
