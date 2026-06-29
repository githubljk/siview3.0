<template>
  <div class="flex flex-col justify-center page-container">
    <div class="text-center">
      <img src="~@/assets/images/exception/404.svg" alt="" />
    </div>
    <div class="text-center">
      <h1 class="text-base text-gray-500">组件加载失败</h1>
      <p class="text-sm text-gray-400 mt-2">路径: {{ componentPath }}</p>
      <!-- <sv-button type="info" @throttle="toRootPage()">回到首页</sv-button> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
// import { toRootPage } from '@/router'

defineProps<{
  componentPath?: string
}>()
</script>

<style lang="scss" scoped>
.exception-container {
  background-color: #f0f2f5;
}

.page-container {
  width: 100%;
  border-radius: 4px;
  padding: 50px 0;
  height: 100vh;

  .text-center {
    h1 {
      color: #333333;
      padding: 20px 0;
    }
  }

  img {
    width: 350px;
    margin: 0 auto;
  }
}
</style>