<template>
  <div class="project-preview-image" :style="wrapperStyle">
    <!-- 无 sign：提示先填写标识（新增项目未填标识时） -->
    <span v-if="!sign" class="preview-tip">请先填写项目标识</span>

    <!-- 占位图：无 sign 时不发请求 -->
    <div v-else-if="!shouldFetch" class="preview-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      </svg>
    </div>

    <!-- 加载中 -->
    <NSpin v-else-if="loading" size="small" />

    <!-- 有图：展示 NImage -->
    <NImage
      v-else-if="objectUrl"
      :src="objectUrl"
      :width="width"
      :height="height"
      object-fit="cover"
      :preview-disabled="!previewable"
      :style="imageStyle"
    />

    <!-- 拉取失败回退占位图 -->
    <div v-else class="preview-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NImage, NSpin } from 'naive-ui'
import { debounce } from 'lodash-es'
import { getProjectPreviewImage } from '@/api/project-admin/project-info'

interface Props {
  /** 项目标识 */
  sign?: string
  /** 刷新键，值变化时强制重新拉取（上传成功后用） */
  refreshKey?: number
  /** 图片显示宽度 px */
  width?: number
  /** 图片显示高度 px */
  height?: number
  /** 是否支持点击预览大图 */
  previewable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  sign: '',
  refreshKey: 0,
  width: 48,
  height: 48,
  previewable: true,
})

const objectUrl = ref('')
const loading = ref(false)
const fetchGeneration = ref(0)

/** 容器样式：固定尺寸，居中内容 */
const wrapperStyle = computed(() => ({
  width: `${props.width}px`,
  height: `${props.height}px`,
}))

/** 图片样式：圆角 */
const imageStyle = computed(() => ({
  borderRadius: '6px',
}))

/** 是否应该发起拉取：sign 有值即可，后端无图时返回空 Blob，组件展示占位图 */
const shouldFetch = computed(() => !!props.sign)

/** 拉取预览图并转为 objectURL */
async function fetchPreview() {
  if (!shouldFetch.value) {
    fetchGeneration.value++
    clearObjectUrl()
    loading.value = false
    return
  }
  const gen = ++fetchGeneration.value
  loading.value = true
  try {
    const blob = await getProjectPreviewImage(props.sign)
    if (gen !== fetchGeneration.value) return
    clearObjectUrl()
    if (blob && blob.size > 0) {
      objectUrl.value = URL.createObjectURL(blob)
    } else {
      objectUrl.value = ''
    }
  } catch {
    if (gen !== fetchGeneration.value) return
    clearObjectUrl()
    objectUrl.value = ''
  } finally {
    if (gen === fetchGeneration.value) {
      loading.value = false
    }
  }
}

/** 清理旧的 objectURL，避免内存泄漏 */
function clearObjectUrl() {
  if (objectUrl.value) {
    URL.revokeObjectURL(objectUrl.value)
    objectUrl.value = ''
  }
}

/** 防抖拉取：sign 频繁变化时（如输入框逐字输入）只发最后一次请求 */
const debouncedFetchPreview = debounce(fetchPreview, 300)

/** 监听 sign / refreshKey 变化，重新拉取 */
watch(
  () => [props.sign, props.refreshKey] as const,
  () => {
    debouncedFetchPreview()
  },
  { immediate: true }
)

/** 组件卸载前清理 objectURL，并使在途请求失效 */
onBeforeUnmount(() => {
  debouncedFetchPreview.cancel()
  fetchGeneration.value++
  clearObjectUrl()
})
</script>

<style scoped>
.project-preview-image {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.preview-tip {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
}

.preview-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: #f5f5f5;
  border-radius: 6px;
  color: #d1d5db;
}

.preview-placeholder svg {
  width: 60%;
  height: 60%;
}
</style>
