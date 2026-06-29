/**
 * 微前端模块统一出口
 *
 * 装配与启动由 main.ts 直接调 setupMicroApp + startQiankun 完成；
 * 子应用按需加载/卸载由 microAppService 负责。
 * 本文件仅作为 barrel re-export，避免外部到处使用具体子模块路径。
 */

export { setupMicroApp, startQiankun, getLifecycleHooks } from './registerApps'
export {
  loadOnClick,
  bootstrapFromUrl,
  handleLoadError,
  unmountIfActive,
} from './microAppService'
