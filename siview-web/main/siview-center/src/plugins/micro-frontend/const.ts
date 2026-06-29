/** 子应用容器 ID 前缀 */
export const MICRO_APP_CONTAINER_PREFIX = 'micro-app-container-'

/** 默认子应用 qiankun 配置 */
export const DEFAULT_MICRO_APP_CONFIG = {
    strictStyleIsolation: false,
    experimentalStyleIsolation: true,
    prefetch: true,
    sandbox: {
        strictStyleIsolation: false,
        experimentalStyleIsolation: true,
    },
}