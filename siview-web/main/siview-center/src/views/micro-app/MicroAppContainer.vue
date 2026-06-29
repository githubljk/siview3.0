<template>
  <!-- 实际子应用 DOM 容器由 microAppService 在 body 上管理。
       此处仅渲染异常占位（无效路由）；正常子应用页面被 body 级容器覆盖。 -->
  <div class="micro-app-placeholder">
    <div v-if="!isValidMicroApp" class="invalid-app-placeholder">
      <NResult
        status="warning"
        title="路由匹配异常"
        description="此路径不是有效的子应用路由，请刷新页面或返回首页。"
      >
        <template #footer>
          <NButton type="primary" @click="handleGoHome">返回首页</NButton>
        </template>
      </NResult>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { NResult, NButton } from 'naive-ui'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { AppKeyEnum } from '@/enums'
import { DEAFAULT_ROUTE_PATH_AFTER_LOGIN } from '@/router/constant'

const props = defineProps<{
  appKey?: string
  pathMatch?: string | string[]
}>()

const route = useRoute()
const microAppStore = useMicroAppStoreWithOut()

const currentAppKey = computed(() => {
  if (props.appKey) return props.appKey
  if (route.params.appKey) return route.params.appKey as string
  if (route.meta.appKey) return route.meta.appKey as string
  return ''
})

/** 有效子应用：用户拥有该 appKey 即视为有效 */
const isValidMicroApp = computed(() => {
  const appKey = currentAppKey.value
  if (!appKey || appKey === AppKeyEnum.SIVIEW_BASE) return false
  return microAppStore.getChildApps.some(a => a.appKey === appKey)
})

function handleGoHome() {
  microAppStore.setActiveApp('')
  // 防御 DEAFAULT_ROUTE_PATH_AFTER_LOGIN 异常为 undefined 时拼出非法 URL
  const target =
    typeof DEAFAULT_ROUTE_PATH_AFTER_LOGIN === 'string' &&
    DEAFAULT_ROUTE_PATH_AFTER_LOGIN.startsWith('/')
      ? DEAFAULT_ROUTE_PATH_AFTER_LOGIN
      : '/'
  window.location.href = target
}
</script>

<style scoped>
.micro-app-placeholder {
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 64px);
}
.invalid-app-placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: calc(100vh - 64px);
}
</style>
