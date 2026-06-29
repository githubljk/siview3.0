<template>
  <div class="logo pl-3">
    <img src="~@/assets/images/logo.png" alt="" style="height: 30px" />
    <h2 v-if="!collapsed" class="title ml-3">SiView</h2>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  collapsed: {
    type: Boolean,
  },
})
</script>

<style lang="scss" scoped>
.logo {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 64px;
  line-height: 64px;
  overflow: hidden;
  white-space: nowrap;

  img {
    width: auto;
  }

  .title {
    font-size: 20px;
    font-weight: bold;
    font-style: italic;
    letter-spacing: 2px;
  }
}
</style>
