<template>
  <div class="flex flex-col justify-center page-container">
    <div class="text-center">
      <img src="@/assets/images/exception/403.svg" alt="" />
    </div>
    <div class="text-center">
      <h1 class="text-base text-gray-500">抱歉，你的身份验证信息无效</h1>
      <!-- <sv-button type="info" @throttle="toLoginPage">回到登录页面</sv-button> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
// import { toLoginPage } from '@/router'
</script>

<style lang="scss" scoped>
.page-container {
  width: 100%;
  border-radius: 4px;
  padding: 50px 0;
  height: 100vh;

  .text-center {
    h1 {
      color: #666;
      padding: 20px 0;
    }
  }

  img {
    width: 350px;
    margin: 0 auto;
  }
}
</style>
