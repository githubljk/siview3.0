<!--
  通用新增按钮
  ➕按钮 + 下拉勾选列表，确认后 emit add
  用于新增应用、新增服务等场景
-->
<template>
  <NPopover trigger="click" placement="bottom-end" :width="280" @update:show="handlePopoverUpdate">
    <template #trigger>
      <NButton dashed type="primary" size="small" :loading="loading" :disabled="items.length === 0">
        <template #icon>
          <NIcon><PlusOutlined /></NIcon>
        </template>
        {{ buttonText }}
      </NButton>
    </template>

    <div class="add-panel">
      <NText depth="2" class="panel-title">{{ panelTitle }}</NText>
      <NDivider style="margin: 8px 0" />
      <NScrollbar v-if="items.length > 0" style="max-height: 240px">
        <NCheckboxGroup v-model:value="selectedKeys" class="panel-list">
          <NSpace vertical :size="8">
            <NCheckbox
              v-for="item in items"
              :key="item.key"
              :value="item.key"
            >
              <NText>{{ item.label }}</NText>
              <NText v-if="item.sublabel" depth="3" style="font-size: 12px; margin-left: 4px">
                {{ item.sublabel }}
              </NText>
            </NCheckbox>
          </NSpace>
        </NCheckboxGroup>
      </NScrollbar>
      <NEmpty v-else :description="emptyText" style="padding: 16px 0" />

      <NDivider style="margin: 8px 0" />
      <NSpace justify="end" :size="8">
        <NButton size="small" @click="handleCancel">取消</NButton>
        <NButton
          size="small"
          type="primary"
          :disabled="selectedKeys.length === 0"
          @click="handleConfirm"
        >
          确认
        </NButton>
      </NSpace>
    </div>
  </NPopover>
</template>

<script setup lang="ts">
/**
 * 通用新增按钮组件
 * - 展示可新增项列表供勾选
 * - 确认后 emit add 事件，由父组件发起绑定请求
 */
import { ref } from 'vue'
import {
  NButton,
  NIcon,
  NPopover,
  NCheckbox,
  NCheckboxGroup,
  NScrollbar,
  NSpace,
  NText,
  NDivider,
  NEmpty,
} from 'naive-ui'
import { PlusOutlined } from '@vicons/antd'

/** 可新增项 */
export interface AddButtonItem {
  /** 唯一标识 */
  key: string
  /** 显示名称 */
  label: string
  /** 次要标签 */
  sublabel?: string
}

const props = defineProps<{
  /** 可新增项列表 */
  items: AddButtonItem[]
  /** 按钮文字 */
  buttonText: string
  /** 面板标题 */
  panelTitle: string
  /** 空状态文字 */
  emptyText: string
  /** 加载状态 */
  loading: boolean
}>()

const emit = defineEmits<{
  /** 用户确认新增 */
  add: [keys: string[]]
}>()

/** 当前勾选的标识 */
const selectedKeys = ref<string[]>([])

function handleConfirm() {
  if (selectedKeys.value.length === 0) return
  emit('add', [...selectedKeys.value])
  selectedKeys.value = []
}

function handleCancel() {
  selectedKeys.value = []
}

/** Popover 关闭时清空选择 */
function handlePopoverUpdate(show: boolean) {
  if (!show) {
    selectedKeys.value = []
  }
}

// 避免未使用 props 警告
void props
</script>

<style scoped>
.add-panel {
  padding: 4px 0;
}

.panel-title {
  font-size: 13px;
}

.panel-list {
  padding: 4px 0;
}
</style>
