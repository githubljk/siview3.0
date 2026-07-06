<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑权限' : '新增权限'"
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
      <NFormItem label="上级权限" path="parentSign">
        <NSelect
          v-model:value="formValue.parentSign"
          :options="parentOptions"
          placeholder="请选择上级权限"
          filterable
          clearable
        />
      </NFormItem>

      <NFormItem label="权限名称" path="name">
        <NInput v-model:value="formValue.name" placeholder="请输入权限名称" />
      </NFormItem>

      <NFormItem label="权限标识" path="sign">
        <NInput v-model:value="formValue.sign" placeholder="请输入权限标识" :disabled="isEdit" />
      </NFormItem>

      <NFormItem label="显示顺序" path="sort">
        <NInputNumber
          v-model:value="formValue.sort"
          placeholder="请输入显示顺序"
          :min="0"
          style="width: 100%"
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
import { NForm, NFormItem, NInput, NInputNumber, NSelect } from 'naive-ui'
import { CommonModal } from '@/components/common'
import {
  createProjectPermission,
  updateProjectPermission,
  getPermissionDetail,
  checkPermissionSignUnique,
} from '@/api/project-admin/project-permission'
import type { ProjectPermission } from '/#/type/project'
import type { FormInst, FormRules, SelectOption } from 'naive-ui'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: ProjectPermission
  permissionTree: ProjectPermission[]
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

const formValue = reactive<ProjectPermission>({
  id: undefined,
  name: '',
  sign: '',
  parentSign: undefined,
  sort: 0,
  remark: '',
})

/** 从权限树构建上级权限选项 */
const parentOptions = computed<SelectOption[]>(() => {
  const options: SelectOption[] = []
  const editSign = isEdit.value ? props.initialData?.sign : undefined

  function walk(nodes: ProjectPermission[], prefix = '') {
    for (const node of nodes) {
      // 编辑时跳过自身及子节点
      if (editSign && (node.sign === editSign || isDescendant(node, editSign))) {
        continue
      }
      const label = prefix ? `${prefix} / ${node.name}` : node.name
      options.push({ label, value: node.sign })
      if (node.children?.length) {
        walk(node.children, label)
      }
    }
  }

  walk(props.permissionTree)
  return options
})

/** 判断 targetSign 是否是 node 的后代 */
function isDescendant(node: ProjectPermission, targetSign: string): boolean {
  if (!node.children) return false
  for (const child of node.children) {
    if (child.sign === targetSign) return true
    if (isDescendant(child, targetSign)) return true
  }
  return false
}

/** 表单校验规则 */
const rules: FormRules = {
  name: [
    { required: true, message: '请输入权限名称', trigger: 'blur' },
    { min: 2, max: 50, message: '权限名称长度为 2-50 个字符', trigger: 'blur' },
  ],
  sign: [
    { required: true, message: '请输入权限标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9:_-]*$/,
      message: '标识以字母开头，只允许字母、数字、冒号、下划线、横线',
      trigger: 'blur',
    },
    {
      asyncValidator: async (_rule: any, value: string) => {
        if (!value || isEdit.value) return
        const { data } = await checkPermissionSignUnique(value)
        if (!data) throw new Error('权限标识已存在')
      },
      trigger: 'blur',
    },
  ],
}

/** 重置表单 */
function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    name: '',
    sign: '',
    parentSign: undefined,
    sort: 0,
    remark: '',
  })
}

/** 加载数据 */
async function loadData() {
  if (isEdit.value && props.initialData?.sign) {
    loading.value = true
    try {
      const { data } = await getPermissionDetail(props.initialData.sign)
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载权限详情失败:', error)
      window.$message?.error('加载权限详情失败', { duration: 5000 })
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
  } else {
    resetForm()
    // 新增子权限时设置父级
    if (props.initialData?.parentSign) {
      formValue.parentSign = props.initialData.parentSign
    }
  }
}

/** 确认提交 */
async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const submitData = { ...formValue }

    if (isEdit.value) {
      await updateProjectPermission(submitData)
      window.$message?.success('修改成功')
    } else {
      await createProjectPermission(submitData)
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
