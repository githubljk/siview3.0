<template>
  <div
    ref="cardRef"
    class="project-card"
    :class="[`theme-${colorTheme}`, { 'is-visible': isVisible }]"
    :style="{ '--delay': `${index * 0.05}s`, transform: tiltStyle }"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    @click="handleClick"
  >
    <!-- 顶部色条 -->
    <div class="card-color-bar"></div>

    <!-- 背景预览图层 -->
    <div v-if="bgImageUrl" class="card-bg" :style="{ backgroundImage: `url(${bgImageUrl})` }"></div>

    <!-- 卡片头部 -->
    <div class="card-header">
      <div class="card-title-row">
        <div class="card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
            />
          </svg>
        </div>
        <div class="card-title-info">
          <h3 class="card-name">{{ project.name }}</h3>
          <span class="card-sign">{{ project.sign }}</span>
        </div>
      </div>
      <div class="card-tags">
        <span
          v-if="project.taskStatus"
          class="neon-tag"
          :class="`tag-${TASK_STATUS_TAG_TYPE[project.taskStatus] || 'default'}`"
        >
          {{ TASK_STATUS_LABEL[project.taskStatus] || project.taskStatus }}
        </span>
        <span
          class="neon-tag"
          :class="project.status === StatusEnum.NORMAL ? 'tag-success' : 'tag-error'"
        >
          {{ project.status === StatusEnum.NORMAL ? '正常' : '停用' }}
        </span>
      </div>
    </div>

    <!-- 卡片内容 -->
    <div class="card-body">
      <p v-if="project.remark" class="card-remark">{{ project.remark }}</p>
      <p v-else class="card-remark card-remark--empty">暂无描述</p>
    </div>

    <!-- 卡片底部 -->
    <div class="card-footer">
      <div class="card-meta">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
          />
        </svg>
        <span>{{ formatDateRange(project.startTime, project.endTime) }}</span>
      </div>
      <div class="card-action">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
          />
        </svg>
      </div>
    </div>

    <!-- 光晕跟随层 -->
    <div class="card-glow" :style="glowStyle"></div>
  </div>
</template>

<script setup lang="ts">
import type { ProjectInfo } from '/#/type/project'
import { TASK_STATUS_TAG_TYPE, TASK_STATUS_LABEL, StatusEnum } from '@/enums'
import { getProjectPreviewImage } from '@/api/project-admin/project-info'

/** 7 种霓虹色系 */
const COLOR_THEMES = ['gold', 'cyan', 'green', 'purple', 'orange', 'blue', 'pink'] as const
type ColorTheme = (typeof COLOR_THEMES)[number]

const props = defineProps<{
  project: ProjectInfo
  /** 卡片索引，用于决定颜色主题和入场延迟 */
  index: number
}>()

const emit = defineEmits<{
  click: [project: ProjectInfo]
}>()

const cardRef = ref<HTMLElement>()
const isVisible = ref(false)
const mouseX = ref(0)
const mouseY = ref(0)
const isHovering = ref(false)

/** 根据 index 分配颜色主题 */
const colorTheme = computed<ColorTheme>(() => {
  return COLOR_THEMES[(props.index ?? 0) % COLOR_THEMES.length]
})

/** 3D 倾斜 + 上浮样式（统一由 JS 控制，避免和 CSS 冲突） */
const tiltStyle = computed(() => {
  if (!isHovering.value) return ''
  const rotateX = mouseY.value * -10
  const rotateY = mouseX.value * 10
  return `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale3d(1.02, 1.02, 1.02)`
})

/** 光晕跟随样式 */
const glowStyle = computed(() => {
  if (!isHovering.value) return { opacity: 0 }
  return {
    opacity: 0.08,
    background: `radial-gradient(circle at ${(mouseX.value + 1) * 50}% ${(mouseY.value + 1) * 50}%, var(--neon-color), transparent 60%)`,
  }
})

/** 背景预览图：拉取并转为 objectURL，无图时不渲染背景层 */
const bgImageUrl = ref('')
const bgFetchGen = ref(0)

function clearBgUrl() {
  if (bgImageUrl.value) {
    URL.revokeObjectURL(bgImageUrl.value)
    bgImageUrl.value = ''
  }
}

async function fetchBgImage(sign?: string) {
  const gen = ++bgFetchGen.value
  clearBgUrl()
  if (!sign) return
  try {
    const blob = await getProjectPreviewImage(sign)
    if (gen !== bgFetchGen.value) return
    if (blob && blob.size > 0) {
      bgImageUrl.value = URL.createObjectURL(blob)
    }
  } catch {
    if (gen !== bgFetchGen.value) return
    clearBgUrl()
  }
}

watch(
  () => props.project.sign,
  sign => fetchBgImage(sign),
  { immediate: true }
)

onBeforeUnmount(() => {
  bgFetchGen.value++
  clearBgUrl()
})

/** 鼠标移动处理 3D 倾斜 */
function handleMouseMove(e: MouseEvent) {
  if (!cardRef.value) return
  const rect = cardRef.value.getBoundingClientRect()
  mouseX.value = ((e.clientX - rect.left) / rect.width - 0.5) * 2
  mouseY.value = ((e.clientY - rect.top) / rect.height - 0.5) * 2
  isHovering.value = true
}

function handleMouseLeave() {
  isHovering.value = false
  mouseX.value = 0
  mouseY.value = 0
}

/** 格式化日期范围 */
function formatDateRange(start?: number, end?: number): string {
  // debugger
  const fmt = (s?: number) => {
    if (!s) return ''
    const d = new Date(s)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }
  const s = fmt(start)
  const e = fmt(end)
  if (s && e) return `${s} ~ ${e}`
  if (s) return `${s} 起`
  if (e) return `截至 ${e}`
  return '未设置时间'
}

function handleClick() {
  emit('click', props.project)
}

/** IntersectionObserver 触发入场动画 */
onMounted(() => {
  if (!cardRef.value) return
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          isVisible.value = true
          observer.disconnect()
        }
      })
    },
    { threshold: 0.1 }
  )
  observer.observe(cardRef.value)
})
</script>

<style scoped>
/* ========= 入场动画（用 animation，不污染 hover transition） ========= */
.project-card {
  animation: cardEnter 0.5s cubic-bezier(0.16, 1, 0.3, 1) var(--delay) both;
}
@keyframes cardEnter {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ========= 卡片基础 ========= */
.project-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  will-change: transform;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;
}

/* ========= 7 种低饱和莫兰迪色系 ========= */
.theme-gold {
  --neon-color: #d97706;
  --neon-glow: rgba(217, 119, 6, 0.12);
}
.theme-cyan {
  --neon-color: #0891b2;
  --neon-glow: rgba(8, 145, 178, 0.12);
}
.theme-green {
  --neon-color: #059669;
  --neon-glow: rgba(5, 150, 105, 0.12);
}
.theme-purple {
  --neon-color: #7c3aed;
  --neon-glow: rgba(124, 58, 237, 0.12);
}
.theme-orange {
  --neon-color: #ea580c;
  --neon-glow: rgba(234, 88, 12, 0.12);
}
.theme-blue {
  --neon-color: #2563eb;
  --neon-glow: rgba(37, 99, 235, 0.12);
}
.theme-pink {
  --neon-color: #db2777;
  --neon-glow: rgba(219, 39, 119, 0.12);
}

/* ========= 顶部色条 ========= */
.card-color-bar {
  height: 3px;
  background: var(--neon-color);
  transform: scaleX(0.3);
  transform-origin: left;
  transition: transform 0.25s ease;
}
.project-card:hover .card-color-bar {
  transform: scaleX(1);
}

/* ========= 光晕跟随层 ========= */
.card-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
  z-index: 0;
}

/* ========= 卡片内容层级 ========= */
.card-color-bar,
.card-header,
.card-body,
.card-footer {
  position: relative;
  z-index: 1;
}

/* ========= 背景预览图层 ========= */
.card-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  z-index: 0;
}
.card-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.8);
}

/* ========= 悬浮效果（transform 由 JS tiltStyle 控制） ========= */
.project-card:hover {
  box-shadow:
    0 8px 30px rgba(0, 0, 0, 0.08),
    0 0 0 1px var(--neon-glow);
}

/* ========= 头部 ========= */
.card-header {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 20px 0;
}
.card-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}
.card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(
    135deg,
    var(--neon-color),
    color-mix(in srgb, var(--neon-color) 70%, black)
  );
  color: white;
  flex-shrink: 0;
  box-shadow: 0 2px 8px var(--neon-glow);
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;
}
.card-icon svg {
  width: 22px;
  height: 22px;
}
.project-card:hover .card-icon {
  transform: scale(1.08) rotate(-2deg);
  box-shadow: 0 4px 16px var(--neon-glow);
}

.card-title-info {
  flex: 1;
  min-width: 0;
}
.card-name {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  font-family: 'Orbitron', sans-serif;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: 0.5px;
  transition: color 0.15s ease;
}
.project-card:hover .card-name {
  color: var(--neon-color);
}

.card-sign {
  font-size: 11px;
  color: #6b7280;
  font-family: 'SF Mono', 'Fira Code', monospace;
  letter-spacing: 0.5px;
}

/* ========= 标签 ========= */
.card-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.neon-tag {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 10px;
  border-radius: 11px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.3px;
  border: 1px solid;
}
.tag-success {
  color: #059669;
  border-color: rgba(5, 150, 105, 0.2);
  background: rgba(5, 150, 105, 0.06);
}
.tag-error {
  color: #dc2626;
  border-color: rgba(220, 38, 38, 0.2);
  background: rgba(220, 38, 38, 0.06);
}
.tag-warning {
  color: #d97706;
  border-color: rgba(217, 119, 6, 0.2);
  background: rgba(217, 119, 6, 0.06);
}
.tag-info {
  color: #2563eb;
  border-color: rgba(37, 99, 235, 0.2);
  background: rgba(37, 99, 235, 0.06);
}
.tag-default {
  color: #6b7280;
  border-color: rgba(107, 114, 128, 0.2);
  background: rgba(107, 114, 128, 0.06);
}

/* ========= 内容区 ========= */
.card-body {
  flex: 1;
  padding: 16px 20px;
}
.card-remark {
  margin: 0;
  font-size: 13px;
  font-family: 'Noto Sans SC', sans-serif;
  color: #6b7280;
  line-height: 1.7;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-remark--empty {
  color: #9ca3af;
  font-style: italic;
}

/* ========= 底部 ========= */
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  border-top: 1px solid #f3f4f6;
}
.card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-family: 'Noto Sans SC', sans-serif;
  color: #6b7280;
}
.card-meta svg {
  width: 14px;
  height: 14px;
}

.card-action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: #f3f4f6;
  color: #d1d5db;
  transition: all 0.18s ease;
  overflow: hidden;
}
.card-action svg {
  width: 14px;
  height: 14px;
  transition: transform 0.18s ease;
}

.project-card:hover .card-action {
  background: var(--neon-color);
  color: white;
  box-shadow: 0 4px 12px var(--neon-glow);
}
.project-card:hover .card-action svg {
  transform: translateX(4px);
}
</style>
