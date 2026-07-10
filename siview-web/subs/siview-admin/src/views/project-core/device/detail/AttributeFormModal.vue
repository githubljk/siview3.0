<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑属性' : '新增属性'"
    width="520px"
    height="480px"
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
      label-width="90px"
    >
      <NFormItem label="属性标识" path="attrKey">
        <NInput v-model:value="formValue.attrKey" placeholder="请输入属性标识" :disabled="isEdit" />
      </NFormItem>

      <NFormItem label="显示名称" path="name">
        <NInput v-model:value="formValue.name" placeholder="请输入显示名称" />
      </NFormItem>

      <NFormItem label="数据类型" path="dataType">
        <NSelect
          v-model:value="formValue.dataType"
          :options="DATA_TYPE_OPTIONS"
          placeholder="请选择数据类型"
        />
      </NFormItem>

      <NFormItem label="单位" path="unit">
        <NInput v-model:value="formValue.unit" placeholder="请输入单位（可选）" />
      </NFormItem>

      <NFormItem label="来源" path="source">
        <NSelect
          v-model:value="formValue.source"
          :options="SOURCE_OPTIONS"
          placeholder="请选择来源（可选）"
          clearable
        />
      </NFormItem>

      <NFormItem label="排序" path="sort">
        <NInputNumber
          v-model:value="formValue.sort"
          placeholder="请输入排序"
          :min="0"
          style="width: 100%"
        />
      </NFormItem>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NInputNumber, NSelect } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { createDeviceAttribute, updateDeviceAttribute } from '@/api/project-core/device'
import type { DeviceAttributeVO } from '/#/type/project'
import type { FormInst, FormRules } from 'naive-ui'
import { DATA_TYPE_OPTIONS, SOURCE_OPTIONS, DataTypeEnum } from '@/enums'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  deviceId: number
  initialData?: DeviceAttributeVO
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

const formValue = reactive<DeviceAttributeVO>({
  attrKey: '',
  name: '',
  dataType: DataTypeEnum.STRING,
  unit: '',
  source: undefined,
  sort: 0,
})

const rules: FormRules = {
  attrKey: [
    { required: true, message: '请输入属性标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_]*$/,
      message: '标识以字母开头，只允许字母、数字、下划线',
      trigger: 'blur',
    },
  ],
  name: [{ required: true, message: '请输入显示名称', trigger: 'blur' }],
  dataType: [
    { required: true, type: 'number', message: '请选择数据类型', trigger: ['change', 'blur'] },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    attrKey: '',
    name: '',
    dataType: DataTypeEnum.STRING,
    unit: '',
    source: undefined,
    sort: 0,
    inherit: false,
  })
}

/** 弹窗打开时初始化表单 */
watch(
  () => props.visible,
  val => {
    if (!val) return
    if (isEdit.value && props.initialData) {
      Object.assign(formValue, { ...props.initialData })
    } else {
      resetForm()
    }
  },
  { immediate: true }
)

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    if (isEdit.value) {
      const response = await updateDeviceAttribute(props.deviceId, formValue)
      if (response.success) {
        window.$message?.success('修改成功')
      } else {
        window.$message?.error('修改失败' + (response.message ? `: ${response.message}` : ''))
        return
      }
    } else {
      const response = await createDeviceAttribute(props.deviceId, formValue)
      if (response.success) {
        window.$message?.success('新增成功')
      } else {
        window.$message?.error('新增失败' + (response.message ? `: ${response.message}` : ''))
        return
      }
    }

    emit('update:visible', false)
    emit('submit', true)
  } catch (error: any) {
    if (error?.fields || Array.isArray(error)) {
      const errorMsg = Array.isArray(error)
        ? error
            .map((e: any) => e?.message)
            .filter(Boolean)
            .join('; ')
        : Object.values(error.fields || {})
            .flat()
            .map((e: any) => e?.message)
            .filter(Boolean)
            .join('; ')
      window.$message?.error(errorMsg, { duration: 5000 })
    } else {
      console.error('提交失败:', error)
      window.$message?.error(error?.message || '提交失败')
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
</script>
