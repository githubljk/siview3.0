<template>
  <n-config-provider
    :theme-overrides="{
      Popover: {
        padding: '6px 10px',
        fontSize: '12px',
        borderRadius: '0',
        color: 'var(--sv-pop-bg-color)',
        textColor: '#fff',
        boxShadow: '#000',
      },
    }"
    abstract
  >
    <n-popover
      :placement="placement"
      :trigger="trigger"
      :delay="delay"
      :show-arrow="false"
      class="g-tooltip-popover"
    >
      <template #trigger>
        <slot></slot>
      </template>
      {{ content }}
    </n-popover>
  </n-config-provider>
</template>
<script lang="ts">
import type { PopoverTrigger } from 'naive-ui'
import type { Placement } from 'naive-ui/es/drawer/src/DrawerBodyWrapper'

export default defineComponent({
  name: 'GTooltipPopover',
  props: {
    trigger: {
      type: String as PropType<Placement>,
      default: 'hover',
    },
    placement: {
      type: String as PropType<PopoverTrigger>,
      default: 'bottom',
    },
    delay: {
      type: Number,
      default: 500,
    },
    content: String,
  },
})
</script>
