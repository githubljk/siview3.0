<template>
  <n-spin style="height: 100vh; width: 100vw" />
</template>

<script lang="ts" setup>
import { useRoute } from 'vue-router'
import router from '@/router'
const currentRoute = useRoute()
onBeforeMount(() => {
  const redirectName = currentRoute.params.redirect as string
  if (redirectName)
    router.replace({
      name: redirectName,
    })
})
</script>
