<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑字典类型' : '新增字典类型'"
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
          <NFormItem label="字典名称" path="dictName">
            <NInput v-model:value="formValue.dictName" placeholder="请输入字典名称" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="字典类型" path="dictType">
            <NInput
              v-model:value="formValue.dictType"
              placeholder="请输入字典类型"
              :disabled="isEdit"
            />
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

        <NGridItem>
          <NFormItem label="状态">
            <NSelect
              v-model:value="formValue.status"
              :options="statusOptions"
              placeholder="请选择状态"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="备注">
            <NInput
              v-model:value="formValue.remark"
              type="textarea"
              placeholder="请输入备注"
              :rows="3"
            />
          </NFormItem>
        </NGridItem>
      </NGrid>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NSelect, NInputNumber, NGrid, NGridItem } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { getDictTypeDetail, createDictType, updateDictType } from '@/api/system/dict-type'
import type { SysDictType } from '/#/type/system/dict-type'
import type { FormInst, FormRules } from 'naive-ui'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: SysDictType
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

const formValue = reactive<Partial<SysDictType>>({
  dictName: '',
  dictType: '',
  status: 0,
  remark: '',
  sort: 0,
})

const statusOptions = [
  { label: '正常', value: 0 },
  { label: '停用', value: 1 },
]

const rules: FormRules = {
  dictName: [
    { required: true, message: '请输入字典名称', trigger: 'blur' },
    { min: 2, max: 30, message: '字典名称长度为 2-30 个字符', trigger: 'blur' },
  ],
  dictType: [
    { required: true, message: '请输入字典类型', trigger: 'blur' },
    { min: 2, max: 50, message: '字典类型长度为 2-50 个字符', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9_]+$/,
      message: '字典类型只能包含字母、数字和下划线',
      trigger: 'blur',
    },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    dictName: '',
    dictType: '',
    status: 0,
    remark: '',
    sort: 0,
  })
}

async function loadDictTypeData() {
  if (props.mode === 'edit' && props.initialData?.dictType) {
    loading.value = true
    try {
      const { data } = await getDictTypeDetail(props.initialData.dictType)
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载字典类型详情失败:', error)
      window.$message?.error('加载字典类型详情失败')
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
      id: isEdit.value ? formValue.id : undefined,
    } as SysDictType

    if (isEdit.value) {
      await updateDictType(submitData)
      window.$message?.success('修改成功')
    } else {
      await createDictType(submitData)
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
      loadDictTypeData()
    }
  }
)
</script>
