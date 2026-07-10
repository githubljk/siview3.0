<template>
  <div class="sv-app-card-layout mosaic-bg">
    <!-- 精简顶部栏 -->
    <header class="sv-app-card-header">
      <!-- Logo 区域 -->
      <div class="sv-app-card-header-left">
        <div class="sv-app-card-logo">
          <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
            />
          </svg>
        </div>
        <span class="sv-app-card-logo-text">基座平台</span>
      </div>

      <!-- 系统管理入口 -->
      <div class="sv-app-card-header-right">
        <BranchSwitchButton />
        <UserDropdown />
        <SystemManageButton v-if="asyncRouteStore.hasRawMenus" />
      </div>
    </header>

    <!-- 内容区域 - 全屏展示，马赛克背景 -->
    <main class="sv-app-card-content mosaic-bg">
      <!-- 基座应用内容 -->
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup lang="ts">
/**
 * 应用卡片全屏布局组件
 *
 * 功能说明：
 * 1. 提供全屏布局用于应用卡片首页展示
 * 2. 精简顶部栏包含 Logo 和系统管理入口按钮
 * 3. 内容区域占满剩余高度，无侧边栏
 * 4. 支持深色/浅色主题切换
 *
 * @component AppCardLayout
 */

import { onMounted, watch } from 'vue'
import { useThemeStore } from '@/store/modules/theme'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import BranchSwitchButton from './components/BranchSwitchButton/index.vue'
import SystemManageButton from './components/SystemManageButton/index.vue'
import UserDropdown from './components/UserDropdown/index.vue'

// ============================================
// Store 和 Hook 实例
// ============================================

const themeStore = useThemeStore()
const asyncRouteStore = useAsyncRouteStoreWithOut()

// ============================================
// 生命周期
// ============================================

onMounted(() => {
  updateThemeClass()
})

watch(() => themeStore.isDark, updateThemeClass)

// ============================================
// 辅助方法
// ============================================

/**
 * 更新主题样式类
 * 根据 isDark 状态切换 CSS 变量
 */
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
.sv-app-card-layout {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
}

/**
 * 精简顶部栏样式
 */
.sv-app-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  padding: 0 16px;
  background: var(--sv-header-bg);
  border-bottom: 1px solid var(--sv-sider-border);
  flex-shrink: 0;
}

.sv-app-card-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sv-app-card-header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sv-app-card-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  color: white;
  flex-shrink: 0;
}

.sv-app-card-logo-text {
  font-size: 14px;
  font-weight: 600;
  color: var(--sv-logo-text);
  white-space: nowrap;
}

/**
 * 内容区域样式 - 占满剩余高度
 * 背景由 mosaic-bg 类处理
 */
.sv-app-card-content {
  flex: 1;
  overflow: auto;
}

/**
 * 路由切换动画
 */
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
/**
 * 全局 CSS 变量定义
 * 使用 --sv- 前缀避免与子应用样式冲突
 */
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
}
</style>
