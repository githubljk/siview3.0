<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑事件' : '新增事件'"
    width="560px"
    height="520px"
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
      <NFormItem label="事件标识" path="eventKey">
        <NInput v-model:value="formValue.eventKey" placeholder="请输入事件标识" :disabled="isEdit" />
      </NFormItem>

      <NFormItem label="显示名称" path="name">
        <NInput v-model:value="formValue.name" placeholder="请输入显示名称" />
      </NFormItem>

      <NFormItem label="事件类型" path="eventType">
        <NSelect
          v-model:value="formValue.eventType"
          :options="EVENT_TYPE_OPTIONS"
          placeholder="请选择事件类型"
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

      <NFormItem label="事件参数" path="paramsStr">
        <NInput
          v-model:value="paramsStr"
          type="textarea"
          placeholder='JSON 格式，如 {"level": 1}'
          :rows="4"
        />
      </NFormItem>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NInputNumber, NSelect } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { createDeviceEvent, updateDeviceEvent } from '@/api/project-core/device'
import type { DeviceEventVO, ParamSchema } from '/#/type/project'
import type { FormInst, FormRules } from 'naive-ui'
import { EVENT_TYPE_OPTIONS, EventTypeEnum } from '@/enums'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  deviceId: number
  initialData?: DeviceEventVO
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

const formValue = reactive<DeviceEventVO>({
  eventKey: '',
  name: '',
  eventType: EventTypeEnum.INFO,
  sort: 0,
  params: undefined,
})

/** JSON 字段的字符串形式（textarea 编辑用） */
const paramsStr = ref('')

const rules: FormRules = {
  eventKey: [
    { required: true, message: '请输入事件标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_]*$/,
      message: '标识以字母开头，只允许字母、数字、下划线',
      trigger: 'blur',
    },
  ],
  name: [{ required: true, message: '请输入显示名称', trigger: 'blur' }],
  eventType: [
    { required: true, type: 'number', message: '请选择事件类型', trigger: ['change', 'blur'] },
  ],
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
      paramsStr.value = formValue.params ? JSON.stringify(formValue.params, null, 2) : ''
    } else {
      Object.assign(formValue, {
        id: undefined,
        eventKey: '',
        name: '',
        eventType: EventTypeEnum.INFO,
        sort: 0,
        params: undefined,
        inherit: false,
      })
      paramsStr.value = ''
    }
  },
  { immediate: true }
)

async function handleConfirm() {
  try {
    await formRef.value?.validate()

    // 解析 JSON 参数
    let parsedParams: ParamSchema | undefined
    try {
      parsedParams = parseJson(paramsStr.value)
    } catch {
      window.$message?.error('事件参数必须是合法 JSON')
      return
    }

    loading.value = true
    const payload: DeviceEventVO = {
      ...formValue,
      params: parsedParams,
    }

    if (isEdit.value) {
      const response = await updateDeviceEvent(props.deviceId, payload)
      if (response.success) {
        window.$message?.success('修改成功')
      } else {
        window.$message?.error('修改失败' + (response.message ? `: ${response.message}` : ''))
        return 
      }
    } else {
      const response = await createDeviceEvent(props.deviceId, payload)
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
        ? error.map((e: any) => e?.message).filter(Boolean).join('; ')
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
