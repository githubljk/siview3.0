<template>
  <div class="app-card-container">
    <NSpin :show="loading">
      <div
        v-if="cardList.length > 0"
        class="carousel-wrapper"
        @mouseenter="pauseAutoPlay"
        @mouseleave="resumeAutoPlay"
      >
        <!-- 卡片轨道 -->
        <div class="carousel-track">
          <div
            v-for="(item, index) in cardList"
            :key="item.branchId"
            class="carousel-item"
            :class="{
              'carousel-item-active': index === activeIndex,
              'carousel-item-enter': isEntering,
            }"
            :style="getItemStyle(index)"
            @click="handleCardClick(item, index)"
            @mousemove="handleTilt($event, index)"
            @mouseleave="resetTilt(index)"
          >
            <div class="card-inner" :style="getTiltStyle(index)">
              <!-- 预览图背景层 -->
              <div
                v-if="cardPreviewUrl(item)"
                class="card-preview-bg"
                :style="{ backgroundImage: `url(${cardPreviewUrl(item)})` }"
              >
                <div class="card-preview-mask" />
              </div>

              <!-- 图标 -->
              <div class="card-icon">
                <NIcon size="28"><AppstoreOutlined /></NIcon>
              </div>

              <!-- 主标题 -->
              <div class="card-title">{{ item.appName }}</div>

              <!-- 应用标识 -->
              <div class="card-appkey">{{ item.appKey }}</div>

              <!-- 副标题 -->
              <div class="card-subtitle">{{ item.branchName || item.branchId }}</div>

              <!-- 标签 -->
              <div class="card-tags">
                <span
                  class="tag"
                  :class="item.isMain === AppBranchTypeEnum.MAIN ? 'tag-green' : 'tag-gray'"
                >
                  {{ item.isMain === AppBranchTypeEnum.MAIN ? '主分支' : '普通分支' }}
                </span>
                <span v-if="item.framework" class="tag tag-blue">{{ item.framework }}</span>
                <span v-if="item.language" class="tag tag-blue">{{ item.language }}</span>
              </div>

              <!-- 入口地址 -->
              <div class="card-url" :title="item.url">{{ item.url }}</div>

              <!-- 辅助信息 -->
              <div class="card-footer">
                <span v-if="item.updateTime">{{ formatTime(item.updateTime) }}</span>
                <span v-else-if="item.createTime">{{ formatTime(item.createTime) }}</span>
                <span v-else>{{ item.branchId }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 指示器 -->
        <div class="carousel-dots">
          <span
            v-for="(item, index) in cardList"
            :key="item.branchId"
            class="dot"
            :class="{ 'dot-active': index === activeIndex }"
            @click="goTo(index)"
          />
        </div>
      </div>

      <!-- 空状态 -->
      <NEmpty v-if="cardList.length === 0 && !loading" description="暂无可用应用">
        <template #extra>
          <NButton type="primary" @click="loadApps">刷新</NButton>
        </template>
      </NEmpty>
    </NSpin>
  </div>
</template>

<script setup lang="ts">
/**
 * 应用卡片页面 — 居中聚焦型轮播（高级感版）
 */

import { NIcon, NSpin, NEmpty, NButton } from 'naive-ui'
import { AppstoreOutlined } from '@vicons/antd'
import { useUserStore } from '@/store/modules/user'
import { useAppCardStore } from '@/store/modules/appCard'
import { useBranchPreview } from '@/hooks'
import { loadOnClick } from '@/plugins/micro-frontend/microAppService'
import { AppBranchTypeEnum } from '@/enums'

// ============================================
// 类型
// ============================================

interface CardItem {
  appKey: string
  appName: string
  branchId: string
  branchDbId: string
  branchName: string
  isMain: number
  url: string
  framework?: string
  language?: string
  description?: string
  updateTime?: string
  createTime?: string
}

// ============================================
// Store / Hook / Router
// ============================================

const userStore = useUserStore()
const appCardStore = useAppCardStore()
const { previewUrlMap, loadPreview, disposeAll } = useBranchPreview()

// ============================================
// 状态
// ============================================

const loading = ref(false)
const activeIndex = ref(0)
const isEntering = ref(true)

let autoPlayTimer: ReturnType<typeof setInterval> | null = null
let touchStartX = 0
let touchEndX = 0

const AUTO_PLAY_INTERVAL = 4000

/** 3D 倾斜状态 */
const tiltMap = ref<Record<number, { x: number; y: number }>>({})

const TILT_MAX = 15 // 最大倾斜角度

// ============================================
// 数据
// ============================================

const cardList = computed<CardItem[]>(() => {
  const apps = userStore.getUserApps || []
  // 主分支模式过滤 isMain===1,普通分支模式过滤 isMain===0;基座应用也参与过滤展示
  const targetIsMain = appCardStore.isMainMode
    ? AppBranchTypeEnum.MAIN
    : AppBranchTypeEnum.NORMAL
  const list: CardItem[] = []
  for (const app of apps) {
    const branches = (app.branches || []).filter(
      b => b.url && (b.isMain ?? 0) === targetIsMain
    )
    for (const branch of branches) {
      list.push({
        appKey: app.appKey,
        appName: app.appName,
        branchId: branch.branchKey,
        branchDbId: String(branch.id ?? ''),
        branchName: branch.branchName || branch.branchKey,
        isMain: branch.isMain ?? 0,
        url: branch.url!,
        framework: app.framework,
        language: app.language,
        description: app.description,
        updateTime: branch.updateTime || app.updateTime,
        createTime: branch.createTime || app.createTime,
      })
    }
  }
  return list
})

/** 当前卡片预览图 URL */
function cardPreviewUrl(item: CardItem): string | undefined {
  if (!item.appKey || !item.branchDbId) return undefined
  return previewUrlMap.value[`${item.appKey}-${item.branchDbId}`]
}

// ============================================
// 轮播逻辑
// ============================================

function goTo(index: number) {
  const total = cardList.value.length
  if (total === 0) return
  activeIndex.value = ((index % total) + total) % total
}

function next() {
  goTo(activeIndex.value + 1)
}

function prev() {
  goTo(activeIndex.value - 1)
}

function startAutoPlay() {
  stopAutoPlay()
  autoPlayTimer = setInterval(() => {
    next()
  }, AUTO_PLAY_INTERVAL)
}

function stopAutoPlay() {
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer)
    autoPlayTimer = null
  }
}

function pauseAutoPlay() {
  stopAutoPlay()
}

function resumeAutoPlay() {
  startAutoPlay()
}

/** 卡片背景色 - 浅色调高级简约 */
const CARD_STYLES = [
  { bg: '#f8f9ff', border: '#e0e4f5' }, // 蓝紫
  { bg: '#f9f8ff', border: '#e5e0f5' }, // 薰衣草
  { bg: '#f8fff9', border: '#ddf5e0' }, // 薄荷
  { bg: '#fff9f5', border: '#f5e8dd' }, // 杏色
  { bg: '#f5f9ff', border: '#dde8f5' }, // 天蓝
  { bg: '#fdf8ff', border: '#f0ddf5' }, // 丁香
  { bg: '#fffaf5', border: '#f5ead0' }, // 米色
  { bg: '#f5fff8', border: '#d0f5d8' }, // 翡翠
]

function getCardStyle(index: number): (typeof CARD_STYLES)[number] {
  return CARD_STYLES[index % CARD_STYLES.length]
}

/** 计算每个卡片的位置 / 缩放 / 透明度 */
function getItemStyle(index: number): Record<string, string> {
  const total = cardList.value.length
  if (total === 0) return {}

  let diff = index - activeIndex.value
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total

  const absDiff = Math.abs(diff)

  const colorSet = getCardStyle(index)

  if (absDiff > 2) {
    return {
      opacity: '0',
      pointerEvents: 'none',
      transform: `translateX(${diff * 140}px) scale(0.75)`,
      '--card-bg': colorSet.bg,
      '--card-border': colorSet.border,
    }
  }

  const translateX = diff * 320
  const scale = absDiff === 0 ? 1 : absDiff === 1 ? 0.9 : 0.8
  const opacity = absDiff === 0 ? 1 : absDiff === 1 ? 0.6 : 0.3
  const zIndex = 100 - absDiff

  return {
    transform: `translateX(${translateX}px) scale(${scale})`,
    opacity: String(opacity),
    zIndex: String(zIndex),
    '--card-bg': colorSet.bg,
    '--card-border': colorSet.border,
  }
}

function handleCardClick(item: CardItem, index: number) {
  if (index !== activeIndex.value) {
    goTo(index)
    return
  }
  enterBranch(item)
}

async function enterBranch(item: CardItem) {
  if (!item.url) {
    window.$message?.warning(`分支 ${item.branchName} 缺少有效的入口地址`)
    return
  }
  await loadOnClick({
    appKey: item.appKey,
    rawBranchUrl: item.url,
    // 进入子应用 project-card 路由：URL = /siview-base/<appKey>/project-card
    // 子应用 router base = /siview-base/<appKey>，会 strip 出 /project-card 命中 ProjectCardRoute
    // targetSubPath: '/project-card',
    // targetSubPath: '/',
  })
}

// 3D 倾斜
function handleTilt(e: MouseEvent, index: number) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width
  const y = (e.clientY - rect.top) / rect.height
  tiltMap.value = {
    ...tiltMap.value,
    [index]: {
      x: (0.5 - y) * TILT_MAX * 2,
      y: (x - 0.5) * TILT_MAX * 2,
    },
  }
}

function resetTilt(index: number) {
  const map = { ...tiltMap.value }
  delete map[index]
  tiltMap.value = map
}

function getTiltStyle(index: number): Record<string, string> {
  const tilt = tiltMap.value[index]
  if (!tilt) {
    return {
      transition: 'transform 0.4s ease, box-shadow 0.4s ease',
      transform: 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    }
  }
  return {
    transition: 'transform 0.1s ease, box-shadow 0.1s ease',
    transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.03, 1.03, 1.03)`,
  }
}

// 触摸滑动
function onTouchStart(e: TouchEvent) {
  touchStartX = e.changedTouches[0].screenX
}

function onTouchEnd(e: TouchEvent) {
  touchEndX = e.changedTouches[0].screenX
  const diff = touchStartX - touchEndX
  if (Math.abs(diff) > 50) {
    diff > 0 ? next() : prev()
  }
}

// 键盘事件处理
function onKeyDown(e: KeyboardEvent) {
  switch (e.key) {
    case 'ArrowRight':
    case 'Right': // IE/Edge 兼容性
      e.preventDefault()
      next()
      break
    case 'ArrowLeft':
    case 'Left': // IE/Edge 兼容性
      e.preventDefault()
      prev()
      break
    case 'Enter':
    case ' ': // 空格键也支持
      e.preventDefault()
      const item = cardList.value[activeIndex.value]
      if (item) enterBranch(item)
      break
  }
}

// ============================================
// 工具
// ============================================

function formatTime(time?: string): string {
  if (!time) return ''
  return new Date(time).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

// ============================================
// 模式切换:加载新增卡片预览图
// ============================================

watch(
  () => appCardStore.isMainMode,
  async () => {
    // 切换后新增的卡片(未在 loadApps 首次加载时缓存)需补拉预览图
    await Promise.all(
      cardList.value
        .filter(item => item.appKey && item.branchDbId)
        .map(item => loadPreview(item.appKey, item.branchDbId))
    )
  }
)

// ============================================
// 数据加载
// ============================================

async function loadApps(): Promise<void> {
  loading.value = true
  try {
    await userStore.requestUserApps()
    // 拉取各分支预览图（无图静默）
    await Promise.all(
      cardList.value
        .filter(item => item.appKey && item.branchDbId)
        .map(item => loadPreview(item.appKey, item.branchDbId))
    )
  } catch (error) {
    console.error('[应用卡片] 加载应用列表失败:', error)
    window.$message?.error('加载应用列表失败')
  } finally {
    loading.value = false
  }
}

// ============================================
// 生命周期
// ============================================

onMounted(async () => {
  await loadApps()
  if (cardList.value.length > 0) {
    startAutoPlay()
  }
  // 入场动画结束后移除标记
  setTimeout(() => {
    isEntering.value = false
  }, 600)
  document.addEventListener('keydown', onKeyDown)
  document.addEventListener('touchstart', onTouchStart, { passive: true })
  document.addEventListener('touchend', onTouchEnd, { passive: true })
})

onUnmounted(() => {
  stopAutoPlay()
  disposeAll()
  document.removeEventListener('keydown', onKeyDown)
  document.removeEventListener('touchstart', onTouchStart)
  document.removeEventListener('touchend', onTouchEnd)
})
</script>

<style scoped>
/* ==========================================
   页面容器
   ========================================== */

.app-card-container {
  width: 100%;
  height: 100%;
  min-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 48px 24px 32px;
}

/* ==========================================
   键盘提示
   ========================================== */

.keyboard-hints {
  position: absolute;
  top: -40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 24px;
  z-index: 100;
}

.hint {
  font-size: 12px;
  color: #999;
  display: flex;
  align-items: center;
  gap: 4px;
}

kbd {
  display: inline-block;
  padding: 2px 8px;
  font-size: 11px;
  font-family: 'SF Mono', 'Menlo', 'Monaco', monospace;
  line-height: 1.4;
  color: #333;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow:
    0 1px 0 #ccc,
    0 2px 0 #fff inset;
}

:root:not(.light) kbd {
  color: #ddd;
  background: #2a2a3e;
  border-color: #3a3a4e;
  box-shadow:
    0 1px 0 #1a1a2e,
    0 2px 0 #3a3a4e inset;
}

:root:not(.light) .hint {
  color: #777;
}

/* ==========================================
   轮播容器
   ========================================== */

.carousel-wrapper {
  position: relative;
  width: 100%;
  max-width: 1000px;
  height: 530px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ==========================================
   卡片轨道
   ========================================== */

.carousel-track {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ==========================================
   单个卡片项
   ========================================== */

.carousel-item {
  position: absolute;
  width: 320px;
  height: 490px;
  transition:
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.3s ease,
    box-shadow 0.3s ease;
  cursor: pointer;
  will-change: transform, opacity;
}

/* 入场动画 */
.carousel-item-enter {
  animation: cardEnter 0.5s cubic-bezier(0.4, 0, 0.2, 1) both;
}

@keyframes cardEnter {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* 激活态 */
.carousel-item-active {
  cursor: default;
}

/* hover 阴影加深 */
.carousel-item:hover .card-inner {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

/* ==========================================
   卡片内部
   ========================================== */

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  background: var(--card-bg, #ffffff);
  border-radius: 16px;
  border: 1.5px solid var(--card-border, #eee);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition:
    box-shadow 0.3s ease,
    transform 0.3s ease;
}

/* 非激活卡片阴影更淡 */
.carousel-item:not(.carousel-item-active) .card-inner {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
}

/* 暗色模式 */
:root:not(.light) .card-inner {
  background: #1e1e2e;
  border-color: #2e2e42;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

:root:not(.light) .card-url {
  color: #666;
}

:root:not(.light) .carousel-item:not(.carousel-item-active) .card-inner {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

:root:not(.light) .carousel-item:hover .card-inner {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
}

/* 预览图背景层 */
.card-preview-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  border-radius: 16px;
  z-index: 0;
}

.card-preview-mask {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  /* 黑色半透明遮罩 + 磨砂玻璃模糊，保证白色文字可读 */
  background: rgba(156, 210, 235, 0.1);
  backdrop-filter: blur(1px);
  -webkit-backdrop-filter: blur(1px);
}

:root:not(.light) .card-preview-mask {
  /* 暗色主题同样使用深色遮罩 */
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

/* 有预览图时，卡片内容上浮到遮罩之上 */
.card-inner:has(.card-preview-bg) > *:not(.card-preview-bg) {
  position: relative;
  z-index: 1;
}

/* 有预览图时，文字统一改为纯白，保证在深色遮罩上可读 */
.card-inner:has(.card-preview-bg) .card-title,
.card-inner:has(.card-preview-bg) .card-appkey,
.card-inner:has(.card-preview-bg) .card-subtitle,
.card-inner:has(.card-preview-bg) .card-url,
.card-inner:has(.card-preview-bg) .card-footer,
.card-inner:has(.card-preview-bg) .card-icon {
  color: #fff;
}

/* 暗色模式下同样保持白色文字 */
:root:not(.light) .card-inner:has(.card-preview-bg) .card-title,
:root:not(.light) .card-inner:has(.card-preview-bg) .card-appkey,
:root:not(.light) .card-inner:has(.card-preview-bg) .card-subtitle,
:root:not(.light) .card-inner:has(.card-preview-bg) .card-url,
:root:not(.light) .card-inner:has(.card-preview-bg) .card-footer,
:root:not(.light) .card-inner:has(.card-preview-bg) .card-icon {
  color: #fff;
}

/* 有预览图时，标签使用半透明白底，保持白字可读 */
.card-inner:has(.card-preview-bg) .tag-green,
.card-inner:has(.card-preview-bg) .tag-blue,
.card-inner:has(.card-preview-bg) .tag-gray {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

/* ==========================================
   卡片内容
   ========================================== */

.card-icon {
  margin-bottom: 20px;
  color: var(--primary-color, #4a90e2);
}

.card-title {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a2e;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
  letter-spacing: -0.2px;
}

:root:not(.light) .card-title {
  color: #e8e8ee;
}

.card-appkey {
  font-size: 12px;
  color: #b8b8b8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
  font-family: 'SF Mono', 'Menlo', 'Monaco', monospace;
}

:root:not(.light) .card-appkey {
  color: #666;
}

.card-subtitle {
  font-size: 14px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 16px;
}

:root:not(.light) .card-subtitle {
  color: #777;
}

.card-tags {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  margin-bottom: auto;
  overflow: hidden;
}

/* 标签样式 */
.tag {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  letter-spacing: 0.2px;
}

.tag-green {
  background: rgba(34, 197, 94, 0.1);
  color: #16a34a;
}

.tag-blue {
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
}

.tag-gray {
  background: rgba(156, 163, 175, 0.12);
  color: #6b7280;
}

:root:not(.light) .tag-green {
  background: rgba(34, 197, 94, 0.15);
  color: #4ade80;
}

:root:not(.light) .tag-blue {
  background: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
}

:root:not(.light) .tag-gray {
  background: rgba(156, 163, 175, 0.15);
  color: #9ca3af;
}

.card-url {
  font-size: 12px;
  color: #b0b0b0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
}

.card-footer {
  margin-top: auto;
  padding-top: 12px;
  font-size: 12px;
  color: #ccc;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

:root:not(.light) .card-footer {
  color: #555;
}

/* ==========================================
   指示器
   ========================================== */

.carousel-dots {
  position: absolute;
  bottom: -32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 200;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ddd;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot:hover {
  background: #bbb;
}

.dot-active {
  width: 10px;
  height: 10px;
  background: #4a90e2;
  box-shadow: 0 0 8px rgba(74, 144, 226, 0.4);
}

:root:not(.light) .dot {
  background: #444;
}

:root:not(.light) .dot:hover {
  background: #555;
}

:root:not(.light) .dot-active {
  background: #4a90e2;
  box-shadow: 0 0 8px rgba(74, 144, 226, 0.5);
}
</style>
