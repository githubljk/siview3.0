<template>
  <n-spin style="height: 100vh; width: 100vw" />
</template>

<script lang="ts" setup>
import { useRoute, useRouter } from 'vue-router'
const currentRoute = useRoute()
const router = useRouter()
onBeforeMount(() => {
  const redirectName = currentRoute.params.redirect as string
  if (redirectName)
    router.replace({
      name: redirectName,
    })
})
</script>
