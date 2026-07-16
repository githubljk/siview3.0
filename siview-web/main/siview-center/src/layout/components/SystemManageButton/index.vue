<template>
  <NTooltip placement="bottom">
    <template #trigger>
      <NButton quaternary circle @click="handleClick">
        <template #icon>
          <NIcon size="20">
            <SettingsOutline />
          </NIcon>
        </template>
      </NButton>
    </template>
    设置
  </NTooltip>
</template>

<script setup lang="ts">
/**
 * 系统管理入口按钮组件
 *
 * 功能说明：
 * 1. 提供快捷入口进入系统管理页面
 * 2. 使用图标按钮样式，简洁不占用过多空间
 * 3. 点击后跳转到用户管理页面 (/siview-base/system/user)
 *
 * @component SystemManageButton
 */

import { NButton, NIcon, NTooltip } from 'naive-ui'
import { SettingsOutline } from '@vicons/ionicons5'
import { useRouter } from 'vue-router'
import { SYSTEM_MANAGE_ENTRY_ROUTE } from '@/router/constant'

// ============================================
// Router 实例
// ============================================
const router = useRouter()

// ============================================
// 业务方法
// ============================================

/**
 * 处理按钮点击事件
 * 跳转到系统管理入口页面
 */
function handleClick() {
  router.push(SYSTEM_MANAGE_ENTRY_ROUTE)
}
</script>

<style scoped>
/* 按钮样式继承自 Naive UI，无需额外样式 */
</style>
