<script setup lang="ts">
import { ref, reactive, onMounted, h } from 'vue'
import { useRouter } from 'vue-router'
import { buildBaseAppPath } from '@/utils/router-helper'
import {
  NCard,
  NButton,
  NSpace,
  NDataTable,
  NTag,
  NPopconfirm,
  NSpin,
  NInput,
  NSelect,
} from 'naive-ui'
import {
  getDeptTree,
  deleteDept,
  updateDeptStatus,
} from '@/api/system/dept'

import  type{ DeptTreeNode } from '/#/type/system/dept'
import {DictTypeEnum} from '@/enums'


import { useDict } from '@/hooks';

const {getDict} = useDict(DictTypeEnum.SYS_USER_SEX_ENUM)
console.log('getDicts==========',getDict(DictTypeEnum.SYS_USER_SEX_ENUM))

const router = useRouter()
const loading = ref(false)
const tableData = ref<DeptTreeNode[]>([])
const searchForm = reactive({
  deptName: '',
  status: null as number | null,
})

const statusOptions = [
  { label: '启用', value: 0 },
  { label: '禁用', value: 1 },
]

const columns = [
  { title: '部门名称', key: 'deptName', width: 200 },
  { title: '负责人ID', key: 'leaderId', width: 120 },
  { title: '联系电话', key: 'phone', width: 150 },
  { title: '邮箱', key: 'email', width: 200 },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row: DeptTreeNode) => {
      return h(
        NTag,
        { type: row.status === 0 ? 'success' : 'error' },
        {
          default: () => (row.status === 0 ? '启用' : '禁用'),
        }
      )
    },
  },
  { title: '显示顺序', key: 'sort', width: 100 },
  {
    title: '操作',
    key: 'actions',
    width: 300,
    render: (row: DeptTreeNode) => {
      return h(NSpace, null, {
        default: () => [
          h(
            NButton,
            {
              size: 'small',
              onClick: () => handleEdit(row.id),
            },
            { default: () => '编辑' }
          ),
          h(
            NPopconfirm,
            {
              onPositiveClick: () => handleToggleStatus(row.id, row.status),
            },
            {
              default: () => `确定${row.status === 0 ? '禁用' : '启用'}该部门吗？`,
              trigger: () =>
                h(
                  NButton,
                  {
                    size: 'small',
                    type: row.status === 0 ? 'warning' : 'success',
                  },
                  { default: () => (row.status === 0 ? '禁用' : '启用') }
                ),
            }
          ),
          h(
            NPopconfirm,
            {
              onPositiveClick: () => handleDelete(row.id),
            },
            {
              default: () => '确定删除该部门吗？',
              trigger: () =>
                h(
                  NButton,
                  {
                    size: 'small',
                    type: 'error',
                  },
                  { default: () => '删除' }
                ),
            }
          ),
        ],
      })
    },
  },
]

async function loadData() {
  loading.value = true
  try {
    const { data } = await getDeptTree({
      deptName: searchForm.deptName,
      status: searchForm.status,
    })
    tableData.value = data || []
  } catch (error) {
    console.error('加载部门数据失败:', error)
    window.$message?.error('加载部门数据失败')
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  loadData()
}

function handleReset() {
  searchForm.deptName = ''
  searchForm.status = null
  loadData()
}

function handleAdd() {
  router.push(buildBaseAppPath('/system/dept/add'))
}

function handleEdit(id?: number) {
  if (id) {
    router.push(buildBaseAppPath(`/system/dept/edit/${id}`))
  }
}

async function handleToggleStatus(id?: number, currentStatus?: number) {
  if (!id) return
  const newStatus = currentStatus === 0 ? 1 : 0
  try {
    await updateDeptStatus(id, newStatus)
    window.$message?.success('状态修改成功')
    loadData()
  } catch (error) {
    console.error('状态修改失败:', error)
    window.$message?.error('状态修改失败')
  }
}

async function handleDelete(id?: number) {
  if (!id) return
  try {
    await deleteDept(id)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <div class="dept-list-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.deptName"
          placeholder="搜索部门名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
        />
        <NSelect
          v-model:value="searchForm.status"
          :options="statusOptions"
          placeholder="全部状态"
          clearable
          style="width: 120px"
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="handleAdd">新增部门</NButton>
      </NSpace>
    </NCard>

    <!-- 部门列表 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: DeptTreeNode) => row.id || 0"
          :default-expand-all="false"
          children-key="children"
          :bordered="false"
          :scroll-x="1200"
          :max-height="500"
        />
      </NSpin>
    </NCard>
  </div>
</template>

<style scoped>
.dept-list-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.toolbar-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.table-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}
</style>
