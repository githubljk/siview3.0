<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑用户' : '新增用户'"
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
          <NFormItem label="用户名" path="userName">
            <NInput
              v-model:value="formValue.userName"
              placeholder="请输入用户名"
              :disabled="isEdit"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="用户昵称" path="nickName">
            <NInput v-model:value="formValue.nickName" placeholder="请输入用户昵称" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="所属部门" path="deptId">
            <NInputNumber
              v-model:value="formValue.deptId"
              placeholder="请输入部门ID"
              :min="0"
              style="width: 100%"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="用户类型">
            <NSelect
              v-model:value="formValue.userType"
              :options="getUserTypeOptions"
              placeholder="请选择用户类型"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="手机号" path="phoneNumber">
            <NInput v-model:value="formValue.phoneNumber" placeholder="请输入手机号" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="邮箱" path="email">
            <NInput v-model:value="formValue.email" placeholder="请输入邮箱" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="性别">
            <NSelect v-model:value="formValue.sex" :options="getSexOptions" placeholder="请选择性别" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="状态">
            <NSelect
              v-model:value="formValue.status"
              :options="getStatusOptions"
              placeholder="请选择状态"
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
/**
 * 用户表单弹窗组件
 *
 * 功能说明：
 * 1. 支持新增和编辑用户
 * 2. 包含用户基本信息字段
 * 3. 表单验证规则
 *
 * @component UserFormModal
 */

import { NForm, NFormItem, NInput, NSelect, NInputNumber, NGrid, NGridItem } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { getUserDetail, createUser, updateUser } from '@/api/system/user'
import type { User } from '/#/type/system/user'
import type { FormInst, FormRules } from 'naive-ui'
import { SexEnum,DictTypeEnum } from '@/enums'
import {useDict} from '@/hooks'


const {createOptions} = useDict(DictTypeEnum.SYS_USER_SEX_ENUM,DictTypeEnum.SYS_DEPT_STATUS_ENUM, DictTypeEnum.SYS_USER_TYPE_ENUM)

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: User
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

const formValue = reactive<Partial<User>>({
  deptId: undefined,
  userName: '',
  nickName: '',
  userType: '00',
  email: '',
  phoneNumber: '',
  sex: '0' as SexEnum,
  status: 0,
  remark: '',
  sort: 0,
})


const getStatusOptions = computed(() => createOptions(DictTypeEnum.SYS_DEPT_STATUS_ENUM,true))
const getSexOptions = computed(() => createOptions(DictTypeEnum.SYS_USER_SEX_ENUM, true))
const getUserTypeOptions = computed(() => createOptions(DictTypeEnum.SYS_USER_TYPE_ENUM))

// const userTypeOptions = [
//   { label: '系统用户', value: UserTypeEnum.SYSTEM },
//   { label: '普通用户', value: UserTypeEnum.NORMAL },
// ]

const rules: FormRules = {
  userName: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度为 2-20 个字符', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名只能包含字母、数字和下划线', trigger: 'blur' },
  ],
  nickName: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    { min: 2, max: 30, message: '用户昵称长度为 2-30 个字符', trigger: 'blur' },
  ],
  deptId: [{ required: true, message: '请选择部门', trigger: 'change', type: 'number' }],
  email: [{ type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }],
  phoneNumber: [{ pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }],
}

/**
 * 重置表单
 */
function resetForm() {
  Object.assign(formValue, {
    deptId: undefined,
    userName: '',
    nickName: '',
    userType: '00',
    email: '',
    phoneNumber: '',
    sex: 0,
    status: 0,
    remark: '',
    sort: 0,
  })
}

/**
 * 加载用户详情数据
 */
async function loadUserData() {
  if (props.mode === 'edit' && props.initialData) {
    loading.value = true
    try {
      const { data } = await getUserDetail(props.initialData.userName || '')
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载用户详情失败:', error)
      window.$message?.error('加载用户详情失败')
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
  } else {
    resetForm()
  }
}

/**
 * 处理确认提交
 */
async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const submitData = {
      ...formValue,
      id: isEdit.value ? formValue.id : undefined,
    } as User

    const res = isEdit.value
      ? await updateUser(submitData)
      : await createUser(submitData)

    if (res.success) {
      window.$message?.success(res.message || (isEdit.value ? '修改成功' : '新增成功'))
      emit('update:visible', false)
      emit('submit', true)
    } else {
      // window.$message?.error(res.message || '提交失败')
    }
  } catch (error) {
    console.error('提交失败:', error)
    if (error !== false) {
      window.$message?.error('提交失败')
    }
  } finally {
    loading.value = false
  }
}

/**
 * 处理取消
 */
function handleCancel() {
  emit('update:visible', false)
}

/**
 * 处理弹窗显示状态更新
 */
function handleVisibleUpdate(value: boolean) {
  emit('update:visible', value)
}

/**
 * 监听弹窗显示状态
 */
watch(
  () => props.visible,
  newVal => {
    if (newVal) {
      loadUserData()
    }
  }
)
</script>