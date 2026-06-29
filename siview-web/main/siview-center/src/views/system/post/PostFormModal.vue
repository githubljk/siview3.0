<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑岗位' : '新增岗位'"
    width="700px"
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
      <NGrid :cols="2" :x-gap="24">
        <NGridItem>
          <NFormItem label="岗位名称" path="postName">
            <NInput v-model:value="formValue.postName" placeholder="请输入岗位名称" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="岗位编码" path="postCode">
            <NInput
              v-model:value="formValue.postCode"
              placeholder="请输入岗位编码"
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
import { getPostDetail, createPost, updatePost } from '@/api/system/post'
import type { Post } from '/#/type/system/post'
import type { FormInst, FormRules } from 'naive-ui'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: Post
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

const formValue = reactive<Partial<Post>>({
  postName: '',
  postCode: '',
  status: 0,
  remark: '',
  sort: 0,
})

const statusOptions = [
  { label: '正常', value: 0 },
  { label: '停用', value: 1 },
]

const rules: FormRules = {
  postName: [
    { required: true, message: '请输入岗位名称', trigger: 'blur' },
    { min: 2, max: 30, message: '岗位名称长度为 2-30 个字符', trigger: 'blur' },
  ],
  postCode: [
    { required: true, message: '请输入岗位编码', trigger: 'blur' },
    { min: 2, max: 50, message: '岗位编码长度为 2-50 个字符', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9_]+$/,
      message: '岗位编码只能包含字母、数字和下划线',
      trigger: 'blur',
    },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    postName: '',
    postCode: '',
    status: 0,
    remark: '',
    sort: 0,
  })
}

async function loadPostData() {
  if (props.mode === 'edit' && props.initialData?.id) {
    loading.value = true
    try {
      const { data } = await getPostDetail(props.initialData.id)
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载岗位详情失败:', error)
      window.$message?.error('加载岗位详情失败')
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
    } as Post

    if (isEdit.value) {
      await updatePost(submitData)
      window.$message?.success('修改成功')
    } else {
      await createPost(submitData)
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
      loadPostData()
    }
  }
)
</script>