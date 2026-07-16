import type { Component } from 'vue'
import type { SelectOption } from 'naive-ui'

/**
 * @vicons/antd 图标资源
 *
 * 使用 import.meta.glob 在构建时收集 @vicons/antd/es 目录下所有图标:
 * - 路径仅用于收集,不打包组件源码到主 chunk
 * - { import: 'default' } 使每个 value 成为懒加载该图标 default 导出(组件)的函数,
 *   Vite 会为每个图标生成独立 chunk,运行时按需加载
 *
 * 注:Vite 的 import.meta.glob 不支持裸包名(如 '@vicons/antd/...'),
 * 必须使用 '/'(项目根绝对路径)或 './'(相对路径)前缀。
 */
const iconModules = import.meta.glob('/node_modules/@vicons/antd/es/*.js', {
  import: 'default',
})

/** 图标名 -> 懒加载函数(返回 Promise<Component>) */
export const antdIconLoaders: Record<string, () => Promise<Component>> = (() => {
  const map: Record<string, () => Promise<Component>> = {}
  for (const [path, loader] of Object.entries(iconModules)) {
    const name = path.split('/').pop()!.replace(/\.js$/, '')
    if (name) map[name] = loader as () => Promise<Component>
  }
  return map
})()

/** @vicons/antd 全部图标名(字母序) */
export const antdIconNames: string[] = Object.keys(antdIconLoaders).sort()

/** NSelect 选项:label 与 value 均为图标名 */
export const antdIconOptions: SelectOption[] = antdIconNames.map(name => ({
  label: name,
  value: name,
}))
