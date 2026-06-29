<template>
  <RouterView>
    <template #default="{ Component, route }">
      <transition :name="getTransitionName" mode="out-in" appear>
        <sv-loading
          class="h-full"
          content-class="h-full"
          :show="loadingRef"
          :description="descriptionRef"
        >
          <component :is="Component" v-if="!route.meta.keepAlive" :key="route.fullPath" />
          <keep-alive>
            <component :is="Component" v-if="route.meta.keepAlive" :key="route.fullPath" />
          </keep-alive>
        </sv-loading>
      </transition>
    </template>
  </RouterView>
</template>

<script lang="ts" setup>
// 需要缓存的路由组件
const getTransitionName = computed(() => '')

const loadingRef = ref(false)
const descriptionRef = ref('')

const $loading: ILoading = {
  start(message: string) {
    descriptionRef.value = message || ''
    loadingRef.value = true
  },
  stop() {
    loadingRef.value = false
    descriptionRef.value = ''
  },
}
/** 注入进度条方法 */
provide('$loading', $loading)
</script>
