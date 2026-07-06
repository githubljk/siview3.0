<template>
  <CommonModal
    :visible="visible"
    title="任务详情"
    width="800px"
    height="600px"
    :show-footer="false"
    :loading="loading"
    @cancel="handleCancel"
    @update:visible="handleVisibleUpdate"
  >
    <NDescriptions :column="2" bordered label-placement="left">
      <NDescriptionsItem label="执行ID">{{ detail.id }}</NDescriptionsItem>
      <NDescriptionsItem label="定义ID">{{ detail.definitionId || '-' }}</NDescriptionsItem>
      <NDescriptionsItem label="目标项目">{{ detail.targetSign }}</NDescriptionsItem>
      <NDescriptionsItem label="参考项目">{{ detail.referSign }}</NDescriptionsItem>
      <NDescriptionsItem label="任务编码">{{ detail.taskCode || '-' }}</NDescriptionsItem>
      <NDescriptionsItem label="发布服务">{{ detail.publisherCode || '-' }}</NDescriptionsItem>
      <NDescriptionsItem label="执行服务">
        <NSpace v-if="detail.executors?.length" :size="4">
          <NTag v-for="e in detail.executors" :key="e" size="small" type="info">{{ e }}</NTag>
        </NSpace>
        <span v-else>-</span>
      </NDescriptionsItem>
      <NDescriptionsItem label="操作人">{{ detail.operator || '-' }}</NDescriptionsItem>
      <NDescriptionsItem label="开始时间">{{ detail.startTime || '-' }}</NDescriptionsItem>
      <NDescriptionsItem label="完成时间">{{ detail.finishTime || '-' }}</NDescriptionsItem>
    </NDescriptions>

    <!-- 服务范围 -->
    <NDivider title-placement="left">服务范围</NDivider>
    <div v-if="detail.scopes?.length">
      <NCard
        v-for="(scope, idx) in detail.scopes"
        :key="idx"
        size="small"
        style="margin-bottom: 8px"
      >
        <NSpace align="center">
          <NTag type="info" size="small">{{ scope.executorCode }}</NTag>
          <NSpace v-if="scope.modules?.length" :size="4">
            <NTag v-for="m in scope.modules" :key="m" size="small">{{ m }}</NTag>
          </NSpace>
        </NSpace>
      </NCard>
    </div>
    <NEmpty v-else description="暂无服务范围" />

    <!-- 状态信息 -->
    <NDivider title-placement="left">执行状态</NDivider>
    <div v-if="hasStatusMap">
      <NCard
        v-for="(status, service) in detail.statusMap"
        :key="service"
        size="small"
        style="margin-bottom: 8px"
      >
        <NSpace align="center" :size="16">
          <NTag type="info" size="small">{{ service }}</NTag>
          <NTag :type="getStatusTagType(status)" size="small">{{ status }}</NTag>
          <span
            v-if="detail.errorMap?.[service]"
            style="color: var(--error-color); font-size: 12px"
          >
            {{ detail.errorMap[service] }}
          </span>
        </NSpace>
      </NCard>
    </div>
    <NEmpty v-else description="暂无状态信息" />
  </CommonModal>
</template>

<script setup lang="ts">
import { NDescriptions, NDescriptionsItem, NDivider, NCard, NSpace, NTag, NEmpty } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { getTaskDetail } from '@/api/project-admin/project-task'
import type { TaskExecutionVO } from '/#/type/project/project-task'

interface Props {
  visible: boolean
  executionId?: string
}

interface Emits {
  (e: 'update:visible', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)
const detail = ref<TaskExecutionVO>({
  id: '',
  definitionId: '',
  targetSign: '',
  referSign: '',
  taskCode: '',
  publisherCode: '',
  executors: [],
  scopes: [],
  payload: {},
  operator: '',
  startTime: '',
  finishTime: '',
  statusMap: {},
  errorMap: {},
  resultMap: {},
})

const hasStatusMap = computed(
  () => detail.value.statusMap && Object.keys(detail.value.statusMap).length > 0
)

function getStatusTagType(status: string): 'info' | 'warning' | 'success' | 'error' {
  const map: Record<string, 'info' | 'warning' | 'success' | 'error'> = {
    CHECKING: 'info',
    EXECUTING: 'warning',
    SUCCESS: 'success',
    FAILED: 'error',
  }
  return map[status] || ('default' as any)
}

async function loadData() {
  if (!props.executionId) return
  loading.value = true
  try {
    const { data } = await getTaskDetail(props.executionId)
    if (data) {
      detail.value = data
    }
  } catch (error) {
    console.error('加载任务详情失败:', error)
    window.$message?.error('加载任务详情失败')
  } finally {
    loading.value = false
  }
}

function handleCancel() {
  emit('update:visible', false)
}

function handleVisibleUpdate(value: boolean) {
  emit('update:visible', value)
}

watch(
  () => props.visible,
  newVal => {
    if (newVal) loadData()
  }
)
</script>
