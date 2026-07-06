<template>
  <CommonModal
    :visible="visible"
    title="上传文件"
    width="500px"
    height="320px"
    :loading="loading"
    @confirm="handleConfirm"
    @cancel="handleCancel"
    @update:visible="handleVisibleUpdate"
  >
    <NUpload
      ref="uploadRef"
      :default-upload="false"
      :max="1"
      accept="*"
      @change="handleFileChange"
    >
      <NUploadDragger>
        <div style="margin-bottom: 12px">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width: 40px; height: 40px; color: var(--text-secondary)">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </div>
        <p style="font-size: 14px; margin: 0">点击或拖拽文件到此处上传</p>
        <p style="font-size: 12px; color: var(--text-tertiary); margin: 4px 0 0 0">支持单个文件上传</p>
      </NUploadDragger>
    </NUpload>
  </CommonModal>
</template>

<script setup lang="ts">
import { NUpload, NUploadDragger } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { uploadProjectFile } from '@/api/project-core/project-file'
import type { UploadInst, UploadFileInfo } from 'naive-ui'

interface Props {
  visible: boolean
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const uploadRef = ref<UploadInst | null>(null)
const loading = ref(false)
const selectedFile = ref<File | null>(null)

/** 文件选择变化 */
function handleFileChange(options: { fileList: UploadFileInfo[] }) {
  const fileList = options.fileList
  if (fileList.length > 0 && fileList[0].file) {
    selectedFile.value = fileList[0].file
  } else {
    selectedFile.value = null
  }
}

/** 确认上传 */
async function handleConfirm() {
  if (!selectedFile.value) {
    window.$message?.warning('请先选择文件')
    return
  }
  loading.value = true
  try {
    await uploadProjectFile(selectedFile.value)
    window.$message?.success('上传成功')
    emit('update:visible', false)
    emit('submit', true)
    selectedFile.value = null
    uploadRef.value?.clear()
  } catch (error) {
    console.error('上传文件失败:', error)
    window.$message?.error('上传文件失败')
  } finally {
    loading.value = false
  }
}

function handleCancel() {
  emit('update:visible', false)
}

function handleVisibleUpdate(value: boolean) {
  if (!value) {
    selectedFile.value = null
    uploadRef.value?.clear()
  }
  emit('update:visible', value)
}
</script>
