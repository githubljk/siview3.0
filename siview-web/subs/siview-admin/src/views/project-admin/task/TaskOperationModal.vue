<template>
  <CommonModal
    :visible="visible"
    :title="title"
    width="700px"
    height="500px"
    :loading="loading"
    @confirm="handleConfirm"
    @cancel="handleCancel"
    @update:visible="handleVisibleUpdate"
  >
    <NForm
      ref="formRef"
      :model="formValue"
      :rules="rules"
      label-placement="left"
      label-width="100px"
    >
      <NFormItem label="目标项目" path="targetSign">
        <NSelect
          v-model:value="formValue.targetSign"
          :options="projectOptions"
          placeholder="请选择目标项目"
          filterable
        />
      </NFormItem>

      <NFormItem label="参考项目" path="referSign">
        <NSelect
          v-model:value="formValue.referSign"
          :options="projectOptions"
          placeholder="请选择参考项目"
          filterable
        />
      </NFormItem>

      <!-- 服务范围 -->
      <NFormItem label="服务范围">
        <div style="width: 100%">
          <NCard
            v-for="(scope, index) in formValue.scopes"
            :key="index"
            size="small"
            style="margin-bottom: 8px"
          >
            <NSpace align="center" :size="8">
              <NInput
                v-model:value="scope.executorCode"
                placeholder="执行服务标识"
                style="width: 180px"
              />
              <NInput
                :value="scope.modules.join(',')"
                placeholder="模块名(逗号分隔)"
                style="width: 240px"
                @update:value="
                  scope.modules = $event
                    ? $event
                        .split(',')
                        .map((s: string) => s.trim())
                        .filter(Boolean)
                    : []
                "
              />
              <NButton quaternary type="error" size="small" @click="removeScope(index)">
                删除
              </NButton>
            </NSpace>
          </NCard>
          <NButton dashed style="width: 100%" @click="addScope"> + 添加服务范围 </NButton>
        </div>
      </NFormItem>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NSelect, NInput, NButton, NSpace, NCard } from 'naive-ui'
import { CommonModal } from '@/components/common'
import {
  importTask,
  exportTask,
  copyTask,
  restoreTask,
  backupTask,
} from '@/api/project-admin/project-task'
import { listProjectInfo } from '@/api/project-admin/project-info'
import type { TaskRequest } from '/#/type/project/project-task'
import type { ProjectInfo } from '/#/type/project/project-info'
import type { FormInst, FormRules } from 'naive-ui'

type OperationType = 'import' | 'export' | 'copy' | 'restore' | 'backup'

const OPERATION_TITLE: Record<OperationType, string> = {
  import: '导入任务',
  export: '导出任务',
  copy: '复制任务',
  restore: '恢复任务',
  backup: '备份任务',
}

const OPERATION_API: Record<OperationType, (data: TaskRequest) => Promise<any>> = {
  import: importTask,
  export: exportTask,
  copy: copyTask,
  restore: restoreTask,
  backup: backupTask,
}

interface Props {
  visible: boolean
  operation: OperationType
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)
const projectOptions = ref<{ label: string; value: string }[]>([])

const title = computed(() => OPERATION_TITLE[props.operation] || '任务操作')

const formValue = reactive<TaskRequest>({
  targetSign: '',
  referSign: '',
  scopes: [],
})

const rules: FormRules = {
  targetSign: [{ required: true, message: '请选择目标项目', trigger: 'change' }],
  referSign: [{ required: true, message: '请选择参考项目', trigger: 'change' }],
}

function addScope() {
  if (!formValue.scopes) formValue.scopes = []
  formValue.scopes.push({ executorCode: '', modules: [] })
}

function removeScope(index: number) {
  formValue.scopes?.splice(index, 1)
}

function resetForm() {
  formValue.targetSign = ''
  formValue.referSign = ''
  formValue.scopes = []
}

async function loadProjects() {
  try {
    const { data } = await listProjectInfo()
    projectOptions.value = (data || []).map((p: ProjectInfo) => ({
      label: `${p.name}（${p.sign}）`,
      value: p.sign!,
    }))
  } catch (error) {
    console.error('加载项目列表失败:', error)
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const apiFn = OPERATION_API[props.operation]
    await apiFn(formValue)

    window.$message?.success('任务已提交')
    emit('update:visible', false)
    emit('submit', true)
  } catch (error: any) {
    console.error('任务提交失败:', error)
    const errorMsg = Array.isArray(error)
      ? error
          .flat()
          .map((e: any) => e?.message || e?.msg || String(e))
          .filter(Boolean)
          .join('; ')
      : error?.message || '任务提交失败'
    window.$message?.error(errorMsg, { duration: 5000 })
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
    if (newVal) {
      resetForm()
      loadProjects()
    }
  }
)
</script>
