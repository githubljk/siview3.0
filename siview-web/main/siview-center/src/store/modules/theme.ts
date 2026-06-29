import { defineStore } from 'pinia'

// 主题变化事件名称
export const THEME_CHANGE_EVENT = 'base-app:theme-change'

export const useThemeStore = defineStore('theme', () => {
  const savedTheme = localStorage.getItem('theme')
  // 首次访问默认浅色，仅在用户主动切换为 dark 时才使用深色
  const isDark = ref(savedTheme === null ? false : savedTheme === 'dark')

  function toggleTheme() {
    isDark.value = !isDark.value
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
    // 广播主题变化事件给子应用
    broadcastThemeChange()
  }

  function setTheme(theme: 'dark' | 'light') {
    isDark.value = theme === 'dark'
    localStorage.setItem('theme', theme)
    // 广播主题变化事件给子应用
    broadcastThemeChange()
  }

  function broadcastThemeChange() {
    // 使用自定义事件通知子应用
    window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, {
      detail: { isDark: isDark.value }
    }))
    console.log('[基座] 广播主题变化:', isDark.value ? 'dark' : 'light')
  }

  return {
    isDark,
    toggleTheme,
    setTheme,
  }
})

/** 用于外部调用（在 setup 外部使用） */
export function useThemeStoreWithOut() {
  const pinia = (window as any).__PINIA__
  if (!pinia) {
    throw new Error('Pinia store not initialized.')
  }
  return useThemeStore(pinia)
}
