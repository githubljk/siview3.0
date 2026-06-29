<template>
  <!-- 子应用：占位（实际容器由 microAppService 在 body 上管理，
       此处仅保留一个空 wrapper 以避免基座 menu/breadcrumb 渲染浪费） -->
  <div v-if="isShowingMicroApp" class="sv-micro-app-fullscreen">
    <NSpin v-if="isLoading" :show="isLoading" size="large" class="sv-micro-app-loading">
      <template #description> 正在加载子应用... </template>
    </NSpin>
  </div>

  <!-- 基座应用：正常布局 -->
  <NLayout v-else class="sv-base-layout" has-sider>
    <NLayoutSider
      bordered
      collapse-mode="width"
      :collapsed-width="64"
      :width="220"
      show-trigger
      @collapse="collapsed = true"
      @expand="collapsed = false"
      class="sv-base-sider"
    >
      <div class="sv-base-logo-container">
        <div class="sv-base-logo">
          <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
            />
          </svg>
        </div>
        <span v-if="!collapsed" class="sv-base-logo-text">基座平台</span>
      </div>

      <NMenu
        :collapsed="collapsed"
        :collapsed-width="64"
        :collapsed-icon-size="22"
        :options="menuOptions"
        :value="activeKey"
        :expanded-keys="expandedKeys"
        @update:value="handleMenuSelect"
        @update:expanded-keys="expandedKeys = $event"
      />
    </NLayoutSider>

    <NLayout>
      <NLayoutHeader bordered class="sv-base-header">
        <div class="sv-base-header-left">
          <NBreadcrumb>
            <NBreadcrumbItem v-for="item in breadcrumbItems" :key="item.path">
              <a @click="router.push(item.path)">{{ item.title }}</a>
            </NBreadcrumbItem>
          </NBreadcrumb>
        </div>

        <div class="sv-base-header-right">
          <NButton quaternary circle @click="router.push(DEAFAULT_ROUTE_PATH_AFTER_LOGIN)">
            <template #icon>
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
            </template>
          </NButton>

          <NButton quaternary circle @click="themeStore.toggleTheme">
            <template #icon>
              <svg v-if="themeStore.isDark" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41l-1.29-1.29zm1.29-10.96a.996.996 0 000-1.41.996.996 0 00-1.41 0l-1.29 1.29c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.29-1.29zM7.28 17.71c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L7.28 17.71z"
                />
              </svg>
              <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"
                />
              </svg>
            </template>
          </NButton>

          <UserDropdown />
        </div>
      </NLayoutHeader>

      <NLayoutContent class="sv-base-content mosaic-bg">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </NLayoutContent>
    </NLayout>
  </NLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  NLayout,
  NLayoutSider,
  NLayoutHeader,
  NLayoutContent,
  NMenu,
  NBreadcrumb,
  NBreadcrumbItem,
  NButton,
  NSpin,
} from 'naive-ui'
import { useThemeStore } from '@/store/modules/theme'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { useUserStoreWithOut } from '@/store/modules/user'
import { AppKeyEnum } from '@/enums'
import { extractChildAppKey } from '@/utils/router-helper'
import { DEAFAULT_ROUTE_PATH_AFTER_LOGIN } from '@/router/constant'
import UserDropdown from './components/UserDropdown/index.vue'
import { MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'

const router = useRouter()
const route = useRoute()
const themeStore = useThemeStore()
const asyncRouteStore = useAsyncRouteStoreWithOut()
const microAppStore = useMicroAppStoreWithOut()
const userStore = useUserStoreWithOut()

const BASE_PATH = `/${AppKeyEnum.SIVIEW_BASE}`
const collapsed = ref(false)

// 当前激活的菜单 key
const activeKey = computed(() => {
  return route.path
})

const expandedKeys = ref<string[]>([])

// 菜单选项
const menuOptions = computed(() => {
  return asyncRouteStore.getMenuOptions || []
})

/**
 * 核心判断：检查当前路由是否为子应用路由
 * 与路由守卫使用相同的逻辑
 */
const isShowingMicroApp = computed(() => {
  const potentialAppKey = extractChildAppKey(route.path)
  if (!potentialAppKey) return false
  if (potentialAppKey === AppKeyEnum.SIVIEW_BASE) return false
  return userStore.getUserApps.some(app => app.appKey === potentialAppKey)
})

/**
 * 获取当前子应用的 appKey
 */
const currentAppKey = computed(() => {
  const potentialAppKey = extractChildAppKey(route.path)
  if (!potentialAppKey) return null
  if (potentialAppKey === AppKeyEnum.SIVIEW_BASE) return null

  if (userStore.getUserApps.some(app => app.appKey === potentialAppKey)) {
    return potentialAppKey
  }
  return null
})

/**
 * 子应用是否正在加载
 */
const isLoading = computed(() => {
  const appKey = currentAppKey.value
  if (!appKey) return false
  return microAppStore.getAppLoadStatus(appKey) === MicroAppLoadStatusEnum.LOADING
})

// 面包屑导航
const breadcrumbItems = computed(() => {
  const items = [{ title: '首页', path: `${BASE_PATH}/system/user` }]
  const currentPath = route.path
  const matchedMenus = findBreadcrumbItems(currentPath, asyncRouteStore.getMenuTree)
  if (matchedMenus.length > 0) {
    matchedMenus.forEach(menu => {
      items.push({
        title: menu.menuName || menu.label || '',
        path: menu.fullPath || menu.path || '',
      })
    })
  }
  return items
})

function findBreadcrumbItems(path: string, menus: any[], result: any[] = []): any[] {
  for (const menu of menus) {
    const menuPath = menu.fullPath || menu.path
    if (menuPath === path) {
      return [...result, menu]
    }
    if (menu.children?.length) {
      const found = findBreadcrumbItems(path, menu.children, [...result, menu])
      if (found.length > result.length) {
        return found
      }
    }
  }
  return result
}

// 菜单点击
function handleMenuSelect(key: string) {
  if (key.startsWith('http://') || key.startsWith('https://')) {
    window.open(key, '_blank')
  } else {
    router.push(key)
  }
}

// 监听路由变化，更新展开菜单
watch(
  () => route.path,
  path => {
    const parentMenus = findParentMenus(path, asyncRouteStore.getMenuTree)
    expandedKeys.value = parentMenus.map(menu => menu.fullPath || menu.path || menu.menuName)
  },
  { immediate: true }
)

function findParentMenus(path: string, menus: any[], parents: any[] = []): any[] {
  for (const menu of menus) {
    const menuPath = menu.fullPath || menu.path
    if (menuPath === path) {
      return parents
    }
    if (menu.children?.length) {
      const found = findParentMenus(path, menu.children, [...parents, menu])
      if (
        found.length > 0 ||
        menu.children.some(child => (child.fullPath || child.path) === path)
      ) {
        return [...parents, menu]
      }
    }
  }
  return []
}

onMounted(() => {
  updateThemeClass()
})

watch(() => themeStore.isDark, updateThemeClass)

function updateThemeClass() {
  const html = document.documentElement
  if (themeStore.isDark) {
    html.classList.remove('light')
  } else {
    html.classList.add('light')
  }
}
</script>

<style scoped>
.sv-base-layout {
  height: 100vh;
}

.sv-base-sider {
  background: var(--sv-sider-bg);
  border-right: 1px solid var(--sv-sider-border);
}

.sv-base-sider :deep(.n-menu-item) {
  color: var(--sv-menu-item-color);
}

.sv-base-logo-container {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid var(--sv-sider-border);
}

.sv-base-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  color: white;
  flex-shrink: 0;
}

.sv-base-logo-text {
  font-size: 18px;
  font-weight: 600;
  color: var(--sv-logo-text);
  white-space: nowrap;
}

.sv-base-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 20px;
  background: var(--sv-header-bg);
  border-bottom: 1px solid var(--sv-sider-border);
}

.sv-base-header-left {
  display: flex;
  align-items: center;
}

.sv-base-header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.sv-base-content {
  padding: 20px;
  background: var(--sv-content-bg);
  min-height: calc(100vh - 56px);
  position: relative;
}

.sv-micro-app-fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: var(--sv-content-bg);
}

.sv-micro-app-loading {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.sv-micro-app-container.sv-fullscreen {
  width: 100vw;
  height: 100vh;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<style>
:root {
  --sv-sider-bg: #0f172a;
  --sv-sider-border: rgba(56, 189, 248, 0.1);
  --sv-header-bg: #1e293b;
  --sv-content-bg: #0f172a;
  --sv-text-color: #e2e8f0;
  --sv-logo-text: #f1f5f9;
  --sv-menu-item-color: #e2e8f0;
  --sv-card-bg: #1e293b;
  --sv-card-border: rgba(56, 189, 248, 0.1);
  --sv-text-secondary: #94a3b8;
  --sv-text-tertiary: #9ca3af;
  --sv-axis-color: #374151;
  --sv-grid-line-color: #1f2937;
  --sv-pie-border-color: #0f172a;
}

:root.light {
  --sv-sider-bg: #ffffff;
  --sv-sider-border: #e2e8f0;
  --sv-header-bg: #ffffff;
  --sv-content-bg: #f8fafc;
  --sv-text-color: #1e293b;
  --sv-logo-text: #1e293b;
  --sv-menu-item-color: #475569;
  --sv-card-bg: #ffffff;
  --sv-card-border: #e2e8f0;
  --sv-text-secondary: #64748b;
  --sv-text-tertiary: #94a3b8;
  --sv-axis-color: #cbd5e1;
  --sv-grid-line-color: #e2e8f0;
  --sv-pie-border-color: #ffffff;
}
</style>
