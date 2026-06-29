<template>
  <NModal
    v-model:show="visible"
    preset="card"
    :title="modalTitle"
    :style="{ width: '600px' }"
    :mask-closable="false"
    :close-on-esc="false"
  >
    <NSpin :show="loading">
      <NForm
        ref="formRef"
        :model="formValue"
        :rules="rules"
        label-placement="left"
        label-width="100"
        require-mark-placement="right-hanging"
      >
        <NFormItem label="权限名称" path="permName">
          <NInput v-model:value="formValue.permName" placeholder="请输入权限名称" />
        </NFormItem>



        <NFormItem label="服务编码" path="serviceCode">
          <NInput v-model:value="formValue.serviceCode" placeholder="请输入服务编码（对应应用标识）" />
        </NFormItem>

        <NFormItem label="模块分组" path="module">
          <NInput v-model:value="formValue.module" placeholder="请输入模块分组（用于API分组显示）" />
        </NFormItem>

        <NFormItem label="接口路径" path="url">
          <NInput v-model:value="formValue.url" placeholder="请输入接口路径" />
        </NFormItem>

        <NFormItem label="URI匹配模式" path="uriPattern">
          <NInput v-model:value="formValue.uriPattern" placeholder="请输入URI匹配模式（Ant风格）" />
        </NFormItem>

        <NFormItem label="HTTP方法" path="method">
          <NSelect
            v-model:value="formValue.method"
            :options="HTTP_METHOD_OPTIONS_WITH_ALL"
            placeholder="请选择HTTP方法"
          />
        </NFormItem>

        <NFormItem label="状态" path="status">
          <NRadioGroup v-model:value="formValue.status">
            <NRadio :value="PermissionStatusEnum.NORMAL">正常</NRadio>
            <NRadio :value="PermissionStatusEnum.DISABLED">禁用</NRadio>
          </NRadioGroup>
        </NFormItem>

        <NFormItem label="显示顺序" path="sort">
          <NInputNumber v-model:value="formValue.sort" :min="0" placeholder="请输入显示顺序" />
        </NFormItem>

        <NFormItem label="备注" path="remark">
          <NInput
            v-model:value="formValue.remark"
            type="textarea"
            placeholder="请输入备注"
            :rows="3"
          />
        </NFormItem>
      </NForm>
    </NSpin>

    <template #footer>
      <NSpace justify="end">
        <NButton @click="handleCancel">取消</NButton>
        <NButton type="primary" :loading="submitLoading" @click="handleSubmit">
          确定
        </NButton>
      </NSpace>
    </template>
  </NModal>
</template>

<script setup lang="ts">
import {
  NModal,
  NForm,
  NFormItem,
  NInput,
  NInputNumber,
  NSelect,
  NRadioGroup,
  NRadio,
  NButton,
  NSpace,
  NSpin,
  useMessage,
} from 'naive-ui'
import { computed, ref, watch } from 'vue'
import {
  createPermission,
  updatePermission,
  getPermissionDetail,
} from '@/api/system/permission'
import {
  HTTP_METHOD_OPTIONS_WITH_ALL,
  HttpMethodEnum,
  PermissionStatusEnum,
} from '@/enums/system/permission-enums'
import type { Permission } from '/#/type/system/permission'

const props = defineProps<{
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: Permission
}>()

const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}>()

const message = useMessage()

const visible = computed({
  get: () => props.visible,
  set: (val) => emit('update:visible', val),
})

const modalTitle = computed(() =>
  props.mode === 'add' ? '新增权限' : '编辑权限'
)

const loading = ref(false)
const submitLoading = ref(false)
const formRef = ref()

const formValue = ref<Permission>({
  permName: '',
  serviceCode: '',
  module: '',
  url: '',
  uriPattern: '',
  method: HttpMethodEnum.ALL,
  status: PermissionStatusEnum.NORMAL,
  sort: 0,
  remark: '',
})

const rules = {
  permName: {
    required: true,
    message: '请输入权限名称',
    trigger: ['blur', 'input'],
  },
}

// 监听弹窗打开，加载编辑数据
watch(visible, async (val) => {
  if (val && props.mode === 'edit' && props.initialData?.id) {
    loading.value = true
    try {
      const { data } = await getPermissionDetail(props.initialData.id)
      if (data) {
        formValue.value = { ...data }
      }
    } catch (error) {
      console.error('获取权限详情失败:', error)
      message.error('获取权限详情失败')
      visible.value = false
    } finally {
      loading.value = false
    }
  } else if (val && props.mode === 'add') {
    // 新增时重置表单
    formValue.value = {
      permName: '',
      serviceCode: '',
      module: '',
      url: '',
      uriPattern: '',
      method: HttpMethodEnum.ALL,
      status: PermissionStatusEnum.NORMAL,
      sort: 0,
      remark: '',
    }
  }
})

function handleCancel() {
  visible.value = false
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
  } catch (errors) {
    console.log('表单验证失败:', errors)
    return
  }

  submitLoading.value = true
  try {
    if (props.mode === 'add') {
      await createPermission(formValue.value)
      message.success('创建成功')
    } else {
      await updatePermission(formValue.value)
      message.success('更新成功')
    }
    emit('submit', true)
    visible.value = false
  } catch (error) {
    console.error('保存失败:', error)
    message.error('保存失败')
    emit('submit', false)
  } finally {
    submitLoading.value = false
  }
}
</script>