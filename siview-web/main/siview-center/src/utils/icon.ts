import type { IconProps } from 'naive-ui/lib/icon'
import type { VNodeChild } from 'vue'
import { NIcon } from 'naive-ui'

/**
 * render 渲染图标
 * */
export const renderIcon = (icon?: Component, props?: IconProps): (() => VNodeChild) => {
  return icon ? () => h(NIcon, props || null, { default: () => h(icon) }) : () => null
}

/**
 * 根据图标名动态渲染图标
 * @param name
 * @returns
 */
export const loadIcon = async (name?: string): Promise<Undefinable<Component>> => {
  try {
    if (!name) return
    const icon =
      (await import('@vicons/antd'))[`${name}`] || (await import('@vicons/ionicons5'))[`${name}`]
    if (icon) return renderIcon(icon)
  } catch (err) {
    console.warn('Failed to load icon:', err)
  }
}
