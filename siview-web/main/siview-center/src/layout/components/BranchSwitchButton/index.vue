<template>
  <NTooltip placement="bottom">
    <template #trigger>
      <NButton
        quaternary
        circle
        :type="isMainMode ? 'default' : 'primary'"
        @click="handleClick"
      >
        <template #icon>
          <NIcon size="20">
            <GitBranchOutline />
          </NIcon>
        </template>
      </NButton>
    </template>
    {{ tooltipText }}
  </NTooltip>
</template>

<script setup lang="ts">
/**
 * 切换分支卡片按钮
 *
 * 功能说明:
 * 1. 在应用卡片页顶部栏提供分支视图切换入口
 * 2. 主分支模式(默认)→ 点击切到普通分支;普通分支模式 → 点击切回主分支
 * 3. 普通分支模式时按钮高亮(primary),提示当前为非默认视图
 *
 * @component BranchSwitchButton
 */
import { computed } from 'vue'
import { NButton, NIcon, NTooltip } from 'naive-ui'
import { GitBranchOutline } from '@vicons/ionicons5'
import { useAppCardStore } from '@/store/modules/appCard'

const appCardStore = useAppCardStore()

/** 当前是否主分支模式 */
const isMainMode = computed(() => appCardStore.isMainMode)

/** tooltip 文案随模式变化 */
const tooltipText = computed(() =>
  isMainMode.value ? '切换到普通分支' : '切换到主分支'
)

/** 点击切换 */
function handleClick() {
  appCardStore.toggleBranchFilter()
}
</script>

<style scoped>
/* 按钮样式继承自 Naive UI,无需额外样式 */
</style>
