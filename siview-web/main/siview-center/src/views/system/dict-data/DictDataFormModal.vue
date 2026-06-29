<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑字典值' : '新增字典值'"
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
          <NFormItem label="字典类型">
            <NInput v-model:value="formValue.dictType" disabled placeholder="字典类型" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="字典标签" path="dictLabel">
            <NInput
              v-model:value="formValue.dictLabel"
              placeholder="请输入字典标签"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="字典键值" path="dictValue">
            <NInput
              v-model:value="formValue.dictValue"
              placeholder="请输入字典键值"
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
            <NRadioGroup v-model:value="formValue.status">
              <NRadio :value="0">正常</NRadio>
              <NRadio :value="1">停用</NRadio>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="是否默认">
            <NRadioGroup v-model:value="formValue.isDefault">
              <NRadio :value="0">否</NRadio>
              <NRadio :value="1">是</NRadio>
            </NRadioGroup>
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
import { NForm, NFormItem, NInput, NInputNumber, NGrid, NGridItem, NRadioGroup, NRadio } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { getDictDataDetail, createDictData, updateDictData } from '@/api/system/dict-data'
import type { DictData } from '/#/type/system/dict-data'
import type { FormInst, FormRules } from 'naive-ui'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: DictData
  dictType: string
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

const formValue = reactive<Partial<DictData>>({
  dictType: '',
  dictLabel: '',
  dictValue: '',
  isDefault: 0,
  status: 0,
  sort: 0,
  remark: '',
})

const rules: FormRules = {
  dictLabel: [
    { required: true, message: '请输入字典标签', trigger: 'blur' },
    { min: 1, max: 100, message: '字典标签长度为 1-100 个字符', trigger: 'blur' },
  ],
  dictValue: [
    { required: true, message: '请输入字典键值', trigger: 'blur' },
    { min: 1, max: 100, message: '字典键值长度为 1-100 个字符', trigger: 'blur' },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    dictType: '',
    dictLabel: '',
    dictValue: '',
    isDefault: 0,
    status: 0,
    sort: 0,
    remark: '',
  })
}

async function loadDictData() {
  if (props.mode === 'edit' && props.initialData?.id) {
    loading.value = true
    try {
      const { data } = await getDictDataDetail(props.initialData.id)
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载字典值详情失败:', error)
      window.$message?.error('加载字典值详情失败')
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
  } else {
    resetForm()
    formValue.dictType = props.dictType
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const submitData = {
      ...formValue,
      id: isEdit.value ? formValue.id : undefined,
    } as DictData

    if (isEdit.value) {
      await updateDictData(submitData)
      window.$message?.success('修改成功')
    } else {
      await createDictData(submitData)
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
      loadDictData()
    }
  }
)
</script>