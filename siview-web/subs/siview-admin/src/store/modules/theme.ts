import { defineStore } from 'pinia'

// 基座主题变化事件名称（与基座保持一致）
const THEME_CHANGE_EVENT = 'base-app:theme-change'

export const useThemeStore = defineStore('theme', () => {
  const isDark = ref(localStorage.getItem('theme') === 'dark')

  function toggleTheme() {
    isDark.value = !isDark.value
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')

    // 在 qiankun 环境下，通知基座应用主题变化
    if (window.__POWERED_BY_QIANKUN__) {
      const subAppInfoStore = useSubAppInfoStoreWithOut()
      const onThemeChange = subAppInfoStore.getOnThemeChange
      if (onThemeChange) {
        onThemeChange(isDark.value)
        console.log('[子应用] 通知基座主题变化:', isDark.value ? 'dark' : 'light')
      }
    }
  }

  function setTheme(theme: 'dark' | 'light') {
    isDark.value = theme === 'dark'
    localStorage.setItem('theme', theme)
  }

  // 监听基座的主题变化事件
  function listenBaseThemeChange() {
    window.addEventListener(THEME_CHANGE_EVENT, (event: CustomEvent) => {
      const { isDark: newIsDark } = event.detail
      if (newIsDark !== isDark.value) {
        isDark.value = newIsDark
        localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
        console.log('[子应用] 接收基座主题变化:', newIsDark ? 'dark' : 'light')
      }
    })
  }

  // 在 qiankun 环境下自动监听基座主题变化
  if (window.__POWERED_BY_QIANKUN__) {
    listenBaseThemeChange()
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

// 需要在文件顶部导入 useSubAppInfoStoreWithOut，但由于循环依赖问题，这里使用延迟导入
import { useSubAppInfoStoreWithOut } from './subAppInfo'
