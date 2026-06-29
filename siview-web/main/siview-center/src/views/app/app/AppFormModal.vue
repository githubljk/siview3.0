<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑应用' : '新增应用'"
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
      <NGrid :cols="2" :x-gap="24">
        <NGridItem>
          <NFormItem label="应用标识" path="appKey">
            <NInput
              v-model:value="formValue.appKey"
              placeholder="请输入应用标识"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="应用名称" path="appName">
            <NInput v-model:value="formValue.appName" placeholder="请输入应用名称" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="前端框架">
            <NInput v-model:value="formValue.framework" placeholder="如 Vue、React" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="构建工具">
            <NInput v-model:value="formValue.buildTool" placeholder="如 Vite、Webpack" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="开发语言">
            <NInput v-model:value="formValue.language" placeholder="如 TypeScript" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="显示顺序">
            <NInputNumber
              v-model:value="formValue.sort"
              placeholder="请输入显示顺序"
              :min="0"
              style="width: 100%"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="描述">
            <NInput
              v-model:value="formValue.description"
              type="textarea"
              placeholder="请输入应用描述"
              :rows="2"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="备注">
            <NInput
              v-model:value="formValue.remark"
              type="textarea"
              placeholder="请输入备注"
              :rows="2"
            />
          </NFormItem>
        </NGridItem>
      </NGrid>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NInputNumber, NGrid, NGridItem } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { insertApp, updateApp } from '@/api/system/app'
import type { AppVO } from '/#/type/system/app'
import type { FormInst, FormRules } from 'naive-ui'
import { StatusEnum } from '@/enums'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: AppVO
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)

const isEdit = computed(() => props.mode === 'edit')

const formValue = reactive<Partial<AppVO>>({
  appKey: '',
  appName: '',
  description: '',
  framework: '',
  buildTool: '',
  language: '',
  status: StatusEnum.NORMAL,
  remark: '',
  sort: 0,
})

const rules: FormRules = {
  appKey: [
    { required: true, message: '请输入应用标识', trigger: 'blur' },
    { min: 2, max: 50, message: '应用标识长度为 2-50 个字符', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9_-]+$/,
      message: '应用标识只能包含字母、数字、下划线和横线',
      trigger: 'blur',
    },
  ],
  appName: [
    { required: true, message: '请输入应用名称', trigger: 'blur' },
    { min: 2, max: 50, message: '应用名称长度为 2-50 个字符', trigger: 'blur' },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    appKey: '',
    appName: '',
    description: '',
    framework: '',
    buildTool: '',
    language: '',
    status: StatusEnum.NORMAL,
    remark: '',
    sort: 0,
  })
}

async function loadAppData() {
  if (props.mode === 'edit' && props.initialData) {
    Object.assign(formValue, props.initialData)
  } else {
    resetForm()
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const submitData = {
      ...formValue,
    } as AppVO

    if (isEdit.value) {
      await updateApp(submitData)
      window.$message?.success('修改成功')
    } else {
      await insertApp(submitData)
      window.$message?.success('新增成功')
    }

    emit('update:visible', false)
    emit('submit', true)
  } catch (error) {
    console.error('提交失败:', error)
    if (error !== false) {
      window.$message?.error('提交失败')
    }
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
      loadAppData()
    }
  }
)
</script>