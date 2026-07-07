<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑设备' : '新增设备'"
    width="600px"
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
      label-width="100px"
    >
      <NFormItem label="设备名称" path="name">
        <NInput v-model:value="formValue.name" placeholder="请输入设备名称" />
      </NFormItem>

      <NFormItem label="设备标识" path="sign">
        <NInput v-model:value="formValue.sign" placeholder="请输入设备标识" :disabled="isEdit" />
      </NFormItem>

      <NFormItem label="来源产品" path="productId">
        <NSelect
          v-model:value="formValue.productId"
          :options="productOptions"
          placeholder="请选择来源产品"
          :disabled="isEdit"
          filterable
        />
      </NFormItem>

      <NFormItem label="设备类型" path="deviceType">
        <NSelect
          v-model:value="formValue.deviceType"
          :options="DEVICE_TYPE_OPTIONS"
          placeholder="请选择设备类型"
        />
      </NFormItem>

      <NFormItem v-if="formValue.deviceType === DeviceTypeEnum.SUB" label="父设备" path="parentId">
        <NSelect
          v-model:value="formValue.parentId"
          :options="parentDeviceOptions"
          placeholder="请选择父设备（网关设备）"
          clearable
          filterable
        />
      </NFormItem>

      <NFormItem label="显示顺序" path="sort">
        <NInputNumber
          v-model:value="formValue.sort"
          placeholder="请输入显示顺序"
          :min="0"
          style="width: 100%"
        />
      </NFormItem>

      <NFormItem label="状态" path="status">
        <NSwitch
          :value="formValue.status !== StatusEnum.FORBIDDEN"
          @update:value="formValue.status = $event ? StatusEnum.NORMAL : StatusEnum.FORBIDDEN"
        />
      </NFormItem>

      <NFormItem label="描述" path="description">
        <NInput
          v-model:value="formValue.description"
          type="textarea"
          placeholder="请输入描述"
          :rows="3"
        />
      </NFormItem>

      <NFormItem label="备注" path="remark">
        <NInput
          v-model:value="formValue.remark"
          type="textarea"
          placeholder="请输入备注"
          :rows="2"
        />
      </NFormItem>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NInputNumber, NSelect, NSwitch } from 'naive-ui'
import { CommonModal } from '@/components/common'
import {
  createDevice,
  updateDevice,
  getDeviceDetail,
  listDevice,
} from '@/api/project-core/device'
import { listProduct } from '@/api/project-core/product'
import type { DeviceVO, ProductVO } from '/#/type/project'
import type { FormInst, FormRules, SelectOption } from 'naive-ui'
import { StatusEnum, DEVICE_TYPE_OPTIONS, DeviceTypeEnum } from '@/enums'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: DeviceVO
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

/** 产品选项 */
const productOptions = ref<SelectOption[]>([])
/** 父设备选项（仅网关设备） */
const parentDeviceOptions = ref<SelectOption[]>([])

const formValue = reactive<DeviceVO>({
  id: undefined,
  name: '',
  sign: '',
  productId: undefined as unknown as number,
  deviceType: DeviceTypeEnum.DIRECT,
  parentId: undefined,
  description: '',
  status: StatusEnum.NORMAL,
  sort: 0,
  remark: '',
})

/** 加载产品选项 */
async function loadProductOptions() {
  try {
    const { data } = await listProduct()
    productOptions.value = (data || []).map((p: ProductVO) => ({
      label: p.name,
      value: p.id!,
    }))
  } catch (error) {
    console.error('加载产品选项失败:', error)
  }
}

/** 加载父设备选项（网关设备） */
async function loadParentDeviceOptions() {
  try {
    const { data } = await listDevice({ deviceType: DeviceTypeEnum.GATEWAY })
    parentDeviceOptions.value = (data || []).map((d: DeviceVO) => ({
      label: d.name,
      value: d.id!,
    }))
  } catch (error) {
    console.error('加载父设备选项失败:', error)
  }
}

const rules: FormRules = {
  name: [
    { required: true, message: '请输入设备名称', trigger: 'blur' },
    { min: 2, max: 50, message: '设备名称长度为 2-50 个字符', trigger: 'blur' },
  ],
  sign: [
    { required: true, message: '请输入设备标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_-]*$/,
      message: '标识以字母开头，只允许字母、数字、下划线、横线',
      trigger: 'blur',
    },
  ],
  productId: [
    { required: true, message: '请选择来源产品', trigger: 'change' },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    name: '',
    sign: '',
    productId: undefined,
    deviceType: DeviceTypeEnum.DIRECT,
    parentId: undefined,
    description: '',
    status: StatusEnum.NORMAL,
    sort: 0,
    remark: '',
  })
}

async function loadData() {
  loading.value = true
  try {
    await Promise.all([loadProductOptions(), loadParentDeviceOptions()])
    if (isEdit.value && props.initialData?.id) {
      const { data } = await getDeviceDetail(props.initialData.id)
      if (data) {
        Object.assign(formValue, {
          ...data,
          status: data.status ?? StatusEnum.NORMAL,
        })
      }
    } else {
      resetForm()
    }
  } catch (error) {
    console.error('加载设备表单数据失败:', error)
    window.$message?.error('加载设备表单数据失败')
    emit('update:visible', false)
  } finally {
    loading.value = false
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    // 直连设备不需要父设备
    if (formValue.deviceType !== DeviceTypeEnum.SUB) {
      formValue.parentId = undefined
    }

    if (isEdit.value) {
      await updateDevice(formValue)
      window.$message?.success('修改成功')
    } else {
      await createDevice(formValue)
      window.$message?.success('新增成功')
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

watch(
  () => props.visible,
  newVal => {
    if (newVal) loadData()
  }
)
</script>
