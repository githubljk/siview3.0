<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { buildBaseAppPath } from '@/utils/router-helper'
import {
  NCard,
  NForm,
  NFormItem,
  NInput,
  NInputNumber,
  NSelect,
  NButton,
  NSpace,
  NSpin,
  NGrid,
  NGridItem,
  NTreeSelect,
} from 'naive-ui'
import type { FormInst, FormRules } from 'naive-ui'
import { getDeptDetail, updateDept, createDept, getDeptTree} from '@/api/system/dept'
import  type {SysDeptVO, DeptTreeNode } from '/#/type/system/dept'
 import {useDict} from '@/hooks'
 import {DictTypeEnum} from '@/enums'


 const {createOptions} = useDict(DictTypeEnum.SYS_DEPT_STATUS_ENUM)

const router = useRouter()
const route = useRoute()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)
const isEdit = ref(false)
const deptId = ref<number>()
const deptTreeData = ref<DeptTreeNode[]>([])

const formValue = reactive<SysDeptVO>({
  deptName: '',
  parentId: 0,
  leaderId: undefined,
  phone: '',
  email: '',
  status: 0,
  remark: '',
  sort: 0,
})

const getStatusOptions = computed(() => createOptions(DictTypeEnum.SYS_DEPT_STATUS_ENUM))

const rules: FormRules = {
  deptName: [
    { required: true, message: '请输入部门名称', trigger: 'blur' },
    { min: 2, max: 50, message: '部门名称长度为 2-50 个字符', trigger: 'blur' },
  ],
  phone: [{ pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }],
  email: [{ type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }],
}

// 转换部门树为TreeSelect格式
function transformToTreeSelectOptions(data: DeptTreeNode[]): any[] {
  if (!data || data.length === 0) return []
  return data.map(item => ({
    key: item.id,
    label: item.deptName,
    children: item.children ? transformToTreeSelectOptions(item.children) : undefined,
  }))
}

async function loadDeptTree() {
  try {
    const { data } = await getDeptTree()
    deptTreeData.value = data || []
  } catch (error) {
    console.error('加载部门树失败:', error)
  }
}

async function initForm() {
  const id = route.params.id as string
  if (id) {
    isEdit.value = true
    deptId.value = parseInt(id)
    loading.value = true
    try {
      const { data } = await getDeptDetail(deptId.value)
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载部门详情失败:', error)
      window.$message?.error('加载部门详情失败')
    } finally {
      loading.value = false
    }
  } else {
    // 新增模式，设置默认父部门
    isEdit.value = false
    formValue.parentId = 0
  }
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const submitData: SysDeptVO = {
      ...formValue,
      id: isEdit.value ? deptId.value : undefined,
    }

    if (isEdit.value) {
      await updateDept(submitData)
      window.$message?.success('修改成功')
    } else {
      await createDept(submitData)
      window.$message?.success('新增成功')
    }
    router.push(buildBaseAppPath('/system/dept'))
  } catch (error) {
    console.error('提交失败:', error)
    window.$message?.error('提交失败')
  } finally {
    loading.value = false
  }
}

function handleCancel() {
  router.back()
}

onMounted(() => {
  loadDeptTree()
  initForm()
})
</script>

<template>
  <div class="dept-form-container">
    <NCard :title="isEdit ? '编辑部门' : '新增部门'" class="form-card">
      <NSpin :show="loading">
        <NForm
          ref="formRef"
          :model="formValue"
          :rules="rules"
          label-placement="left"
          label-width="100px"
        >
          <NGrid :cols="2" :x-gap="24">
            <NGridItem>
              <NFormItem label="部门名称" path="deptName">
                <NInput v-model:value="formValue.deptName" placeholder="请输入部门名称" />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="上级部门">
                <NTreeSelect
                  v-model:value="formValue.parentId"
                  :options="transformToTreeSelectOptions(deptTreeData)"
                  placeholder="请选择上级部门"
                  clearable
                  key-field="key"
                  label-field="label"
                  children-field="children"
                />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="负责人ID">
                <NInputNumber
                  v-model:value="formValue.leaderId"
                  placeholder="请输入负责人ID"
                  :min="0"
                  class="full-width"
                />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="显示顺序">
                <NInputNumber
                  v-model:value="formValue.sort"
                  placeholder="请输入显示顺序"
                  :min="0"
                  class="full-width"
                />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="联系电话" path="phone">
                <NInput v-model:value="formValue.phone" placeholder="请输入联系电话" />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="邮箱" path="email">
                <NInput v-model:value="formValue.email" placeholder="请输入邮箱" />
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

          <div class="form-actions">
            <NSpace>
              <NButton type="primary" :loading="loading" @click="handleSubmit">
                {{ isEdit ? '保存' : '提交' }}
              </NButton>
              <NButton @click="handleCancel">取消</NButton>
            </NSpace>
          </div>
        </NForm>
      </NSpin>
    </NCard>
  </div>
</template>

<style scoped>
.dept-form-container {
  max-width: 800px;
  padding: 20px;
}

.form-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.full-width {
  width: 100%;
}

.form-actions {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--sv-card-border);
}
</style>
