import type { App } from 'vue'
import utils from '@/utils'

/**
 * 注册全局方法
 * @param app
 */
export function setupGlobalMethods(app: App<Element>) {
  app.use(utils)
}
