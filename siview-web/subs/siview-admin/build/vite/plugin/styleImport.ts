/**
 *  Introduces component library styles on demand.
 * https://github.com/anncwb/vite-plugin-style-import
 */

import styleImport from 'vite-plugin-style-import'

export function configStyleImportPlugin(isBuild: boolean) {
  if (!isBuild) return []
  // @ts-ignore - vite-plugin-style-import type incompatibility
  const styleImportPlugin = styleImport({
    libs: [
      {
        libraryName: 'ant-design-vue',
        esModule: true,
        resolveStyle: name => {
          return `ant-design-vue/es/${name}/style/index`
        },
      },
    ],
  })
  return styleImportPlugin
}
