<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑指令' : '新增指令'"
    width="560px"
    height="560px"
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
      <NFormItem label="指令标识" path="cmdKey">
        <NInput v-model:value="formValue.cmdKey" placeholder="请输入指令标识" :disabled="isEdit" />
      </NFormItem>

      <NFormItem label="显示名称" path="name">
        <NInput v-model:value="formValue.name" placeholder="请输入显示名称" />
      </NFormItem>

      <NFormItem label="排序" path="sort">
        <NInputNumber
          v-model:value="formValue.sort"
          placeholder="请输入排序"
          :min="0"
          style="width: 100%"
        />
      </NFormItem>

      <NFormItem label="输入参数" path="inputParamsStr">
        <NInput
          v-model:value="inputParamsStr"
          type="textarea"
          placeholder='JSON 格式，如 {"param1": "value1"}'
          :rows="4"
        />
      </NFormItem>

      <NFormItem label="输出参数" path="outputParamsStr">
        <NInput
          v-model:value="outputParamsStr"
          type="textarea"
          placeholder='JSON 格式，如 {"code": 0}'
          :rows="4"
        />
      </NFormItem>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NInputNumber } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { createDeviceCommand, updateDeviceCommand } from '@/api/project-core/device'
import type { DeviceCommandVO, ParamSchema } from '/#/type/project'
import type { FormInst, FormRules } from 'naive-ui'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  deviceId: number
  initialData?: DeviceCommandVO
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

/** 表单值（JSON 字段用字符串编辑，提交前再 parse） */
const formValue = reactive<DeviceCommandVO>({
  cmdKey: '',
  name: '',
  sort: 0,
  inputParams: undefined,
  outputParams: undefined,
})

/** JSON 字段的字符串形式（textarea 编辑用） */
const inputParamsStr = ref('')
const outputParamsStr = ref('')

const rules: FormRules = {
  cmdKey: [
    { required: true, message: '请输入指令标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_]*$/,
      message: '标识以字母开头，只允许字母、数字、下划线',
      trigger: 'blur',
    },
  ],
  name: [{ required: true, message: '请输入显示名称', trigger: 'blur' }],
}

/** 将 JSON 字符串解析为对象，空串返回 undefined */
function parseJson(str: string): ParamSchema | undefined {
  const s = str.trim()
  if (!s) return undefined
  return JSON.parse(s)
}

/** 弹窗打开时初始化表单 */
watch(
  () => props.visible,
  val => {
    if (!val) return
    if (isEdit.value && props.initialData) {
      Object.assign(formValue, { ...props.initialData })
      inputParamsStr.value = formValue.inputParams
        ? JSON.stringify(formValue.inputParams, null, 2)
        : ''
      outputParamsStr.value = formValue.outputParams
        ? JSON.stringify(formValue.outputParams, null, 2)
        : ''
    } else {
      Object.assign(formValue, {
        id: undefined,
        cmdKey: '',
        name: '',
        sort: 0,
        inputParams: undefined,
        outputParams: undefined,
        inherit: false,
      })
      inputParamsStr.value = ''
      outputParamsStr.value = ''
    }
  },
  { immediate: true }
)

async function handleConfirm() {
  try {
    await formRef.value?.validate()

    // 解析 JSON 字段
    let parsedInput: ParamSchema | undefined
    let parsedOutput: ParamSchema | undefined
    try {
      parsedInput = parseJson(inputParamsStr.value)
    } catch {
      window.$message?.error('输入参数必须是合法 JSON')
      return
    }
    try {
      parsedOutput = parseJson(outputParamsStr.value)
    } catch {
      window.$message?.error('输出参数必须是合法 JSON')
      return
    }

    loading.value = true
    const payload: DeviceCommandVO = {
      ...formValue,
      inputParams: parsedInput,
      outputParams: parsedOutput,
    }

    if (isEdit.value) {
      const response = await updateDeviceCommand(props.deviceId, payload)
      if (response.success) {
        window.$message?.success('修改成功')
      } else {
        window.$message?.error('修改失败' + (response.message ? `: ${response.message}` : ''))
        return
      }
    } else {
      const response = await createDeviceCommand(props.deviceId, payload)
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
