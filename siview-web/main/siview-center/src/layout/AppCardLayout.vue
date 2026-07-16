<template>
  <div class="sv-app-card-layout">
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
        <SystemManageButton v-if="asyncRouteStore.hasRawMenus" />
        <UserDropdown />
      </div>
    </header>

    <!-- 内容区域 - 全屏展示，点阵网格背景 -->
    <main class="sv-app-card-content">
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

import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import BranchSwitchButton from './components/BranchSwitchButton/index.vue'
import SystemManageButton from './components/SystemManageButton/index.vue'
import UserDropdown from './components/UserDropdown/index.vue'

// ============================================
// Store 和 Hook 实例
// ============================================

const asyncRouteStore = useAsyncRouteStoreWithOut()
</script>

<style scoped>
.sv-app-card-layout {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background-color: var(--sv-content-bg, #0f172a);
  position: relative;
}

/**
 * 极简点阵网格背景（Dot Grid）
 * 轻拟物化：浅色模式柔和深灰圆点；深色模式微亮圆点
 */
.sv-app-card-layout::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: radial-gradient(
    circle,
    var(--sv-dot-color, rgba(100, 116, 139, 0.3)) 1px,
    transparent 1px
  );
  background-size: 24px 24px;
  pointer-events: none;
  z-index: 0;
}

/* 深色模式点阵：略亮的圆点 */
:root:not(.light) .sv-app-card-layout::before {
  background-image: radial-gradient(circle, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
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
  background: rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
  position: relative;
  z-index: 1;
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
 */
.sv-app-card-content {
  flex: 1;
  overflow: auto;
  position: relative;
  z-index: 1;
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
