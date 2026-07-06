<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑服务配置' : '新增服务配置'"
    width="600px"
    height="450px"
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
      <NFormItem label="服务标识" path="serviceCode">
        <NInput
          v-model:value="formValue.serviceCode"
          placeholder="请输入服务标识"
          :disabled="isEdit"
        />
      </NFormItem>

      <NFormItem label="模块列表" path="modules">
        <div class="modules-container">
          <NSpace vertical :size="8" style="width: 100%">
            <div v-for="(_, index) in formValue.modules" :key="index" class="module-row">
              <NInput
                v-model:value="formValue.modules![index]"
                placeholder="请输入模块名称"
                style="flex: 1"
              />
              <NButton quaternary type="error" size="small" @click="removeModule(index)">
                删除
              </NButton>
            </div>
          </NSpace>
          <NButton dashed style="width: 100%; margin-top: 8px" @click="addModule">
            + 添加模块
          </NButton>
        </div>
      </NFormItem>

      <NFormItem label="显示顺序" path="sort">
        <NInputNumber
          v-model:value="formValue.sort"
          placeholder="请输入显示顺序"
          :min="0"
          style="width: 100%"
        />
      </NFormItem>

      <NFormItem v-if="isEdit" label="状态" path="status">
        <NSwitch
          :value="formValue.status === StatusEnum.NORMAL"
          checked-value="正常"
          unchecked-value="停用"
          @update:value="formValue.status = $event ? StatusEnum.NORMAL : StatusEnum.FORBIDDEN"
        />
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
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NInputNumber, NButton, NSpace, NSwitch } from 'naive-ui'
import { CommonModal } from '@/components/common'
import {
  createServiceConfig,
  updateServiceConfig,
  getServiceConfigDetail,
} from '@/api/project-admin/project-service-config'
import type { ProjectServiceConfig } from '/#/type/project'
import type { FormInst, FormRules } from 'naive-ui'
import { StatusEnum } from '@/enums'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: ProjectServiceConfig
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

const formValue = reactive<ProjectServiceConfig>({
  id: undefined,
  serviceCode: '',
  modules: [],
  status: StatusEnum.NORMAL,
  sort: 0,
  remark: '',
})

/** 表单校验规则 */
const rules: FormRules = {
  serviceCode: [
    { required: true, message: '请输入服务标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_-]*$/,
      message: '标识以字母开头，只允许字母、数字、下划线、横线',
      trigger: 'blur',
    },
  ],
}

/** 添加模块 */
function addModule() {
  if (!formValue.modules) formValue.modules = []
  formValue.modules.push('')
}

/** 删除模块 */
function removeModule(index: number) {
  formValue.modules?.splice(index, 1)
}

/** 重置表单 */
function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    serviceCode: '',
    modules: [],
    status: StatusEnum.NORMAL,
    sort: 0,
    remark: '',
  })
}

/** 加载数据 */
async function loadData() {
  if (isEdit.value && props.initialData?.id) {
    loading.value = true
    try {
      const { data } = await getServiceConfigDetail(props.initialData.id)
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载服务配置详情失败:', error)
      window.$message?.error('加载服务配置详情失败', { duration: 5000 })
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
  } else {
    resetForm()
  }
}

/** 确认提交 */
async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    // 过滤空模块
    const submitData = {
      ...formValue,
      modules: formValue.modules?.filter(m => m.trim()) || [],
    }

    if (isEdit.value) {
      await updateServiceConfig(submitData)
      window.$message?.success('修改成功')
    } else {
      await createServiceConfig(submitData)
      window.$message?.success('新增成功')
    }

    emit('update:visible', false)
    emit('submit', true)
  } catch (error: any) {
    console.error('提交失败:', error)
    const errorMsg = Array.isArray(error)
      ? error
          .flat()
          .map((e: any) => e?.message || e?.msg || String(e))
          .filter(Boolean)
          .join('; ')
      : error?.message || '提交失败'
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
    if (newVal) loadData()
  }
)
</script>

<style scoped>
.modules-container {
  width: 100%;
}

.module-row {
  display: flex;
  gap: 8px;
  align-items: center;
}
</style>
