<template>
  <Transition name="loading-fade">
    <div v-if="loading" class="sv-global-loading">
      <div class="loading-container">
        <div class="loading-spinner"></div>
        <div v-if="description" class="loading-text">{{ description }}</div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const loading = ref(false)
const description = ref('')

const start = (message = '加载中...') => {
  description.value = message
  loading.value = true
}

const stop = () => {
  loading.value = false
  description.value = ''
}

onMounted(() => {
  window.$loading = {
    start,
    stop,
  }
})
</script>

<style scoped>
.sv-global-loading {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loading-text {
  color: #fff;
  font-size: 16px;
  font-weight: 500;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-fade-enter-active,
.loading-fade-leave-active {
  transition: opacity 0.3s ease;
}

.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}
</style>
