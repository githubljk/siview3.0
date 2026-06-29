<template>
  <!-- 全局 Loading 组件 -->
  <GlobalLoading />
  <!-- Naive UI 全局配置提供者 -->
  <NConfigProvider :theme="currentTheme" :theme-overrides="themeOverrides" :locale="zhCN" :date-locale="dateZhCN">
    <!-- 加载条提供者 -->
    <NLoadingBarProvider>
      <LoadingContent />
      <!-- 对话框提供者 -->
      <NDialogProvider>
        <DialogContent />
        <!-- 通知提醒提供者 -->
        <NNotificationProvider>
          <!-- 消息提示提供者 -->
          <NMessageProvider>
            <MessageContent />
            <router-view />
          </NMessageProvider>
        </NNotificationProvider>
      </NDialogProvider>
    </NLoadingBarProvider>
  </NConfigProvider>
</template>

<script setup lang="ts">
import {
  NConfigProvider,
  NMessageProvider,
  NDialogProvider,
  NNotificationProvider,
  NLoadingBarProvider,
  darkTheme,
  lightTheme,
  zhCN,
  dateZhCN,
} from 'naive-ui'
import { useThemeStore } from '@/store/modules/theme'
import { MessageContent } from '@/components/MessageContent'
import { DialogContent } from '@/components/DialogContent'
import { LoadingContent } from '@/components/LoadingContent'
import { GlobalLoading } from '@/components/GlobalLoading'
import darkThemeOverrides from '@/themes/dark'
import lightThemeOverrides from '@/themes/light'

const themeStore = useThemeStore()

const currentTheme = computed(() => (themeStore.isDark ? darkTheme : lightTheme))
const themeOverrides = computed(() => (themeStore.isDark ? darkThemeOverrides : lightThemeOverrides))
</script>

<style>
/* 全局样式 */
#app {
  height: 100%;
}
</style>
