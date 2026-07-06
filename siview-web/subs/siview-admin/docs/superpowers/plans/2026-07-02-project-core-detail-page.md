# 项目详情页（project-core）实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将 `project-core/index.vue` 从骨架页改造为完整的项目详情页，包含 Hero 预览图、浮动 Header、侧栏菜单和有界视差滚动。

**Architecture:** 自包含页面（`index.vue` 编排）+ 提取组件（`ProjectHero`、`ProjectCoreSidebar`）+ `useProjectCore` hook 拉取详情/预览图 + `project-core` store 管理状态 + `useBoundedParallax` hook 管理有界滚动。复用 `asyncRouteStore` 菜单数据，按 `project-core` 前缀过滤。

**Tech Stack:** Vue 3 (script setup)、TypeScript、Naive UI (NLayout/NLayoutSider/NMenu/NButton/NSpin)、Pinia、Vue Router 4、qiankun 微前端。

## Global Constraints

- 不硬编码：路径前缀用 `PROJECT_CORE_MENU_PREFIX = 'project-core'`，高度用 `PROJECT_CORE_HERO_HEIGHT = 400`
- API 已存在：`getProjectInfoDetail(sign)` 返回 `{ data: ProjectInfo }`，`getProjectPreviewImage(sign)` 返回 `Blob | null`
- 路由 `ProjectCoreRoute`（name: `PROJECT_CORE_ROOT_ROUTE_NAME = 'project-core-route-root'`）已动态填充 children，无需改动路由
- objectURL 必须在页面离开时 `URL.revokeObjectURL` 清理
- store `persist: false`（与 asyncRouteStore 一致）
- 遵循现有代码风格：`<script setup lang="ts">`、ref/computed 自动导入、`defineStore` options 风格
- 菜单过滤模式与 `BaseLayout` 的 `project-admin` 过滤对称（`menu.path.startsWith('project-core')`）
- `stripPathPrefix` 复用 `subAppInfoStore.stripPathPrefix` 或本地实现（与 BaseLayout 一致）

## File Structure

```
src/enums/project/project-core-enums.ts          # 新增：project-core 常量
src/enums/index.ts                                # 修改：导出新枚举
src/store/modules/project-core.ts                 # 修改：填充项目详情状态
src/hooks/project/useProjectCore.ts               # 新增：拉取详情+预览图
src/hooks/useBoundedParallax.ts                   # 新增：有界视差滚动
src/views/project-core/index.vue                  # 修改：编排器
src/views/project-core/components/ProjectHero.vue # 新增：Hero Banner + 浮动 Header
src/views/project-core/components/ProjectCoreSidebar.vue  # 新增：侧栏菜单
```

---

### Task 1: project-core 枚举与常量

**Files:**
- Create: `src/enums/project/project-core-enums.ts`
- Modify: `src/enums/index.ts:16`（在 `project-card-enums` 后追加导出）

**Interfaces:**
- Produces: `PROJECT_CORE_MENU_PREFIX = 'project-core'`、`PROJECT_CORE_HERO_HEIGHT = 400`、`PROJECT_CORE_HERO_FADE_DURATION = 300`

- [ ] **Step 1: 创建枚举文件**

Create `src/enums/project/project-core-enums.ts`:

```ts
/** 项目详情页菜单路径前缀（与 BaseLayout 的 'project-admin' 前缀对称） */
export const PROJECT_CORE_MENU_PREFIX = 'project-core'

/** Hero Banner 高度（px） */
export const PROJECT_CORE_HERO_HEIGHT = 400

/** Hero 淡入淡出过渡时长（ms） */
export const PROJECT_CORE_HERO_FADE_DURATION = 300
```

- [ ] **Step 2: 在 enums/index.ts 追加导出**

Modify `src/enums/index.ts` — 在第 16 行 `export * from './project/project-card-enums'` 后追加:

```ts
export * from './project/project-core-enums'
```

- [ ] **Step 3: Commit**

```bash
git add src/enums/project/project-core-enums.ts src/enums/index.ts
git commit -m "feat: add project-core enums and constants"
```

---

### Task 2: project-core store

**Files:**
- Modify: `src/store/modules/project-core.ts`（当前为空文件）

**Interfaces:**
- Produces: `useProjectCoreStore`、`useProjectCoreStoreWithOut`、`ProjectCoreState` 接口
- State: `sign: string`、`detail: ProjectInfo | null`、`heroUrl: string`、`loading: boolean`、`error: string`
- Actions: `setDetail(detail)`、`setHeroUrl(url)`、`setLoading(v)`、`setError(v)`、`clearHeroUrl()`、`reset()`

- [ ] **Step 1: 填充 store**

Replace contents of `src/store/modules/project-core.ts` with:

```ts
import type { ProjectInfo } from '/#/type/project'
import { defineStore } from 'pinia'

export interface ProjectCoreState {
  /** 当前项目标识 */
  sign: string
  /** 项目详情数据 */
  detail: ProjectInfo | null
  /** Hero 预览图 objectURL */
  heroUrl: string
  /** 加载中 */
  loading: boolean
  /** 错误信息 */
  error: string
}

export const useProjectCoreStore = defineStore({
  id: 'project-core',
  persist: false,
  state: (): ProjectCoreState => ({
    sign: '',
    detail: null,
    heroUrl: '',
    loading: false,
    error: '',
  }),
  actions: {
    setSign(sign: string) {
      this.sign = sign
    },
    setDetail(detail: ProjectInfo | null) {
      this.detail = detail
    },
    setHeroUrl(url: string) {
      this.heroUrl = url
    },
    setLoading(loading: boolean) {
      this.loading = loading
    },
    setError(error: string) {
      this.error = error
    },
    /** 清理旧的 objectURL，避免内存泄漏 */
    clearHeroUrl() {
      if (this.heroUrl) {
        URL.revokeObjectURL(this.heroUrl)
        this.heroUrl = ''
      }
    },
    /** 重置全部状态（离开页面时调用） */
    reset() {
      this.clearHeroUrl()
      this.sign = ''
      this.detail = null
      this.loading = false
      this.error = ''
    },
  },
})

/** 在 setup 外使用（需 pinia 已初始化） */
export function useProjectCoreStoreWithOut() {
  const pinia = (window as any).__PINIA__
  if (!pinia) {
    throw new Error('Pinia store not initialized. Make sure setupStore is called before using store outside setup.')
  }
  return useProjectCoreStore(pinia)
}
```

- [ ] **Step 2: Commit**

```bash
git add src/store/modules/project-core.ts
git commit -m "feat: implement project-core store for detail page state"
```

---

### Task 3: useProjectCore hook

**Files:**
- Create: `src/hooks/project/useProjectCore.ts`

**Interfaces:**
- Consumes: `getProjectInfoDetail(sign): Promise<{ data: ProjectInfo }>`、`getProjectPreviewImage(sign): Promise<Blob | null>`、`useProjectCoreStoreWithOut`
- Produces: `useProjectCore()` → `{ projectDetail, heroUrl, loading, error, loadDetail(sign), resetState() }`

- [ ] **Step 1: 创建 hook**

Create `src/hooks/project/useProjectCore.ts`:

```ts
import { getProjectInfoDetail, getProjectPreviewImage } from '@/api/project/project-info'
import { useProjectCoreStoreWithOut } from '@/store/modules/project-core'
import type { ProjectInfo } from '/#/type/project'

/**
 * 项目详情页 Hook
 * 负责拉取项目详情和 Hero 预览图，状态写入 project-core store
 */
export function useProjectCore() {
  const store = useProjectCoreStoreWithOut()

  /** 响应式引用，绑定 store 状态 */
  const projectDetail = computed(() => store.detail)
  const heroUrl = computed(() => store.heroUrl)
  const loading = computed(() => store.loading)
  const error = computed(() => store.error)

  /** 拉取项目详情 */
  async function loadDetail(sign: string) {
    if (!sign) {
      store.setError('项目标识缺失')
      return
    }
    store.setSign(sign)
    store.setLoading(true)
    store.setError('')

    try {
      const { data } = await getProjectInfoDetail(sign)
      store.setDetail(data || null)
    } catch (err) {
      console.error('[useProjectCore] 加载项目详情失败:', err)
      store.setError('加载项目详情失败')
      store.setDetail(null)
    } finally {
      store.setLoading(false)
    }

    // 详情拉取后并行拉取 Hero 预览图（不阻塞详情展示）
    loadHeroImage(sign)
  }

  /** 拉取 Hero 预览图并转为 objectURL */
  async function loadHeroImage(sign: string) {
    store.clearHeroUrl()
    try {
      const blob = await getProjectPreviewImage(sign)
      if (blob && blob.size > 0) {
        store.setHeroUrl(URL.createObjectURL(blob))
      }
    } catch (err) {
      console.error('[useProjectCore] 加载预览图失败:', err)
      // 预览图失败不阻塞页面，heroUrl 为空时显示兜底背景
    }
  }

  /** 重置状态（离开页面时调用） */
  function resetState() {
    store.reset()
  }

  return {
    projectDetail,
    heroUrl,
    loading,
    error,
    loadDetail,
    resetState,
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/project/useProjectCore.ts
git commit -m "feat: add useProjectCore hook for detail and hero image loading"
```

---

### Task 4: useBoundedParallax hook

**Files:**
- Create: `src/hooks/useBoundedParallax.ts`

**Interfaces:**
- Produces: `useBoundedParallax(heroHeight = 400)` → `{ scrollProgress, heroOpacity, contentScrollLocked, onWheel, onTouchMove }`
- `scrollProgress: Ref<number>` (0–1)
- `heroOpacity: ComputedRef<number>` (= `1 - scrollProgress`)
- `contentScrollLocked: ComputedRef<boolean>` (progress < 1 时为 true)
- `onWheel(e: WheelEvent): void`
- `onTouchMove(e: TouchEvent, contentEl?: HTMLElement): void`

- [ ] **Step 1: 创建 hook**

Create `src/hooks/useBoundedParallax.ts`:

```ts
import { ref, computed } from 'vue'

/**
 * 有界视差滚动 Hook
 *
 * 行为：
 * - scrollProgress 0→1：Hero 从完全可见到完全隐藏
 * - progress < 1 时内容区锁定滚动（contentScrollLocked = true）
 * - progress === 1（Hero 隐藏）时内容区可内部滚动
 * - 到达边界时 preventDefault 阻止穿透
 *
 * @param heroHeight Hero 高度（px），默认 400
 */
export function useBoundedParallax(heroHeight = 400) {
  /** 0 = Hero 完全可见，1 = Hero 完全隐藏 */
  const scrollProgress = ref(0)

  /** Hero 透明度（1 - progress） */
  const heroOpacity = computed(() => 1 - scrollProgress.value)

  /** 内容区是否锁定滚动（progress < 1 时锁定） */
  const contentScrollLocked = computed(() => scrollProgress.value < 1)

  /** 单步滚动量（progress 增减幅度） */
  const SCROLL_STEP = 0.08

  /**
   * 滚轮事件处理
   * @param contentEl 内容区 DOM（用于判断是否在内容区内部滚动）
   */
  function onWheel(e: WheelEvent, contentEl?: HTMLElement | null) {
    const deltaY = e.deltaY
    // 向下滚动（deltaY > 0）
    if (deltaY > 0) {
      // Hero 未完全隐藏 → 继续 fade out
      if (scrollProgress.value < 1) {
        e.preventDefault()
        scrollProgress.value = Math.min(1, scrollProgress.value + SCROLL_STEP)
        return
      }
      // Hero 已隐藏：内容区内部滚动，到顶时放行让 Hero fade in
      if (contentEl && contentEl.scrollTop > 0) {
        // 内容区未到顶，正常滚动
        return
      }
      // 内容区到顶，继续向下 → 不阻止（progress 已是 1，无需变化）
      return
    }
    // 向上滚动（deltaY < 0）
    if (deltaY < 0) {
      // 内容区未到顶 → 正常内部滚动
      if (contentEl && contentEl.scrollTop > 0) {
        return
      }
      // 内容区到顶且 Hero 未完全显示 → fade in Hero
      if (scrollProgress.value > 0) {
        e.preventDefault()
        scrollProgress.value = Math.max(0, scrollProgress.value - SCROLL_STEP)
        return
      }
      // Hero 完全显示，继续向上 → 上边界锁定
      e.preventDefault()
    }
  }

  /**
   * 触摸移动事件处理（移动端，逻辑与 onWheel 对称）
   * @param deltaY 触摸 Y 方向位移
   * @param contentEl 内容区 DOM
   */
  function onTouchMove(deltaY: number, contentEl?: HTMLElement | null) {
    if (deltaY > 0) {
      // 向下滑动 = 向上滚动 = fade in
      if (scrollProgress.value > 0 && (!contentEl || contentEl.scrollTop <= 0)) {
        scrollProgress.value = Math.max(0, scrollProgress.value - SCROLL_STEP)
      }
    } else if (deltaY < 0) {
      // 向上滑动 = 向下滚动 = fade out
      if (scrollProgress.value < 1) {
        scrollProgress.value = Math.min(1, scrollProgress.value + SCROLL_STEP)
      }
    }
  }

  return {
    scrollProgress,
    heroOpacity,
    contentScrollLocked,
    onWheel,
    onTouchMove,
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useBoundedParallax.ts
git commit -m "feat: add useBoundedParallax hook for bounded scroll interaction"
```

---

### Task 5: ProjectHero 组件

**Files:**
- Create: `src/views/project-core/components/ProjectHero.vue`

**Interfaces:**
- Consumes: `useThemeStore`、`useAsyncRouteStoreWithOut`、`useSubAppInfoStoreWithOut`、`UserDropdown`、`PROJECT_ADMIN_ROOT_ROUTE_NAME`
- Props: `heroUrl: string`、`opacity: number`（0–1）、`loading: boolean`

- [ ] **Step 1: 创建 ProjectHero 组件**

Create `src/views/project-core/components/ProjectHero.vue`:

```vue
<template>
  <div class="project-hero" :style="heroStyle">
    <!-- 预览图背景层 -->
    <div v-if="heroUrl" class="hero-bg" :style="{ backgroundImage: `url(${heroUrl})` }"></div>
    <!-- 无预览图时的渐变兜底背景 -->
    <div v-else class="hero-bg-fallback"></div>

    <!-- 暗色遮罩（保证 Header 文字可读） -->
    <div class="hero-overlay"></div>

    <!-- 浮动 Header -->
    <header class="hero-header">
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
        <!-- 跳转到项目管理 -->
        <NButton v-if="hasMenuData" quaternary class="goto-btn" @click="handleGoToProjectAdmin">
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
        <!-- 跳转到基座主页 -->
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

    <!-- 加载中 -->
    <div v-if="loading" class="hero-loading">
      <NSpin size="large" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { NButton, NSpin } from 'naive-ui'
import { useRouter } from 'vue-router'
import { UserDropdown } from '@/layout/components/UserDropdown'
import { useThemeStore } from '@/store/modules/theme'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'
import { PROJECT_ADMIN_ROOT_ROUTE_NAME } from '@/router/constant'
import { PROJECT_CORE_HERO_HEIGHT } from '@/enums'

interface Props {
  /** Hero 预览图 objectURL，为空时显示兜底背景 */
  heroUrl: string
  /** Hero 透明度（0–1），由父组件的滚动进度控制 */
  opacity: number
  /** 是否加载中 */
  loading: boolean
}

const props = defineProps<Props>()

const router = useRouter()
const themeStore = useThemeStore()
const asyncRouteStore = useAsyncRouteStoreWithOut()
const subAppInfoStore = useSubAppInfoStoreWithOut()

const isDark = computed(() => themeStore.isDark)
function toggleTheme() {
  themeStore.toggleTheme()
}

/** 后端菜单是否有数据，控制跳转按钮的显示 */
const hasMenuData = computed(() => asyncRouteStore.hasRawMenus)

/** Hero 容器样式：高度固定，透明度由滚动进度控制 */
const heroStyle = computed(() => ({
  height: `${PROJECT_CORE_HERO_HEIGHT}px`,
  opacity: props.opacity,
}))

/** 跳转到项目管理页面 */
function handleGoToProjectAdmin() {
  router.push({ name: PROJECT_ADMIN_ROOT_ROUTE_NAME })
}

/** 跳转到基座主页（调用基座下发的钩子函数） */
function handleGoToHomePage() {
  const goToHomePage = subAppInfoStore.getGoToHomePage
  if (goToHomePage) {
    goToHomePage()
  } else {
    console.warn('[ProjectHero] 未获取到跳转主页的钩子函数')
  }
}
</script>

<style scoped>
.project-hero {
  position: relative;
  width: 100%;
  overflow: hidden;
  flex-shrink: 0;
  transition: opacity 0.1s ease-out;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
}

.hero-bg-fallback {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.3) 0%,
    rgba(0, 0, 0, 0.1) 50%,
    rgba(0, 0, 0, 0.4) 100%
  );
}

.hero-header {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 32px;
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
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: white;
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
  color: white;
  letter-spacing: 3px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.page-subtitle {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  letter-spacing: 2px;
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

.goto-btn {
  color: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
}

.goto-btn:hover {
  color: white;
  background: rgba(255, 255, 255, 0.15);
}

.hero-loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5;
}
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/views/project-core/components/ProjectHero.vue
git commit -m "feat: add ProjectHero component with floating header and preview image"
```

---

### Task 6: ProjectCoreSidebar 组件

**Files:**
- Create: `src/views/project-core/components/ProjectCoreSidebar.vue`

**Interfaces:**
- Consumes: `useAsyncRouteStoreWithOut`、`useSubAppInfoStoreWithOut`、`useRouter`/`useRoute`、`PROJECT_CORE_MENU_PREFIX`
- 复用 `BaseLayout` 的 `transformMenusToOptions` + `stripPathPrefix` + `findParentMenus` 逻辑

- [ ] **Step 1: 创建侧栏组件**

Create `src/views/project-core/components/ProjectCoreSidebar.vue`:

```vue
<template>
  <div class="project-core-sidebar">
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
  </div>
</template>

<script setup lang="ts">
import { NMenu } from 'naive-ui'
import { useRouter, useRoute } from 'vue-router'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'
import { PROJECT_CORE_MENU_PREFIX } from '@/enums'

interface Props {
  /** 是否折叠 */
  collapsed?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false,
})

const router = useRouter()
const route = useRoute()
const asyncRouteStore = useAsyncRouteStoreWithOut()
const subAppInfoStore = useSubAppInfoStoreWithOut()

const collapsed = ref(props.collapsed)

/** 路径前缀（用于剥离 fullPath 得到本地路径） */
const pathPrefix = computed(() => subAppInfoStore.getPathPrefix)

/** 剥离路径前缀，将 fullPath 转换为本地路径 */
function stripPathPrefix(fullPath: string): string {
  const prefix = pathPrefix.value
  if (fullPath.startsWith(prefix)) {
    return fullPath.slice(prefix.length) || '/'
  }
  return fullPath
}

/** 当前激活的菜单 key */
const activeKey = computed(() => route.path)

/** 当前展开的子菜单 keys */
const expandedKeys = ref<string[]>([])

/** 递归转换菜单树为 NMenu MenuOption 格式 */
function transformMenusToOptions(menus: any[]): any[] {
  return menus
    .filter(menu => menu.visible === 0)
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

/** 菜单选项：只显示 project-core 前缀的菜单 */
const menuOptions = computed(() => {
  const menuTree = asyncRouteStore.getMenuTree || []
  const projectCoreMenu = menuTree.filter(menu => menu.path.startsWith(PROJECT_CORE_MENU_PREFIX))
  return transformMenusToOptions(projectCoreMenu)
})

/** 菜单点击处理 */
function handleMenuSelect(key: string) {
  if (key.startsWith('http://') || key.startsWith('https://')) {
    window.open(key, '_blank')
  } else {
    router.push(key)
  }
}

/** 查找当前路径的所有父菜单 */
function findParentMenus(path: string, menus: any[], parents: any[] = []): any[] {
  for (const menu of menus) {
    const menuPath = stripPathPrefix(menu.fullPath || menu.path || '')
    if (menuPath === path) {
      return parents
    }
    if (menu.children?.length) {
      const found = findParentMenus(path, menu.children, [...parents, menu])
      if (
        found.length > 0 ||
        menu.children.some(child => {
          const childPath = stripPathPrefix(child.fullPath || child.path || '')
          return childPath === path
        })
      ) {
        return [...parents, menu]
      }
    }
  }
  return []
}

/** 监听路由变化，更新展开的菜单 */
watch(
  () => route.path,
  path => {
    const menuTree = asyncRouteStore.getMenuTree || []
    const parentMenus = findParentMenus(path, menuTree)
    expandedKeys.value = parentMenus.map(menu => {
      return stripPathPrefix(menu.fullPath || menu.path || menu.menuName)
    })
  },
  { immediate: true }
)
</script>

<style scoped>
.project-core-sidebar {
  height: 100%;
  overflow-y: auto;
}

.project-core-sidebar::-webkit-scrollbar {
  width: 6px;
}

.project-core-sidebar::-webkit-scrollbar-track {
  background: transparent;
}

.project-core-sidebar::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb);
  border-radius: 3px;
}
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/views/project-core/components/ProjectCoreSidebar.vue
git commit -m "feat: add ProjectCoreSidebar component with menu filtering"
```

---

### Task 7: 重写 index.vue 编排器

**Files:**
- Modify: `src/views/project-core/index.vue`（完全重写）

**Interfaces:**
- Consumes: `useProjectCore`、`useBoundedParallax`、`ProjectHero`、`ProjectCoreSidebar`、`ProjectCardRoute`/`PROJECT_CARD_ROOT_ROUTE_NAME`
- 组合所有 Task 1–6 的产出

- [ ] **Step 1: 重写 index.vue**

Replace the entire contents of `src/views/project-core/index.vue` with:

```vue
<template>
  <div class="project-core-page" @wheel="onWheel">
    <!-- Hero Banner 区域 -->
    <ProjectHero
      :hero-url="heroUrl"
      :opacity="heroOpacity"
      :loading="loading"
    />

    <!-- 错误状态：sign 缺失或加载失败 -->
    <div v-if="error" class="error-state">
      <p class="error-text">{{ error }}</p>
      <NButton type="primary" @click="goBackToCard">返回项目卡片</NButton>
    </div>

    <!-- 正常内容区：侧栏 + 路由内容 -->
    <div v-else class="content-wrapper" :style="contentWrapperStyle">
      <aside class="sidebar-container">
        <ProjectCoreSidebar />
      </aside>
      <main
        ref="contentRef"
        class="main-content"
        :class="{ 'is-locked': contentScrollLocked }"
      >
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NButton } from 'naive-ui'
import { useRoute, useRouter } from 'vue-router'
import ProjectHero from './components/ProjectHero.vue'
import ProjectCoreSidebar from './components/ProjectCoreSidebar.vue'
import { useProjectCore } from '@/hooks/project/useProjectCore'
import { useBoundedParallax } from '@/hooks/useBoundedParallax'
import { PROJECT_CORE_HERO_HEIGHT } from '@/enums'
import { PROJECT_CARD_ROOT_ROUTE_NAME } from '@/router/constant'

const route = useRoute()
const router = useRouter()
const { heroUrl, loading, error, loadDetail, resetState } = useProjectCore()

const {
  scrollProgress,
  heroOpacity,
  contentScrollLocked,
  onWheel: parallaxOnWheel,
} = useBoundedParallax(PROJECT_CORE_HERO_HEIGHT)

const contentRef = ref<HTMLElement>()

/** 内容区位移：随 scrollProgress 上移 Hero 高度 */
const contentWrapperStyle = computed(() => ({
  transform: `translateY(-${scrollProgress.value * PROJECT_CORE_HERO_HEIGHT}px)`,
}))

/** 包装滚轮事件，传入内容区 DOM */
function onWheel(e: WheelEvent) {
  parallaxOnWheel(e, contentRef.value)
}

/** 返回项目卡片页 */
function goBackToCard() {
  router.push({ name: PROJECT_CARD_ROOT_ROUTE_NAME })
}

/** sign 变化时重新加载详情 */
watch(
  () => route.query.sign as string,
  (sign) => {
    if (sign) {
      loadDetail(sign)
    } else {
      // sign 缺失，返回项目卡片
      goBackToCard()
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  resetState()
})
</script>

<style scoped>
.project-core-page {
  height: 100vh;
  overflow: hidden;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
  position: relative;
}

.content-wrapper {
  flex: 1;
  display: flex;
  overflow: hidden;
  transition: transform 0.1s ease-out;
}

.sidebar-container {
  width: 220px;
  flex-shrink: 0;
  background: var(--card-bg, #ffffff);
  border-right: 1px solid var(--card-border, #e5e7eb);
  overflow-y: auto;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: var(--content-bg, #f8fafc);
}

.main-content.is-locked {
  overflow-y: hidden;
}

.error-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 80px 20px;
}

.error-text {
  margin: 0;
  font-size: 15px;
  color: #6b7280;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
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
```

- [ ] **Step 2: Commit**

```bash
git add src/views/project-core/index.vue
git commit -m "feat: rewrite project-core index page with hero, sidebar and bounded parallax"
```

---

### Task 8: 验证与集成检查

**Files:**
- 验证：`src/enums/index.ts`、`src/router/index.ts`、`src/router/constant.ts` 无需改动

- [ ] **Step 1: 验证枚举导出**

Run: `grep -n "project-core-enums" src/enums/index.ts`
Expected: 输出一行 `export * from './project/project-core-enums'`

- [ ] **Step 2: 验证 store 文件非空**

Run: `wc -l src/store/modules/project-core.ts`
Expected: 输出行数 > 60

- [ ] **Step 3: 验证 hook 文件存在**

Run: `ls -la src/hooks/project/useProjectCore.ts src/hooks/useBoundedParallax.ts`
Expected: 两个文件都存在

- [ ] **Step 4: 验证组件文件存在**

Run: `ls -la src/views/project-core/components/ProjectHero.vue src/views/project-core/components/ProjectCoreSidebar.vue`
Expected: 两个文件都存在

- [ ] **Step 5: 验证 index.vue 引用完整**

Run: `grep -n "ProjectHero\|ProjectCoreSidebar\|useProjectCore\|useBoundedParallax" src/views/project-core/index.vue`
Expected: 四个引用都存在

- [ ] **Step 6: Commit（如有 lint 修复）**

仅在前面步骤有 lint 修复时执行：

```bash
git add -A
git commit -m "chore: fix lint issues from integration check"
```

---

## Self-Review

**1. Spec coverage:**
- ✅ 400px Hero 预览图 → Task 5 (ProjectHero) + Task 7 (index.vue)
- ✅ 无预览图不设置背景 → Task 5 (hero-bg-fallback 兜底)
- ✅ 有界视差滚动（向下淡出锁定、向上淡入锁定）→ Task 4 (useBoundedParallax) + Task 7
- ✅ 左侧菜单栏从 asyncRouteStore.getMenuTree → Task 6 (ProjectCoreSidebar)
- ✅ 右侧菜单对应路由页面 → Task 7 (router-view)
- ✅ getProjectInfoDetail 根据 sign 获取详情 → Task 3 (useProjectCore)
- ✅ 枚举/常量不硬编码 → Task 1 (project-core-enums)
- ✅ store/hook/组件分层 → Task 2/3/5/6
- ✅ objectURL 清理 → Task 2 (clearHeroUrl/reset) + Task 3 (loadHeroImage 清理旧 URL) + Task 7 (onBeforeUnmount resetState)

**2. Placeholder scan:** 无 TBD/TODO，所有步骤含完整代码。

**3. Type consistency:**
- `useProjectCore()` 返回 `{ heroUrl, loading, error, loadDetail, resetState }` — Task 7 使用一致
- `useBoundedParallax()` 返回 `{ scrollProgress, heroOpacity, contentScrollLocked, onWheel, onTouchMove }` — Task 7 使用一致
- `ProjectHero` Props `{ heroUrl, opacity, loading }` — Task 7 传入一致
- `PROJECT_CORE_HERO_HEIGHT` 在 Task 1 定义，Task 5 和 Task 7 引用一致
- `PROJECT_ADMIN_ROOT_ROUTE_NAME` / `PROJECT_CARD_ROOT_ROUTE_NAME` 在 `router/constant.ts` 已定义
