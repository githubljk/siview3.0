<template>
  <div class="project-card-page">
    <!-- 3 个动态渐变光球 -->
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>

    <!-- 顶部导航栏 -->
    <header class="page-header">
      <div class="header-left">
        <div class="logo-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
            />
          </svg>
        </div>
        <h1 class="page-title">SiView</h1>
        <span class="page-subtitle">数据平台</span>
      </div>
      <div class="header-right">
        <!-- 跳转按钮：后端菜单有数据时才显示 -->
        <NButton v-if="hasMenuData" quaternary class="goto-btn" @click="handleGoToProject">
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              class="icon-svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
              />
            </svg>
          </template>
          项目管理
        </NButton>
        <!-- 跳转到基座主页（仅在 qiankun 环境且基座下发了钩子时显示） -->
        <NButton
          v-if="subAppInfoStore.hasGoToHomePage"
          quaternary
          circle
          @click="handleGoToHomePage"
        >
          <template #icon>
            <svg viewBox="0 0 24 24" fill="currentColor" class="icon-svg">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
          </template>
        </NButton>
        <!-- 主题切换 -->
        <NButton quaternary circle @click="toggleTheme">
          <template #icon>
            <svg v-if="isDark" viewBox="0 0 24 24" fill="currentColor" class="icon-svg">
              <path
                d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1z"
              />
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="currentColor" class="icon-svg">
              <path
                d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"
              />
            </svg>
          </template>
        </NButton>
        <!-- 个人头像 -->
        <UserDropdown />
      </div>
    </header>

    <!-- 搜索区域 -->
    <section class="search-section">
      <div class="search-box">
        <svg
          class="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          v-model="searchKeyword"
          type="text"
          class="search-input"
          placeholder="搜索项目名称..."
          @input="handleSearchInput"
          @keyup.enter="handleSearch"
        />
        <NButton
          v-if="searchKeyword"
          quaternary
          circle
          size="small"
          class="search-clear"
          @click="handleReset"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              class="icon-svg"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </template>
        </NButton>
      </div>
      <div class="search-stats">
        共 <strong>{{ total }}</strong> 个项目
      </div>
    </section>

    <!-- 项目卡片列表 -->
    <section class="card-section">
      <NSpin :show="loading">
        <div v-if="projectList.length > 0" class="card-grid">
          <ProjectCardItem
            v-for="(item, idx) in projectList"
            :key="item.id"
            :project="item"
            :index="idx"
            @click="handleCardClick"
          />
        </div>
        <div v-else-if="!loading" class="empty-state">
          <div class="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 00-2.15-1.588H6.911a2.25 2.25 0 00-2.15 1.588L2.35 13.177a2.25 2.25 0 00-.1.661z"
              />
            </svg>
          </div>
          <p class="empty-text">{{ searchKeyword ? '未找到匹配的项目' : '暂无项目数据' }}</p>
          <NButton v-if="searchKeyword" type="primary" @click="handleReset">清除搜索</NButton>
        </div>
      </NSpin>
    </section>

    <!-- 分页 -->
    <section v-if="total > pageSize" class="pagination-section">
      <NPagination
        v-model:page="pageNum"
        :page-size="pageSize"
        :page-count="pageCount"
        @update:page="handlePageChange"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { NButton, NSpin, NPagination } from 'naive-ui'
import { useRouter } from 'vue-router'
import ProjectCardItem from './components/ProjectCardItem.vue'
import { UserDropdown } from '@/layout/components/UserDropdown'
import { useProjectCard } from '@/hooks/project/useProjectCard'
import { useThemeStore } from '@/store/modules/theme'
import { useMicroAppRoute } from '@/hooks/micro-app/useMicroAppRoute'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'
import type { ProjectInfo } from '/#/type/project'

const router = useRouter()
const themeStore = useThemeStore()
const asyncRouteStore = useAsyncRouteStoreWithOut()
const subAppInfoStore = useSubAppInfoStoreWithOut()
const { buildFullPath } = useMicroAppRoute()

const isDark = computed(() => themeStore.isDark)
function toggleTheme() {
  themeStore.toggleTheme()
}

/** 跳转到基座主页（调用基座下发的钩子函数） */
function handleGoToHomePage() {
  const goToHomePage = subAppInfoStore.getGoToHomePage
  if (goToHomePage) {
    goToHomePage()
  } else {
    console.warn('[子应用] 未获取到跳转主页的钩子函数')
  }
}

/** 后端菜单是否有数据，控制跳转按钮的显示 */
const hasMenuData = computed(() => asyncRouteStore.getMenuTree.length > 0)

/**
 * 构建路由路径（去除应用前缀，使用相对路径）
 * 路由 base 已包含 /${baseAppKey}/${appKey}，push 时只需相对路径
 */
function buildRoutePath(childPath: string): string {
  const fullPath = buildFullPath(childPath)
  return subAppInfoStore.stripPathPrefix(fullPath)
}

/** 跳转到项目管理页面 */
function handleGoToProject() {
  router.push(buildRoutePath('/project/project'))
}

const {
  loading,
  projectList,
  total,
  pageNum,
  pageSize,
  searchKeyword,
  pageCount,
  loadData,
  handleSearch,
  handleSearchInput,
  handleReset,
  handlePageChange,
} = useProjectCard()

function handleCardClick(project: ProjectInfo) {
  console.log(project)
  router.push(buildRoutePath('/project/project'))
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
/* ========= Google Fonts ========= */
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap');

/* ========= 页面基础 ========= */
.project-card-page {
  min-height: 100vh;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow-x: hidden;
}

/* ========= 动态渐变光球 ========= */
.orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
  z-index: 0;
}
.orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.08), transparent 70%);
  top: -10%;
  right: -5%;
  animation: orbFloat1 18s ease-in-out infinite;
}
.orb-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.06), transparent 70%);
  bottom: 10%;
  left: -8%;
  animation: orbFloat2 22s ease-in-out infinite;
}
.orb-3 {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.05), transparent 70%);
  top: 40%;
  left: 50%;
  animation: orbFloat3 25s ease-in-out infinite;
}
@keyframes orbFloat1 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(-80px, 60px) scale(1.1);
  }
  66% {
    transform: translate(40px, -40px) scale(0.9);
  }
}
@keyframes orbFloat2 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(60px, -50px) scale(1.15);
  }
  66% {
    transform: translate(-30px, 70px) scale(0.85);
  }
}
@keyframes orbFloat3 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-100px, -60px) scale(1.2);
  }
}

/* ========= 顶部导航 ========= */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 32px;
  background: transparent;
  position: sticky;
  top: 0;
  z-index: 20;
}
.page-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 5%;
  right: 5%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.06), transparent);
}
.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.logo-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.2);
}
.logo-mark svg {
  width: 20px;
  height: 20px;
}

.page-title {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  font-family: 'Orbitron', sans-serif;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 3px;
}
.page-subtitle {
  font-size: 13px;
  font-family: 'Noto Sans SC', sans-serif;
  color: #6b7280;
  letter-spacing: 2px;
  font-weight: 400;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.icon-svg {
  width: 18px;
  height: 18px;
}

/* 跳转按钮 */
.goto-btn {
  font-size: 13px;
  color: #4b5563;
  border-radius: 8px;
}
.goto-btn:hover {
  color: #4f46e5;
}

/* ========= 搜索区域 ========= */
.search-section {
  padding: 28px 32px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  position: relative;
  z-index: 10;
}
.search-box {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  max-width: 420px;
}
.search-icon {
  position: absolute;
  left: 16px;
  width: 16px;
  height: 16px;
  color: #9ca3af;
  pointer-events: none;
  transition: color 0.2s ease;
}
.search-input {
  width: 100%;
  height: 46px;
  padding: 0 40px 0 44px;
  font-size: 14px;
  font-family: 'Noto Sans SC', sans-serif;
  color: #1f2937;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.search-input::placeholder {
  color: #9ca3af;
}
.search-input:hover {
  border-color: #d1d5db;
}
.search-input:focus {
  border-color: #a5b4fc;
  box-shadow: 0 0 0 3px rgba(165, 180, 252, 0.15);
}
.search-box:focus-within .search-icon {
  color: #6366f1;
}
.search-clear {
  position: absolute;
  right: 6px;
}
.search-stats {
  font-size: 13px;
  font-family: 'Noto Sans SC', sans-serif;
  color: #6b7280;
  font-weight: 400;
}
.search-stats strong {
  color: #4f46e5;
  font-weight: 600;
}

/* ========= 卡片区域 ========= */
.card-section {
  flex: 1;
  padding: 24px 32px;
  position: relative;
  z-index: 10;
}
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

/* ========= 空状态 ========= */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  gap: 16px;
}
.empty-icon {
  width: 80px;
  height: 80px;
  color: #d1d5db;
}
.empty-icon svg {
  width: 100%;
  height: 100%;
}
.empty-text {
  margin: 0;
  font-size: 15px;
  font-family: 'Noto Sans SC', sans-serif;
  color: #9ca3af;
}

/* ========= 分页 ========= */
.pagination-section {
  display: flex;
  justify-content: center;
  padding: 0 32px 32px;
  position: relative;
  z-index: 10;
}

/* ========= 响应式 ========= */
@media (max-width: 768px) {
  .page-header {
    padding: 12px 16px;
  }
  .search-section {
    padding: 16px 16px 0;
    flex-direction: column;
    align-items: stretch;
  }
  .search-box {
    max-width: none;
  }
  .card-section {
    padding: 16px;
  }
  .card-grid {
    grid-template-columns: 1fr;
  }
  .pagination-section {
    padding: 0 16px 24px;
  }
  .page-subtitle {
    display: none;
  }
}
</style>
