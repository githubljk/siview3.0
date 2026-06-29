<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑服务' : '新增服务'"
    width="600px"
    height="400px"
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
      <NFormItem label="服务编码" path="serviceCode">
        <NInput
          v-model:value="formValue.serviceCode"
          placeholder="请输入服务编码"
          :disabled="isEdit"
        />
      </NFormItem>

      <NFormItem label="服务名称" path="serviceName">
        <NInput
          v-model:value="formValue.serviceName"
          placeholder="请输入服务名称"
        />
      </NFormItem>

      <NFormItem label="显示顺序">
        <NInputNumber
          v-model:value="formValue.sort"
          placeholder="请输入显示顺序"
          :min="0"
          style="width: 100%"
        />
      </NFormItem>

      <NFormItem label="状态">
        <NSelect
          v-model:value="formValue.status"
          :options="statusOptions"
          placeholder="请选择状态"
        />
      </NFormItem>

      <NFormItem label="备注">
        <NInput
          v-model:value="formValue.remark"
          type="textarea"
          placeholder="请输入备注"
          :rows="3"
        />
      </NFormItem>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NSelect, NInputNumber } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { getServiceDetail, createService, updateService } from '@/api/system/service'
import type { Service } from '/#/type/system/service'
import type { FormInst, FormRules } from 'naive-ui'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: Service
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

const formValue = reactive<Partial<Service>>({
  serviceCode: '',
  serviceName: '',
  status: 0,
  sort: 0,
  remark: '',
})

const statusOptions = [
  { label: '正常', value: 0 },
  { label: '停用', value: 1 },
]

const rules: FormRules = {
  serviceCode: [
    { required: true, message: '请输入服务编码', trigger: 'blur' },
    { min: 2, max: 50, message: '服务编码长度为 2-50 个字符', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_-]+$/, message: '服务编码只能包含字母、数字、下划线和横线', trigger: 'blur' },
  ],
  serviceName: [
    { required: true, message: '请输入服务名称', trigger: 'blur' },
    { min: 2, max: 50, message: '服务名称长度为 2-50 个字符', trigger: 'blur' },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    serviceCode: '',
    serviceName: '',
    status: 0,
    sort: 0,
    remark: '',
  })
}

async function loadServiceData() {
  if (props.mode === 'edit' && props.initialData?.serviceCode) {
    loading.value = true
    try {
      const { data } = await getServiceDetail(props.initialData.serviceCode)
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载服务详情失败:', error)
      window.$message?.error('加载服务详情失败')
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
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
    } as Service

    if (isEdit.value) {
      await updateService(submitData)
      window.$message?.success('修改成功')
    } else {
      await createService(submitData)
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
      loadServiceData()
    }
  }
)
</script>