<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑节点' : '新增节点'"
    width="600px"
    height="520px"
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
      <NFormItem label="节点名称" path="name">
        <NInput v-model:value="formValue.name" placeholder="请输入节点名称" />
      </NFormItem>

      <NFormItem label="节点标识" path="sign">
        <NInput v-model:value="formValue.sign" placeholder="请输入节点标识" :disabled="isEdit" />
      </NFormItem>

      <NFormItem label="父级节点" path="parentId">
        <NTreeSelect
          v-model:value="formValue.parentId"
          :options="parentOptions"
          placeholder="请选择父级节点（空为根节点）"
          clearable
          :default-expand-all="true"
        />
      </NFormItem>

      <NFormItem label="节点类型" path="type">
        <NSelect
          v-model:value="formValue.type"
          :options="NODE_TYPE_OPTIONS"
          placeholder="请选择节点类型"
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
  createProjectNode,
  updateProjectNode,
  getProjectNodeDetail,
  checkNodeSignUnique,
} from '@/api/project-core/project-node'
import type { ProjectNode } from '/#/type/project'
import type { FormInst, FormRules, TreeSelectOption } from 'naive-ui'
import { NODE_TYPE_OPTIONS, StatusEnum } from '@/enums'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: ProjectNode
  nodeTree: ProjectNode[]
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

const formValue = reactive<ProjectNode>({
  id: undefined,
  name: '',
  sign: '',
  parentId: 0,
  type: undefined,
  status: StatusEnum.NORMAL,
  sort: 0,
  remark: '',
})

/** 将节点树转为 TreeSelect 选项 */
function buildParentOptions(nodes: ProjectNode[]): TreeSelectOption[] {
  return nodes.map(node => ({
    label: node.name,
    key: node.id!,
    children: node.children?.length ? buildParentOptions(node.children) : undefined,
  }))
}

/** 父级节点选项（编辑时排除自身） */
const parentOptions = computed(() => {
  if (!isEdit.value || !formValue.id) return buildParentOptions(props.nodeTree)
  /** 过滤掉自身及其子树，避免循环引用 */
  function filterSelf(nodes: ProjectNode[]): ProjectNode[] {
    const result: ProjectNode[] = []
    for (const node of nodes) {
      if (node.id === formValue.id) continue
      const children = node.children ? filterSelf(node.children) : []
      result.push({ ...node, children: children.length > 0 ? children : undefined })
    }
    return result
  }
  return buildParentOptions(filterSelf(props.nodeTree))
})

const rules: FormRules = {
  name: [
    { required: true, message: '请输入节点名称', trigger: 'blur' },
    { min: 2, max: 50, message: '节点名称长度为 2-50 个字符', trigger: 'blur' },
  ],
  sign: [
    { required: true, message: '请输入节点标识', trigger: 'blur' },
    {
      validator: async (_rule, value: string) => {
        if (!value || isEdit.value) return
        const { data } = await checkNodeSignUnique(value)
        // data 为 true 表示标识唯一，false 表示已存在
        if (!data) {
          throw new Error('节点标识已存在')
        }
      },
      trigger: 'blur',
    },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    name: '',
    sign: '',
    parentId: 0,
    type: undefined,
    status: StatusEnum.NORMAL,
    sort: 0,
    remark: '',
  })
}

async function loadData() {
  loading.value = true
  try {
    if (isEdit.value && props.initialData?.id) {
      const { data } = await getProjectNodeDetail(props.initialData.id)
      if (data) {
        Object.assign(formValue, {
          ...data,
          status: data.status ?? StatusEnum.NORMAL,
        })
      }
    } else {
      resetForm()
      if (props.initialData?.parentId) {
        formValue.parentId = props.initialData.parentId
      }
    }
  } catch (error) {
    console.error('加载节点表单数据失败:', error)
    window.$message?.error('加载节点表单数据失败')
    emit('update:visible', false)
  } finally {
    loading.value = false
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    if (isEdit.value) {
      await updateProjectNode(formValue)
      window.$message?.success('修改成功')
    } else {
      await createProjectNode(formValue)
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
