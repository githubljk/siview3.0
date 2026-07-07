/**
 * Generate additional configuration files when used for packaging. The file can be configured with some global variables, so that it can be changed directly externally without repackaging
 */
import type { UserConfig, ConfigEnv } from 'vite'
import { loadEnv } from 'vite'
import path from 'path'
import os from 'os'
import pkg from './package.json'
import { format } from 'date-fns'
import { createProxy } from './build/vite/proxy'
import { wrapperEnv } from './build/utils'
import { OUTPUT_DIR } from './build/constant'
import { configHtmlPlugin } from './build/vite/plugin/html'
import qiankun from 'vite-plugin-qiankun'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import commonjs from 'vite-plugin-commonjs'
import AutoImport from 'unplugin-auto-import/vite'
import vueSetupExtend from 'vitejs-plugin-vue-setup-extend'
import { visualizer } from 'rollup-plugin-visualizer'

function getLocalIP(): string {
  const interfaces = os.networkInterfaces()
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address
      }
    }
  }
  return 'localhost'
}

function pathResolve(dir: string) {
  return path.resolve(process.cwd(), '.', dir)
}
const { dependencies, devDependencies, name, version } = pkg
const __APP_INFO__ = {
  pkg: { dependencies, devDependencies, name, version },
  lastBuildTime: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
}

// ============================================
// 子应用 qiankun 配置
// ============================================



export default ({ command, mode }: ConfigEnv): UserConfig => {
  const root = process.cwd()
  const env = loadEnv(mode, root)

  const viteEnv = wrapperEnv(env)
  const { VITE_APP_BASE, VITE_APP_KEY, VITE_DROP_CONSOLE, VITE_PROXY } = viteEnv

  /**
   * 子应用名称 - 需要与基座应用注册时使用的 name 保持一致
   * 通过 loadEnv 加载 .env 文件中的 VITE_APP_KEY
   */
  // const SUB_APP_NAME = env.VITE_APP_KEY
  // 确保端口有默认值，防止环境变量加载失败
  const VITE_PORT = viteEnv.VITE_PORT || 8002
  const isBuild = command === 'build'

  const localIP = getLocalIP()

  console.log('[vite-config] 子应用配置:', {
    name: VITE_APP_KEY,
    base: VITE_APP_BASE,
    port: VITE_PORT,
    isBuild: isBuild,
    origin: `http://${localIP}:${VITE_PORT}`,
    accessUrl: `http://${localIP}:${VITE_PORT}/`,
    qiankunEntry: `http://${localIP}:${VITE_PORT}/`,
  })

  return {
    base: VITE_APP_BASE,  // 必须是 '/'，让 vite-plugin-qiankun 处理路径
    esbuild: {},
    resolve: {
      alias: [
        {
          find: /\/#\//,
          replacement: pathResolve('typings') + '/',
        },
        {
          find: '@',
          replacement: pathResolve('src') + '/',
        },
      ],
      dedupe: ['vue'],
      // 导入文件时可以省略扩展名
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json'],
    },
    define: {
      __APP_INFO__: JSON.stringify(__APP_INFO__),
    },
    plugins: [
      // vue 和 jsx 插件必须放在最前面
      vue({
        template: {
          compilerOptions: {
            isCustomElement: tag => /^micro-app/.test(tag),
          },
        },
      }),
      vueJsx({
        isCustomElement: tag => /^micro-app/.test(tag),
      }),
      // vite-plugin-html 必须在 qiankun 之前，处理模板注入
      configHtmlPlugin(viteEnv, isBuild),
      // qiankun 插件 - 在 vite-plugin-html 之后，确保能正确修改 HTML
      // vite-plugin-qiankun 会注入 __POWERED_BY_QIANKUN__ 标志到 HTML 中
      qiankun(VITE_APP_KEY, {
        useDevMode: true,  // 开发模式总是启用
      }),
      // 修复 vite-plugin-qiankun 生产构建下 import 路径问题
      // 该插件在生产环境会生成 import('/assets/xxx.js') 硬编码相对路径，
      // 在 qiankun 沙箱中执行时会解析到主应用域名而非子应用域名
      {
        name: 'qiankun-production-import-fix',
        apply: 'build',
        enforce: 'post',
        transformIndexHtml(html) {
          // 将 import('/assets/...') 改写为使用 qiankun 运行时注入的 publicPath
          return html.replace(
            /import\(['"]\/assets\//g,
            "import((window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__ || '/') + 'assets/"
          )
        },
      },
      // 其他插件（排除已添加的）
      commonjs(),
      AutoImport({
        imports: ['vue', 'vue-router'],
        dts: 'typings/auto-import.d.ts',
        ignore: ['PropType'],
      }),
      vueSetupExtend(),
      visualizer({
        open: false,
        filename: 'visualizer.html',
      }),
    ],
    server: {
      headers: {
        'Access-Control-Allow-Origin': '*', // 主应用获取子应用时跨域响应头
      },
      host: true,
      port: VITE_PORT,
      strictPort: true, // 如果端口被占用则报错，而不是自动切换端口
      open: `http://${localIP}:${VITE_PORT}/`,
      proxy: createProxy(VITE_PROXY),
      // 热更新配置
      hmr: {
        // qiankun 沙箱内 window.location.host 是基座域名，HMR WebSocket 会连到错误地址
        // 显式指向子应用 dev server，确保 HMR 在 qiankun 沙箱内也能正常连接
        host: localIP,
        port: VITE_PORT,
        protocol: 'ws',
        // qiankun 沙箱不支持 Vite 错误覆盖层（HTMLElement 构造失败），关闭以避免子应用崩溃
        overlay: false,
      },
      // 文件监听配置
      watch: {
        usePolling: true, // 使用轮询方式监听文件变化
        interval: 100, // 轮询间隔（毫秒）
      },
      // 热更新时允许访问的文件
      fs: {
        strict: false,
        allow: ['..'],
      },
      // CORS 配置（用于 qiankun 跨域加载）
      cors: true,
      // qiankun 插件需要的 origin 配置
      origin: `http://${localIP}:${VITE_PORT}`,
    },
    // 优化依赖预构建
    optimizeDeps: {
      include: [
        'vue',
        'vue-router',
        'pinia',
        'axios',
        'naive-ui',
        '@vueuse/core',
        'echarts',
        'vue-echarts',
        // 预构建 qiankun 及其 CommonJS 依赖
        'qiankun',
      ],
      exclude: [],
    },
    build: {
      target: 'es2015',
      cssTarget: 'chrome80',
      outDir: OUTPUT_DIR,
      minify: 'terser',
      terserOptions: {
        compress: {
          keep_infinity: true,
          drop_console: VITE_DROP_CONSOLE,
          drop_debugger: false,
        },
      },
      chunkSizeWarningLimit: 2000,
      rollupOptions: {
        output: {
          // qiankun 子应用需打成单 bundle（inlineDynamicImports），不支持 manualChunks 分包
          // qiankun 需要的 UMD 格式导出
          format: 'umd',
          // 生命周期函数导出名称
          exports: 'named',
        },
      },
    },
    publicDir: 'public',
  }
}