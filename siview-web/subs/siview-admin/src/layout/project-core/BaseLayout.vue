<template>
  <div class="layout-container">
    <!-- 背景图层：独立元素，mask 仅作用于背景图，不影响内容与文字 -->
    <div class="panel-bg" :style="{ backgroundImage: heroUrl ? `url(${heroUrl})` : 'none' }"></div>
    <!-- 背景遮罩层：降低背景图亮度，保证内容可读 -->
    <div class="panel-overlay"></div>
    <NLayout class="layout-inner" has-sider>
      <!-- 侧边栏 -->
      <NLayoutSider
        collapse-mode="width"
        :collapsed-width="64"
        :width="240"
        show-trigger
        @collapse="collapsed = true"
        @expand="collapsed = false"
        class="layout-sider"
      >
        <!-- Logo 区域 -->
        <div class="logo-container">
          <div class="logo">
            <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
              />
            </svg>
          </div>
          <!-- 展开时显示当前项目名称，无项目时显示占位 -->
          <NTooltip v-if="!collapsed" placement="right">
            <template #trigger>
              <span class="logo-text" :class="{ 'is-loading': !projectName }">
                {{ projectName || '加载中...' }}
              </span>
            </template>
            {{ projectName || '当前项目加载中' }}
          </NTooltip>
        </div>

        <!-- 导航菜单 -->
        <NMenu
          :collapsed="collapsed"
          :collapsed-width="64"
          :collapsed-icon-size="22"
          :indent="20"
          :options="menuOptions"
          :value="activeKey"
          :expanded-keys="expandedKeys"
          @update:value="handleMenuSelect"
          @update:expanded-keys="expandedKeys = $event"
        />
      </NLayoutSider>

      <!-- 右侧内容区域 -->
      <div class="right-panel">
        <!-- 项目预览图共享背景（header + 内容区），右下角实图向左上虚化散射 -->
        <div></div>
        <!-- 顶部导航 -->
        <div class="layout-header">
          <!-- 头部加强遮罩（保证面包屑与按钮可读） -->
          <div class="header-overlay"></div>
          <!-- 面包屑 -->
          <div class="header-left">
            <NBreadcrumb>
              <NBreadcrumbItem v-for="item in breadcrumbItems" :key="item.path">
                <a @click="router.push(item.path)">{{ item.title }}</a>
              </NBreadcrumbItem>
            </NBreadcrumb>
          </div>

          <!-- 用户信息 -->
          <div class="header-right">
            <!-- 跳转到项目卡片页面 -->
            <NButton quaternary circle @click="router.push('/project-card')">
              <template #icon>
                <svg
                  class="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                  />
                </svg>
              </template>
            </NButton>

            <!-- 跳转到基座主页按钮（仅在 qiankun 环境下显示） -->
            <NButton
              v-if="subAppInfoStore.hasGoToHomePage"
              quaternary
              circle
              @click="handleGoToHomePage"
            >
              <template #icon>
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                </svg>
              </template>
            </NButton>

            <NButton quaternary circle @click="themeStore.toggleTheme">
              <template #icon>
                <svg
                  v-if="themeStore.isDark"
                  class="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1z"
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
        </div>

        <!-- 主内容区 -->
        <NLayoutContent class="layout-content" :class="{ 'no-padding': isInQiankun }">
          <!-- 子应用自己的内容 -->
          <router-view v-slot="{ Component, route }">
            <transition name="fade" mode="out-in">
              <component :is="Component" :key="route.path" />
            </transition>
          </router-view>
        </NLayoutContent>
      </div>
    </NLayout>
  </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  NLayout,
  NLayoutSider,
  NLayoutContent,
  NMenu,
  NBreadcrumb,
  NBreadcrumbItem,
  NButton,
  NTooltip,
} from 'naive-ui'

import { useThemeStore } from '@/store/modules/theme'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'
import { useProjectCore } from '@/hooks/project/useProjectCore'
import { AppKeyEnum, PROJECT_CORE_MENU_PREFIX } from '@/enums'
import { UserDropdown } from '../components/UserDropdown'

const router = useRouter()
const route = useRoute()
const themeStore = useThemeStore()
const asyncRouteStore = useAsyncRouteStoreWithOut()
const subAppInfoStore = useSubAppInfoStoreWithOut()

// 项目预览图（用于头部背景展示）与项目详情（用于侧栏项目名展示）
const { heroUrl, projectSign, projectDetail, loadDetail } = useProjectCore()

/** 当前项目名称（侧栏 Logo 区域展示） */
const projectName = computed(() => projectDetail.value?.name || '')

// 是否在 qiankun 环境下运行
const isInQiankun = computed(() => window.__POWERED_BY_QIANKUN__)

// 获取路由前缀（子应用内部路由）
const routePrefix = window.__POWERED_BY_QIANKUN__
  ? ''
  : `/${AppKeyEnum.SIVIEW_BASE}/${AppKeyEnum.SIVIEW_ADMIN}`

const collapsed = ref(false)

// 当前激活的菜单 key
const activeKey = computed(() => {
  return route.path
})

// 当前展开的子菜单 keys
const expandedKeys = ref<string[]>([])

// 路径前缀（用于剥离 fullPath 得到本地路径）
const pathPrefix = computed(() => subAppInfoStore.getPathPrefix)

/**
 * 剥离路径前缀，将 fullPath 转换为本地路径
 * 例：/siview-base/siview-admin/monitor -> /monitor
 */
function stripPathPrefix(fullPath: string): string {
  const prefix = pathPrefix.value
  if (fullPath.startsWith(prefix)) {
    return fullPath.slice(prefix.length) || '/'
  }
  return fullPath
}

/**
 * 动态菜单选项配置（来自子应用自行获取的菜单数据）
 */
const menuOptions = computed(() => {
  const menuTree = asyncRouteStore.getMenuTree || []
  // 只显示项目详情模块菜单
  const projectCoreMenu = menuTree.find(menu => menu.path.startsWith(PROJECT_CORE_MENU_PREFIX))
  return transformMenusToOptions(projectCoreMenu?.children || [])
})

/**
 * 递归转换菜单树为 NMenu MenuOption 格式
 */
function transformMenusToOptions(menus: any[]): any[] {
  return menus
    .filter(menu => menu.visible === 0) // 只显示可见菜单
    .map(menu => {
      const localPath = stripPathPrefix(menu.fullPath || '/')
      return {
        key: localPath,
        label: menu.menuName || menu.label || '',
        icon: menu.iconComp,
        children: menu.children?.length > 0 ? transformMenusToOptions(menu.children) : undefined,
      }
    })
}

/**
 * 动态面包屑导航项
 */
const breadcrumbItems = computed(() => {
  // 使用第一个叶子路由路径作为首页，避免导航到不存在的 / 路径
  const firstPath = asyncRouteStore.getFirstRoutePath
  const homePath = firstPath || (window.__POWERED_BY_QIANKUN__ ? '/' : `${routePrefix}/`)
  const items = [{ title: '首页', path: homePath }]
  const currentPath = route.path

  // 使用子应用自行获取的菜单查找面包屑
  const menuTree = asyncRouteStore.getMenuTree || []
  const matchedMenus = findBreadcrumbItems(currentPath, menuTree)
  if (matchedMenus.length > 0) {
    matchedMenus.forEach(menu => {
      const localPath = stripPathPrefix(menu.fullPath || menu.path || '')
      items.push({
        title: menu.menuName || menu.label || '',
        path: localPath,
      })
    })
  }

  return items
})

/**
 * 递归查找面包屑项
 */
function findBreadcrumbItems(path: string, menus: any[], result: any[] = []): any[] {
  for (const menu of menus) {
    const menuPath = stripPathPrefix(menu.fullPath || menu.path || '')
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

/**
 * 处理菜单点击
 */
function handleMenuSelect(key: string) {
  if (key.startsWith('http://') || key.startsWith('https://')) {
    window.open(key, '_blank')
  } else {
    router.push(key)
  }
}

/**
 * 处理跳转到基座主页
 * 调用基座下发的钩子函数
 */
function handleGoToHomePage() {
  const goToHomePage = subAppInfoStore.getGoToHomePage
  if (goToHomePage) {
    goToHomePage()
  } else {
    console.warn('[子应用] 未获取到跳转主页的钩子函数')
  }
}

// 监听路由变化，自动展开当前路由所属的父级菜单（不影响已展开的其他菜单）
// 同时监听 menuOptions，确保刷新时菜单数据异步加载完成后也能正确展开
watch(
  [() => route.path, menuOptions],
  ([path]) => {
    const menuTree = asyncRouteStore.getMenuTree || []
    // 计算需要展开的分组节点（当前路径的所有祖先分组）
    const toExpand = findExpandKeys(path, menuTree)
    const parentKeys = toExpand.map(menu =>
      stripPathPrefix(menu.fullPath || menu.path || menu.menuName)
    )
    // 合并：保留已展开的菜单，同时确保当前路由的父级菜单也展开
    expandedKeys.value = Array.from(new Set([...expandedKeys.value, ...parentKeys]))
  },
  { immediate: true }
)

/**
 * 计算需要展开的菜单 key 列表：当前路径的所有父级 + 路径上的中间分组节点
 * （分组节点即便自身 fullPath 不等于当前路径，也需展开以显示其子菜单）
 */
function findExpandKeys(path: string, menus: any[]): any[] {
  const result: any[] = []
  const walk = (list: any[], ancestors: any[]) => {
    for (const menu of list) {
      const menuPath = stripPathPrefix(menu.fullPath || menu.path || '')
      const hasChildren = menu.children?.length > 0
      if (menuPath === path) {
        // 命中：所有祖先分组节点都要展开
        ancestors.forEach(a => result.push(a))
        return true
      }
      if (hasChildren) {
        if (walk(menu.children!, [...ancestors, menu])) {
          return true
        }
      }
    }
    return false
  }
  walk(menus, [])
  return result
}

// 是否已执行初始展开选中
let initialExpanded = false
let navigateTimer: ReturnType<typeof setTimeout> | null = null

/**
 * 展开到第一个含子节点的菜单组，并选中其第一个子节点
 * 若第一个菜单项无子节点，则不展开
 */
function expandAndSelectFirstChild() {
  if (initialExpanded) return
  const options = menuOptions.value
  if (options.length === 0) return
  // 仅在项目详情根路由（未匹配到子路由）时自动跳转到第一个子节点
  // 刷新具体页面时保持当前 URL，不自动跳转
  if (route.matched.length > 1) {
    initialExpanded = true
    return
  }
  const firstWithChildren = options.find(
    opt => Array.isArray(opt.children) && opt.children.length > 0
  )
  if (!firstWithChildren) return
  initialExpanded = true
  // 展开第一个菜单组
  expandedKeys.value = [firstWithChildren.key]
  // 选中并跳转到第一个子节点（保留 query 如 sign）
  const firstChild = firstWithChildren.children[0]
  if (!firstChild?.key || firstChild.key === route.path) return
  // 延迟跳转：避免与基座/路由守卫的初始并发导航冲突
  scheduleNavigateToFirstChild(firstChild.key, route.query, route.path)
}

/**
 * 带重试的导航
 * qiankun 环境下基座 guard 可能取消子应用的首个导航，需延迟+重试
 */
function scheduleNavigateToFirstChild(path: string, query: any, parentPath: string) {
  let attempts = 0
  const maxAttempts = 6
  const tryNavigate = () => {
    // 用户已手动跳转 elsewhere → 放弃自动选中
    if (route.path !== parentPath) return
    router
      .replace({ path, query })
      .then(failure => {
        if (!failure) return // 成功
        if (attempts < maxAttempts) {
          attempts++
          navigateTimer = setTimeout(tryNavigate, 200)
        }
      })
      .catch(() => {
        if (attempts < maxAttempts) {
          attempts++
          navigateTimer = setTimeout(tryNavigate, 200)
        }
      })
  }
  // 首次延迟 300ms，让基座初始导航/守卫处理完成
  navigateTimer = setTimeout(tryNavigate, 300)
}

// 菜单数据就绪后执行初始展开选中（处理异步加载场景）
watch(menuOptions, () => {
  expandAndSelectFirstChild()
})

onMounted(() => {
  updateThemeClass()
  // 每次挂载/刷新都重新请求项目详情与预览图（预览图为动态数据）
  const sign = (route.query.sign as string) || projectSign.value
  if (sign) {
    loadDetail(sign)
  }
  expandAndSelectFirstChild()
})

onUnmounted(() => {
  if (navigateTimer) clearTimeout(navigateTimer)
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
.layout-container {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background: transparent;
}

.layout-inner {
  position: relative;
  z-index: 1;
  height: 100vh;
  padding: 8px;
  background: transparent;
  --n-color: transparent;
}

.right-panel {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  background: transparent;
  border-radius: 16px;
  border: 1px solid var(--card-border);
  overflow: hidden;
  margin-left: 8px;
}

/* 项目预览图共享背景层（覆盖 header + 内容区） */
.panel-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
  /* 右下角实图，向左、向上逐渐淡化 */
  -webkit-mask-image: radial-gradient(circle at 100% 10%, #000 0%, #000 20%, transparent 80%);
  mask-image: radial-gradient(circle at 100% 10%, #000 0%, #000 20%, transparent 80%);

  /* 从右下角向左上角散射虚化 */
  /* -webkit-mask-image: linear-gradient(to right, #000 100%, #000 20%, transparent 100%);

  mask-image: linear-gradient(to right, #000 100%, #000 20%, transparent 100%); */
  /*
  -webkit-mask-image: linear-gradient(to top, #000 0%, #000 70%, transparent 100%);
  mask-image: linear-gradient(to top, #000 0%, #000 70%, transparent 100%); */
}

/* 背景遮罩层：叠在背景图之上，降低亮度、统一色调，保证内容可读 */
.panel-overlay {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: var(--panel-overlay);
}

.layout-sider {
  position: relative;
  background: var(--sider-glass-bg);
  backdrop-filter: blur(5px) saturate(100%);
  -webkit-backdrop-filter: blur(2px) saturate(100%);
  --n-color: transparent;
  border-radius: 14px;
  border: 1px solid var(--sider-glass-border);
  box-shadow: var(--sider-shadow);
  margin-right: 0;
  transition: box-shadow 0.3s ease;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 22px 18px 18px;
  border-bottom: 1px solid var(--sider-divider);
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: var(--accent-gradient);
  color: white;
  flex-shrink: 0;
  box-shadow: var(--logo-shadow);
}

.logo-text {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 140px;
  letter-spacing: -0.01em;
}

/* 加载中状态 */
.logo-text.is-loading {
  color: var(--text-secondary);
  font-weight: 500;
}

/* 菜单容器：收紧内边距 */
.layout-sider :deep(.n-menu) {
  padding: 8px 16px 8px 6px;
}

/* 菜单项：无外边距（避免 overflow:hidden 裁切），用容器 padding 控制间距 */
.layout-sider :deep(.n-menu-item-content) {
  height: 40px;
  margin: 2px 0;
  border-radius: 10px;
  font-weight: 500;
  font-size: 13.5px;
  letter-spacing: -0.01em;
}

/* 选中/悬浮：去除自定义背景，保留 naive-ui 原有样式 */
.layout-sider :deep(.n-menu-item-content-header) {
  color: inherit;
}

.layout-header {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 24px;
  background: transparent;
  border-bottom: 1px solid var(--card-border);
  overflow: hidden;
}

/* 头部加强遮罩（叠加在面板遮罩之上，保证文字可读） */
.header-overlay {
  position: absolute;
  inset: 0;
  background: var(--header-overlay);
  z-index: 0;
}

.header-left {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
}

.header-right {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.layout-content {
  position: relative;
  z-index: 1;
  flex: 1;
  padding: 20px;
  background: transparent;
  --n-color: transparent;
  overflow-y: auto;
}

/* qiankun 环境下移除 padding */
.layout-content.no-padding {
  padding: 0 !important;
}

/* 自定义滚动条 */
.layout-content::-webkit-scrollbar {
  width: 6px;
}

.layout-content::-webkit-scrollbar-track {
  background: transparent;
}

.layout-content::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb);
  border-radius: 3px;
}

.layout-content::-webkit-scrollbar-thumb:hover {
  background: var(--scrollbar-thumb-hover);
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>

<style>
:root {
  --sider-bg: #0f172a;
  --sider-border: rgba(56, 189, 248, 0.1);
  --header-bg: #1e293b;
  --content-bg: #0f172a;
  --text-color: #e2e8f0;
  --logo-text: #f1f5f9;
  --menu-item-color: #e2e8f0;

  /* 毛玻璃侧栏：深色半透明 + 12px 高斯模糊（Vercel/Linear 风格） */
  --sider-glass-bg: rgba(15, 23, 42, 0.55);
  --sider-glass-border: rgba(148, 163, 184, 0.1);
  --sider-shadow: 0 8px 32px rgba(2, 6, 23, 0.2);
  --sider-divider: rgba(148, 163, 184, 0.08);
  --menu-text: rgba(226, 232, 240, 0.78);
  --menu-text-active: #f1f5f9;
  --menu-hover-bg: rgba(148, 163, 184, 0.1);
  --menu-active-bg: rgba(59, 130, 246, 0.14);

  /* 科技感主题色 */
  --accent-primary: #06b6d4;
  --accent-secondary: #8b5cf6;
  --accent-tertiary: #3b82f6;
  --accent-success: #10b981;
  --accent-warning: #f59e0b;
  --accent-danger: #ef4444;
  --accent-gradient: linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%);

  /* 科技感背景 */
  --app-bg: #050a14;
  --card-bg: rgba(15, 23, 42, 0.75);
  --card-border: rgba(6, 182, 212, 0.1);
  /* 背景遮罩：深色模式下底部更暗、顶部更透，从底部到顶部逐渐淡化 */
  /* --panel-overlay: linear-gradient(to top, rgba(5, 10, 20, 0.85) 0%, rgba(15, 23, 42, 0.3) 100%); */
  --card-shadow:
    0 0 0 1px rgba(6, 182, 212, 0.05), 0 2px 4px rgba(0, 0, 0, 0.3), 0 8px 24px rgba(0, 0, 0, 0.4);
  --card-shadow-hover:
    0 0 0 1px rgba(6, 182, 212, 0.1), 0 4px 8px rgba(0, 0, 0, 0.35), 0 12px 32px rgba(0, 0, 0, 0.45);
  --header-bg: rgba(15, 23, 42, 0.6);
  --content-bg: rgba(5, 10, 20, 0.3);
  /* 头部遮罩：保证面包屑与按钮可读（深色模式） */
  --header-overlay: linear-gradient(
    135deg,
    rgba(15, 23, 42, 0.75) 0%,
    rgba(15, 23, 42, 0.111) 100%
  );
  --logo-shadow: 0 4px 16px rgba(6, 182, 212, 0.3);
  --grid-color: rgba(6, 182, 212, 0.06);
  --scrollbar-thumb: rgba(6, 182, 212, 0.15);
  --scrollbar-thumb-hover: rgba(6, 182, 212, 0.25);

  /* 文字色彩 */
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-tertiary: #64748b;
  --text-accent: #22d3ee;
}

:root.light {
  --sider-bg: #ffffff;
  --sider-border: #e2e8f0;
  --header-bg: #ffffff;
  --content-bg: #f8fafc;
  --text-color: #1e293b;
  --logo-text: #1e293b;
  --menu-item-color: #475569;

  /* 毛玻璃侧栏（浅色）：白色半透明 + 12px 模糊（轻薄通透，文字清晰） */
  --sider-glass-bg: rgba(255, 255, 255, 0.1);
  --sider-glass-border: rgba(15, 23, 42, 0.05);
  --sider-shadow: 0 8px 32px rgba(15, 23, 42, 0.06);
  --sider-divider: rgba(15, 23, 42, 0.05);
  --menu-text: rgba(51, 65, 85, 0.92);
  --menu-text-active: #0f172a;
  --menu-hover-bg: rgba(15, 23, 42, 0.05);
  --menu-active-bg: rgba(59, 130, 246, 0.1);

  /* 科技感主题色 - 浅色 */
  --accent-primary: #0891b2;
  --accent-secondary: #7c3aed;
  --accent-tertiary: #2563eb;
  --accent-success: #059669;
  --accent-warning: #d97706;
  --accent-danger: #dc2626;
  --accent-gradient: linear-gradient(135deg, #0891b2 0%, #2563eb 50%, #7c3aed 100%);

  /* 科技感背景 - 浅色 */
  --app-bg: #f0f4f8;
  --card-bg: rgba(255, 255, 255, 0.85);
  --card-border: rgba(8, 145, 178, 0.1);
  /* 背景遮罩：浅色模式下底部更亮、顶部更透，从底部到顶部逐渐淡化 */
  /* --panel-overlay: linear-gradient(to top, rgba(240, 244, 248, 0.85) 0%, rgba(255, 255, 255, 0.15) 100%); */
  --card-shadow:
    0 0 0 1px rgba(8, 145, 178, 0.03), 0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.06);
  --card-shadow-hover:
    0 0 0 1px rgba(8, 145, 178, 0.06), 0 2px 4px rgba(0, 0, 0, 0.06), 0 8px 24px rgba(0, 0, 0, 0.08);
  --header-bg: rgba(255, 255, 255, 0.75);
  --content-bg: rgba(240, 244, 248, 0.5);
  /* 头部遮罩：保证面包屑与按钮可读（浅色模式） */
  --header-overlay: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.75) 0%,
    rgba(255, 255, 255, 0.5) 100%
  );
  --logo-shadow: 0 4px 12px rgba(8, 145, 178, 0.2);
  --grid-color: rgba(8, 145, 178, 0.04);
  --scrollbar-thumb: rgba(8, 145, 178, 0.12);
  --scrollbar-thumb-hover: rgba(8, 145, 178, 0.2);

  /* 文字色彩 */
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-tertiary: #94a3b8;
  --text-accent: #0891b2;
}
</style>
