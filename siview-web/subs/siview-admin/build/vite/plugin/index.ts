import type { Plugin } from 'vite'
// import { NaiveUiResolver } from 'unplugin-vue-components/resolvers';
// import Components from 'unplugin-vue-components/vite';
import AutoImport from 'unplugin-auto-import/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { configHtmlPlugin } from './html'
import { configCompressPlugin } from './compress'
// import stylelintPlugin from 'vite-plugin-stylelint';
import { visualizer } from 'rollup-plugin-visualizer'
// import VueSetupExtend from 'vite-plugin-vue-setup-extend';
import vueSetupExtend from 'vitejs-plugin-vue-setup-extend' // 注意插件名称
import commonjs from 'vite-plugin-commonjs'

export function createVitePlugins(viteEnv: ViteEnv, isBuild: boolean) {
  const { VITE_BUILD_COMPRESS, VITE_BUILD_COMPRESS_DELETE_ORIGIN_FILE } = viteEnv

  const vitePlugins: (Plugin | Plugin[])[] = [
    // have to
    vue({
      template: {
        compilerOptions: {
          isCustomElement: tag => /^micro-app/.test(tag),
        },
      },
    }),
    // have to
    vueJsx({
      isCustomElement: tag => /^micro-app/.test(tag),
    }),
    // 处理 CommonJS 模块导出
    commonjs(),
    // 按需引入NaiveUi且自动创建组件声明
    AutoImport({
      imports: ['vue', 'vue-router'],
      dts: 'typings/auto-import.d.ts',
      ignore: ['PropType'],
    }),
    // Components({
    //   resolvers: [NaiveUiResolver()],
    //   dts: 'typings/components.d.ts',
    //   include: [/\.vue$/, /\.vue\?vue/],
    // }),
    // stylelintPlugin(),
    visualizer({
      open: true,
      filename: 'visualizer.html', //分析图生成的文件名
    }),
    // vite-plugin-html
    // @ts-ignore - vite-plugin-html type incompatibility
    configHtmlPlugin(viteEnv, isBuild),
    // vue 3 的 Vite 插件，主要作用是在 <script setup>语法糖中扩展支持定义组件的 name和 inheritAttrs属性，支持较好的 props 类型导入文件解析
    vueSetupExtend(),
  ]

  if (isBuild) {
    // rollup-plugin-gzip
    vitePlugins.push(
      configCompressPlugin(VITE_BUILD_COMPRESS, VITE_BUILD_COMPRESS_DELETE_ORIGIN_FILE)
    )
  }

  return vitePlugins
}
