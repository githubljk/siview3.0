/**
 * Plugin to minimize and use ejs template syntax in index.html.
 * https://github.com/anncwb/vite-plugin-html
 */

import { createHtmlPlugin } from 'vite-plugin-html'

export function configHtmlPlugin(env: ViteEnv, isBuild: boolean) {
  const { VITE_GLOB_APP_TITLE } = env

  // @ts-ignore - vite-plugin-html returns PluginOption[] not Plugin[]
  const htmlPlugin = createHtmlPlugin({
    minify: isBuild,
    inject: {
      // Inject data into ejs template
      // @ts-ignore - vite-plugin-html injectData type incompatibility
      injectData: {
        title: VITE_GLOB_APP_TITLE,
      },
    },
  })
  return htmlPlugin
}
