import type { App } from 'vue'
import { CacheEnum } from '@/enums'
import { createPinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate'

const store = createPinia()
store.use(createPersistedState({ key: storeName => `${CacheEnum.BASE_CACHE_KEY}${storeName}` }))

export function setupStore(app: App<Element>) {
  app.use(store)
}

export { store }

export * from './modules/user'
// export * from './modules/app-unuse'
export * from './modules/dict'
export * from './modules/asyncRoute'
// export * from './modules/designSetting'
export * from './modules/systemSetting'
export * from './modules/lockscreen'
export * from './modules/appCard'
