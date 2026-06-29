<template>
  <NModal
    v-model:show="visible"
    :mask-closable="maskClosable"
    :closable="false"
    :block-scroll="true"
    preset="card"
    :style="modalStyle"
    class="common-modal"
    @mask-click="handleMaskClick"
  >
    <template #header>
      <div class="modal-header">
        <span class="modal-title">{{ title }}</span>
        <span v-if="showClose" class="modal-close" @click="handleClose">×</span>
      </div>
    </template>

    <div class="modal-container" :style="containerStyle">
      <div class="modal-content">
        <NSpin :show="loading">
          <slot></slot>
        </NSpin>
      </div>
    </div>

    <template #footer v-if="showFooter">
      <div class="modal-footer">
        <NSpace>
          <NButton @click="handleCancel">取消</NButton>
          <NButton type="primary" :loading="loading" @click="handleConfirm">确定</NButton>
        </NSpace>
      </div>
    </template>
  </NModal>
</template>

<script setup lang="ts">
import { NModal, NSpace, NButton, NSpin } from 'naive-ui'
import type { CommonModalProps, CommonModalEmits } from '@/components/common/type'

const props = withDefaults(defineProps<CommonModalProps>(), {
  visible: false,
  title: '标题',
  width: '800px',
  height: '500px',
  showFooter: true,
  showClose: true,
  maskClosable: true,
  closable: true,
  loading: false,
})

const emit = defineEmits<CommonModalEmits>()

const visible = computed({
  get: () => props.visible,
  set: value => emit('update:visible', value),
})

const modalStyle = computed(() => {
  const width = typeof props.width === 'number' ? `${props.width}px` : props.width

  return {
    width,
    maxWidth: 'calc(100vw - 40px)',
  }
})

const containerStyle = computed(() => {
  const height = typeof props.height === 'number' ? props.height : parseInt(props.height)
  const maxHeight = Math.min(height, window.innerHeight - 80)

  return {
    maxHeight: `${maxHeight}px`,
    height: `${Math.min(height, 500)}px`,
  }
})

function handleConfirm() {
  emit('confirm')
}

function handleCancel() {
  emit('cancel')
  visible.value = false
}

function handleClose() {
  emit('close')
  visible.value = false
}

function handleMaskClick() {
  if (props.maskClosable) {
    handleClose()
  }
}
</script>
<style scoped>
.common-modal {
  overflow: hidden;
}

:deep(.n-card) {
  max-height: calc(100vh - 40px) !important;
  overflow: hidden !important;
  display: flex !important;
  flex-direction: column !important;
}

:deep(.n-card__header) {
  flex-shrink: 0;
}

:deep(.n-card__content) {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

:deep(.n-card__footer) {
  flex-shrink: 0;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--sv-text-color);
}

.modal-close {
  font-size: 24px;
  color: var(--sv-text-secondary);
  cursor: pointer;
  transition: color 0.2s;
  line-height: 1;
  flex-shrink: 0;
}

.modal-close:hover {
  color: var(--sv-text-color);
}

.modal-container {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-content {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  padding: 16px 0;
}

.modal-content::-webkit-scrollbar {
  width: 6px;
}

.modal-content::-webkit-scrollbar-track {
  background: transparent;
}

.modal-content::-webkit-scrollbar-thumb {
  background: var(--sv-card-border);
  border-radius: 3px;
}

.modal-content::-webkit-scrollbar-thumb:hover {
  background: var(--sv-text-secondary);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  padding: 0;
}
</style>
