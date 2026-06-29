<template>
  <!-- empty -->
</template>
<script lang="ts">
import { useMessage } from 'naive-ui'

export default defineComponent({
  name: 'MessageContent',
  setup() {
    console.log('99999')
    //挂载在 window 方便与在js中使用
    window['$message'] = useMessage()
    console.log(' init $message', window['$message'])
  },
})
</script>
