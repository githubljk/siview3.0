<template>
  <div class="project-info-page">
    <!-- 加载中 -->
    <NSpin v-if="loading && !projectDetail" class="page-loading" />

    <!-- 加载失败 -->
    <NResult v-else-if="error" status="error" title="加载失败" :description="error" />

    <!-- 项目信息展示 -->
    <template v-else-if="projectDetail">
      <!-- 横幅卡片：项目名称 + 状态标签 + 预览图背景 -->
      <NCard class="hero-card" :bordered="false">
        <!-- 预览图背景层 -->
        <div
          class="hero-bg"
          :style="{ backgroundImage: heroUrl ? `url(${heroUrl})` : 'none' }"
        ></div>
        <div class="hero-overlay"></div>

        <div class="hero-content">
          <div class="hero-main">
            <h1 class="hero-title">{{ projectDetail.name }}</h1>
            <div class="hero-subtitle">
              <NTag :bordered="false" type="info" size="small">
                {{ projectDetail.sign }}
              </NTag>
              <NTag
                :bordered="false"
                :type="STATUS_TAG_TYPE[projectDetail.status ?? 0] ?? 'default'"
                size="small"
              >
                {{ STATUS_LABEL[projectDetail.status ?? 0] ?? '未知' }}
              </NTag>
              <NTag
                v-if="projectDetail.taskStatus"
                :bordered="false"
                :type="TASK_STATUS_TAG_TYPE[projectDetail.taskStatus] ?? 'default'"
                size="small"
              >
                {{ TASK_STATUS_LABEL[projectDetail.taskStatus] ?? projectDetail.taskStatus }}
              </NTag>
            </div>
            <div v-if="timeRangeText" class="hero-time">{{ timeRangeText }}</div>
          </div>
          <div class="hero-sort" v-if="false">
            <span class="sort-label">排序</span>
            <span class="sort-value">{{ projectDetail?.sort ?? '-' }}</span>
          </div>
        </div>
      </NCard>

      <!-- 信息卡片网格 -->
      <div class="info-grid">
        <!-- 基本信息 -->
        <NCard title="基本信息" class="info-card">
          <div class="info-rows">
            <div class="info-row">
              <span class="info-label">项目ID</span>
              <span class="info-value">{{ projectDetail.id ?? '-' }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">项目名称</span>
              <span class="info-value">{{ projectDetail.name }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">项目标识</span>
              <span class="info-value mono">{{ projectDetail.sign }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">显示顺序</span>
              <span class="info-value">{{ projectDetail.sort ?? '-' }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">状态</span>
              <span class="info-value">
                <NTag
                  :bordered="false"
                  :type="STATUS_TAG_TYPE[projectDetail.status ?? 0] ?? 'default'"
                  size="small"
                >
                  {{ STATUS_LABEL[projectDetail.status ?? 0] ?? '未知' }}
                </NTag>
              </span>
            </div>
          </div>
        </NCard>

        <!-- 时间信息 -->
        <NCard title="时间信息" class="info-card">
          <div class="info-rows">
            <div class="info-row">
              <span class="info-label">开始时间</span>
              <span class="info-value">{{ formatTimestamp(projectDetail.startTime) }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">结束时间</span>
              <span class="info-value">{{ formatTimestamp(projectDetail.endTime) }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">创建时间</span>
              <span class="info-value">{{ formatTimeString(projectDetail.createTime) }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">更新时间</span>
              <span class="info-value">{{ formatTimeString(projectDetail.updateTime) }}</span>
            </div>
          </div>
        </NCard>

        <!-- 任务状态 -->
        <NCard title="任务状态" class="info-card">
          <div class="info-rows">
            <div class="info-row">
              <span class="info-label">任务状态</span>
              <span class="info-value">
                <NTag
                  v-if="projectDetail.taskStatus"
                  :bordered="false"
                  :type="TASK_STATUS_TAG_TYPE[projectDetail.taskStatus] ?? 'default'"
                  size="small"
                >
                  {{ TASK_STATUS_LABEL[projectDetail.taskStatus] ?? projectDetail.taskStatus }}
                </NTag>
                <span v-else>-</span>
              </span>
            </div>
            <div class="info-row">
              <span class="info-label">预览图</span>
              <span class="info-value">
                <NTag
                  :bordered="false"
                  :type="projectDetail.previewImage ? 'success' : 'default'"
                  size="small"
                >
                  {{ projectDetail.previewImage ? '已上传' : '未上传' }}
                </NTag>
              </span>
            </div>
          </div>
        </NCard>

        <!-- 创建/更新信息 -->
        <NCard title="操作记录" class="info-card">
          <div class="info-rows">
            <div class="info-row">
              <span class="info-label">创建人</span>
              <span class="info-value">{{
                userDisplayName(projectDetail.createUser, projectDetail.createBy)
              }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">更新人</span>
              <span class="info-value">{{
                userDisplayName(projectDetail.updateUser, projectDetail.updateBy)
              }}</span>
            </div>
          </div>
        </NCard>
      </div>

      <!-- 备注信息 -->
      <NCard v-if="projectDetail.remark" title="备注" class="remark-card">
        <div class="remark-content">{{ projectDetail.remark }}</div>
      </NCard>
    </template>

    <!-- 空状态 -->
    <NResult v-else status="info" title="暂无项目信息" description="请从项目列表进入" />
  </div>
</template>

<script setup lang="ts">
import { NCard, NTag, NSpin, NResult } from 'naive-ui'
import { format } from 'date-fns'
import type { ProjectInfo } from '/#/type/project'
import { useProjectCore } from '@/hooks/project/useProjectCore'
import {
  STATUS_LABEL,
  STATUS_TAG_TYPE,
  TASK_STATUS_LABEL,
  TASK_STATUS_TAG_TYPE,
  PROJECT_DATE_FORMAT,
  PROJECT_DATETIME_FORMAT,
} from '@/enums'

const { projectDetail, heroUrl, loading, error } = useProjectCore()

/** 时间范围文案：开始 ~ 结束 */
const timeRangeText = computed(() => {
  const start = formatTimestamp(projectDetail.value?.startTime)
  const end = formatTimestamp(projectDetail.value?.endTime)
  if (!start && !end) return ''
  if (!end) return start
  return `${start} ~ ${end}`
})

/** 格式化时间戳（number）为日期字符串 */
function formatTimestamp(ts?: number): string {
  if (!ts) return '-'
  return format(new Date(ts), PROJECT_DATE_FORMAT)
}

/** 格式化时间字符串/时间戳为日期时间字符串 */
function formatTimeString(t?: string | number): string {
  if (!t) return '-'
  // 数字时间戳
  if (typeof t === 'number') return format(new Date(t), PROJECT_DATETIME_FORMAT)
  // ISO 字符串：替换 T 为空格，截取到秒
  return t.replace('T', ' ').slice(0, 19)
}

/** 用户显示名：优先用 createUser/updateUser 的 nickName，否则回退到 createBy/updateBy */
function userDisplayName(user?: ProjectInfo['createUser'], fallback?: string | number): string {
  if (user?.nickName) return user.nickName
  if (user?.userName) return user.userName
  return fallback ? String(fallback) : '-'
}
</script>

<style scoped>
.project-info-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-loading {
  display: flex;
  justify-content: center;
  padding: 80px 0;
}

/* 横幅卡片 */
.hero-card {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}

/* 遮罩层：保证文字可读 */
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(15, 23, 42, 0.85) 0%,
    rgba(15, 23, 42, 0.65) 50%,
    rgba(15, 23, 42, 0.4) 100%
  );
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 32px;
  min-height: 120px;
}

.hero-main {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.hero-title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #f1f5f9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hero-subtitle {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.hero-time {
  font-size: 13px;
  color: #cbd5e1;
}

.hero-sort {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px);
}

.sort-label {
  font-size: 12px;
  color: #94a3b8;
}

.sort-value {
  font-size: 18px;
  font-weight: 700;
  color: #f1f5f9;
}

/* 信息卡片网格 */
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 16px;
}

.info-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
}

.info-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.info-label {
  flex-shrink: 0;
  font-size: 13px;
  color: var(--text-secondary);
  white-space: nowrap;
}

.info-value {
  font-size: 14px;
  color: var(--text-primary);
  text-align: right;
  word-break: break-all;
}

.info-value.mono {
  font-family: 'SF Mono', 'Fira Code', monospace;
}

/* 备注卡片 */
.remark-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
}

.remark-content {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.6;
  white-space: pre-wrap;
}
</style>
