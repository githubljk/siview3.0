<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑分支' : '新增分支'"
    width="700px"
    height="550px"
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
        <!-- 新增模式时显示应用选择（已传入appKey时禁用） -->
        <NGridItem :span="2" v-if="!isEdit">
          <NFormItem label="所属应用" path="appKey">
            <NSelect
              v-if="!appKey"
              v-model:value="formValue.appKey"
              :options="appOptions"
              placeholder="请选择应用"
              filterable
              style="width: 100%"
            />
            <NInput
              v-else
              :value="appName || appKey"
              disabled
            />
          </NFormItem>
        </NGridItem>

        <!-- 编辑模式时显示应用信息（不可修改） -->
        <NGridItem :span="2" v-if="isEdit">
          <NFormItem label="所属应用">
            <NInput :value="appName || appKey" disabled />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="分支标识" path="branchKey">
            <NInput
              v-model:value="formValue.branchKey"
              placeholder="请输入分支标识"
              :disabled="isEdit"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="分支名称" path="branchName">
            <NInput v-model:value="formValue.branchName" placeholder="请输入分支名称" />
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="入口地址" path="url">
            <NInput v-model:value="formValue.url" placeholder="请输入入口URL，如 http://localhost:3001" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="是否主分支">
            <NRadioGroup v-model:value="formValue.isMain">
              <NSpace>
                <NRadio :value="1">主分支</NRadio>
                <NRadio :value="0">普通分支</NRadio>
              </NSpace>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="可见性">
            <NRadioGroup v-model:value="formValue.visibility" @update:value="handleVisibilityChange">
              <NSpace>
                <NRadio :value="0">公开</NRadio>
                <NRadio :value="1">私有</NRadio>
              </NSpace>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2" v-if="formValue.visibility === 1">
          <NFormItem label="开发人员">
            <NSelect
              v-model:value="formValue.developers"
              :options="userOptions"
              multiple
              filterable
              placeholder="选择开发人员（私有分支）"
              tag
              :max-tag-count="5"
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
              <NSpace>
                <NRadio :value="0">正常</NRadio>
                <NRadio :value="1">禁用</NRadio>
              </NSpace>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="备注">
            <NInput
              v-model:value="formValue.remark"
              type="textarea"
              placeholder="请输入备注"
              :rows="2"
            />
          </NFormItem>
        </NGridItem>
      </NGrid>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NInputNumber, NGrid, NGridItem, NRadioGroup, NRadio, NSpace, NSelect } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { insertAppBranch, updateAppBranch } from '@/api/system/app-branch'
import { listAllUser } from '@/api/system/user'
import type { AppBranchVO } from '/#/type/system/app'
import type { User } from '/#/type/system/user'
import type { FormInst, FormRules } from 'naive-ui'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  /** 应用选项列表（新增模式使用） */
  appOptions?: Array<{ label: string; value: string }>
  /** 当前应用 key */
  appKey: string
  /** 应用名称（编辑模式显示） */
  appName?: string
  /** 编辑模式：已获取的分支详情数据 */
  initialData?: AppBranchVO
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

const formValue = reactive<Partial<AppBranchVO>>({
  id: undefined,
  appKey: '',
  branchKey: '',
  branchName: '',
  url: '',
  isMain: 0,
  visibility: 0,
  developers: [],
  status: 0,
  remark: '',
  sort: 0,
})

// 用户选项（私有分支开发人员选择）
const userOptions = ref<Array<{ label: string; value: string }>>([])

/** 加载用户列表 */
async function loadUserList() {
  try {
    const { data } = await listAllUser()
    userOptions.value = (data || []).map((user: User) => ({
      label: user.nickName || user.userName || '',
      value: user.userName || '',
    }))
  } catch (error) {
    console.error('加载用户列表失败:', error)
    userOptions.value = []
  }
}

const rules: FormRules = {
  appKey: [
    { required: true, message: '请选择应用', trigger: 'change' },
  ],
  branchKey: [
    { required: true, message: '请输入分支标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9_-]+$/,
      message: '分支标识只能包含字母、数字、下划线和横线',
      trigger: 'blur',
    },
  ],
  branchName: [
    { required: true, message: '请输入分支名称', trigger: 'blur' },
  ],
  url: [
    { required: true, message: '请输入入口URL', trigger: 'blur' },
  ],
}

function handleVisibilityChange(value: number) {
  // 切换为公开时清空开发人员列表
  if (value === 0) {
    formValue.developers = []
  }
}

function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    appKey: '',
    branchKey: '',
    branchName: '',
    url: '',
    isMain: 0,
    visibility: 0,
    developers: [],
    status: 0,
    remark: '',
    sort: 0,
  })
}

function initFormData() {
  resetForm()

  // 新增模式：如果传入了 appKey，固定应用
  if (props.mode === 'add' && props.appKey) {
    formValue.appKey = props.appKey
  }

  // 编辑模式：使用传入的 initialData
  if (props.mode === 'edit' && props.initialData) {
    Object.assign(formValue, props.initialData)
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    // 新增模式使用选择的 appKey，编辑模式使用 props.appKey
    const submitAppKey = isEdit.value ? props.appKey : formValue.appKey

    if (!submitAppKey) {
      window.$message?.error('请选择应用')
      return
    }

    const submitData = {
      ...formValue,
      appKey: submitAppKey,
    } as AppBranchVO

    if (isEdit.value) {
      await updateAppBranch(props.appKey, submitData)
      window.$message?.success('修改成功')
    } else {
      const response= await insertAppBranch(submitAppKey, submitData)
      debugger
      if(!response.success){
         window.$message?.error('新增失败')
        return 
      }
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
  (newVal) => {
    if (newVal) {
      loadUserList()
      initFormData()
    }
  },
  { immediate: true }
)
</script>