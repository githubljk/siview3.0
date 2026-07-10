<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑角色' : '新增角色'"
    width="700px"
    height="680px"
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
      <NFormItem label="角色名称" path="name">
        <NInput v-model:value="formValue.name" placeholder="请输入角色名称" />
      </NFormItem>

      <NFormItem label="角色类型" path="type">
        <NSelect
          v-model:value="formValue.type"
          :options="ROLE_TYPE_OPTIONS"
          placeholder="请选择角色类型"
          clearable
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

      <NFormItem label="权限标识" path="permissionSigns">
        <NTreeSelect
          v-model:value="formValue.permissionSigns"
          :options="permissionOptions"
          placeholder="请选择权限"
          multiple
          cascade
          checkable
          clearable
          filterable
        />
      </NFormItem>

      <NFormItem label="关联用户" path="userNames">
        <NSelect
          v-model:value="formValue.userNames"
          :options="userOptions"
          placeholder="请选择用户"
          multiple
          clearable
          filterable
        />
      </NFormItem>

      <NFormItem label="关联节点" path="nodeIds">
        <NTreeSelect
          v-model:value="formValue.nodeIds"
          :options="nodeOptions"
          placeholder="请选择节点"
          multiple
          cascade
          checkable
          clearable
          filterable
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
import { NForm, NFormItem, NInput, NInputNumber, NSelect, NSwitch, NTreeSelect } from 'naive-ui'
import { CommonModal } from '@/components/common'
import {
  createProjectRole,
  updateProjectRole,
  getProjectRoleDetail,
} from '@/api/project-admin/project-role'
import { getPermissionTree } from '@/api/project-admin/project-permission'
import { listProjectNode } from '@/api/project-core/project-node'
import { getAllUsers } from '@/api/system/user'
import type { ProjectPermission, ProjectRole, ProjectNode } from '/#/type/project'
import type { User } from '/#/type/system/user'
import type { FormInst, FormRules, SelectOption, TreeSelectOption } from 'naive-ui'
import { ROLE_TYPE_OPTIONS, StatusEnum } from '@/enums'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: ProjectRole
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)
const permissionOptions = ref<TreeSelectOption[]>([])
const userOptions = ref<SelectOption[]>([])
const nodeOptions = ref<TreeSelectOption[]>([])
const isEdit = computed(() => props.mode === 'edit')

const formValue = reactive<ProjectRole>({
  id: undefined,
  name: '',
  type: undefined,
  permissionSigns: [],
  userNames: [],
  nodeIds: [],
  status: StatusEnum.NORMAL,
  sort: 0,
  remark: '',
})

const rules: FormRules = {
  name: [
    { required: true, message: '请输入角色名称', trigger: 'blur' },
    { min: 2, max: 50, message: '角色名称长度为 2-50 个字符', trigger: 'blur' },
  ],
}

/** 将权限树转为 TreeSelect 选项 */
function buildPermissionOptions(nodes: ProjectPermission[]): TreeSelectOption[] {
  return nodes.map(node => ({
    label: node.name,
    key: node.sign,
    children: node.children?.length ? buildPermissionOptions(node.children) : undefined,
  }))
}

/** 将节点树转为 TreeSelect 选项 */
function buildNodeOptions(nodes: ProjectNode[]): TreeSelectOption[] {
  return nodes.map(node => ({
    label: node.name,
    key: node.id!,
    children: node.children?.length ? buildNodeOptions(node.children) : undefined,
  }))
}

/** 加载下拉选项数据 */
async function loadOptions() {
  const [permissionRes, userRes, nodeRes] = await Promise.all([
    getPermissionTree(),
    getAllUsers(),
    listProjectNode(),
  ])
  permissionOptions.value = buildPermissionOptions(permissionRes.data || [])
  userOptions.value = (userRes.data || []).map((user: User) => ({
    label: user.nickName ? `${user.nickName}（${user.userName}）` : user.userName,
    value: user.userName,
  }))
  nodeOptions.value = buildNodeOptions(nodeRes.data || [])
}

function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    name: '',
    type: undefined,
    permissionSigns: [],
    userNames: [],
    nodeIds: [],
    status: StatusEnum.NORMAL,
    sort: 0,
    remark: '',
  })
}

async function loadData() {
  loading.value = true
  try {
    await loadOptions()
    if (isEdit.value && props.initialData?.id) {
      const { data } = await getProjectRoleDetail(props.initialData.id)
      if (data) {
        Object.assign(formValue, {
          ...data,
          permissionSigns: data.permissionSigns || [],
          userNames: data.userNames || [],
          nodeIds: data.nodeIds || [],
          status: data.status ?? StatusEnum.NORMAL,
        })
      }
    } else {
      resetForm()
    }
  } catch (error) {
    console.error('加载角色表单数据失败:', error)
    window.$message?.error('加载角色表单数据失败')
    emit('update:visible', false)
  } finally {
    loading.value = false
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const submitData: ProjectRole = {
      ...formValue,
      permissionSigns: formValue.permissionSigns || [],
      userNames: formValue.userNames || [],
      nodeIds: formValue.nodeIds || [],
    }

    if (isEdit.value) {
      await updateProjectRole(submitData)
      window.$message?.success('修改成功')
    } else {
      await createProjectRole(submitData)
      window.$message?.success('新增成功')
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

watch(
  () => props.visible,
  newVal => {
    if (newVal) loadData()
  }
)
</script>
