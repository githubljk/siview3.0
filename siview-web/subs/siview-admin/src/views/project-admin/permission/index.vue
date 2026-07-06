<template>
  <div class="permission-list-container">
    <!-- 搜索工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchName"
          placeholder="搜索权限名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal()">新增权限</NButton>
        <NButton @click="handleExpandAll">展开/折叠</NButton>
      </NSpace>
    </NCard>

    <!-- 树形表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="filteredTableData"
          :row-key="(row: ProjectPermission) => row.sign"
          :expanded-keys="expandedKeys"
          :bordered="false"
          :scroll-x="1000"
          @update:expanded-keys="(keys: string[]) => (expandedKeys = keys)"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑弹窗 -->
    <PermissionFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :initial-data="modalInitialData"
      :permission-tree="tableData"
      @submit="handleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { NCard, NButton, NSpace, NDataTable, NTag, NSpin, NInput, NPopconfirm } from 'naive-ui'
import { h } from 'vue'
import { debounce } from 'lodash-es'
import PermissionFormModal from './PermissionFormModal.vue'
import { getPermissionTree, deleteProjectPermission } from '@/api/project-admin/project-permission'
import type { ProjectPermission } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { StatusEnum } from '@/enums'

const loading = ref(false)
const tableData = ref<ProjectPermission[]>([])
const searchName = ref('')
const expandedKeys = ref<string[]>([])
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProjectPermission>()

/** 过滤后的树形数据 */
const filteredTableData = computed(() => {
  if (!searchName.value) return tableData.value
  return filterTree(tableData.value, searchName.value)
})

/** 递归过滤树形数据 */
function filterTree(nodes: ProjectPermission[], keyword: string): ProjectPermission[] {
  const result: ProjectPermission[] = []
  for (const node of nodes) {
    const children = node.children ? filterTree(node.children, keyword) : []
    if (node.name.includes(keyword) || children.length > 0) {
      result.push({ ...node, children: children.length > 0 ? children : node.children })
    }
  }
  return result
}

/** 表格列定义 */
const columns: DataTableColumns<ProjectPermission> = [
  { title: '权限名称', key: 'name', width: 200, fixed: 'left' },
  { title: '权限标识', key: 'sign', width: 200, ellipsis: { tooltip: true } },
  { title: '父级标识', key: 'parentSign', width: 150, ellipsis: { tooltip: true } },
  {
    title: '状态',
    key: 'status',
    width: 80,
    render: row =>
      h(
        NTag,
        { type: row.status === StatusEnum.NORMAL ? 'success' : 'error', size: 'small' },
        { default: () => (row.status === StatusEnum.NORMAL ? '正常' : '停用') }
      ),
  },
  { title: '排序', key: 'sort', width: 70 },
  { title: '备注', key: 'remark', width: 200, ellipsis: { tooltip: true } },
  {
    title: '操作',
    key: 'actions',
    width: 220,
    fixed: 'right',
    render: row =>
      h(
        NSpace,
        { size: 'small' },
        {
          default: () => [
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => openAddModal(row.sign) },
              { default: () => '新增子权限' }
            ),
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => openEditModal(row) },
              { default: () => '编辑' }
            ),
            h(
              NPopconfirm,
              { onPositiveClick: () => handleDelete(row.sign) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该权限吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 加载数据 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await getPermissionTree()
    tableData.value = data || []
    // 默认展开所有节点
    expandedKeys.value = collectAllSigns(tableData.value)
  } catch (error) {
    console.error('加载权限列表失败:', error)
    window.$message?.error('加载权限列表失败')
  } finally {
    loading.value = false
  }
}

/** 递归收集所有节点 sign */
function collectAllSigns(nodes: ProjectPermission[]): string[] {
  const signs: string[] = []
  for (const node of nodes) {
    signs.push(node.sign)
    if (node.children?.length) {
      signs.push(...collectAllSigns(node.children))
    }
  }
  return signs
}

const handleSearchInput = debounce(() => {
  loadData()
}, 500)

function handleSearch() {
  loadData()
}

function handleReset() {
  searchName.value = ''
  loadData()
}

function handleExpandAll() {
  if (expandedKeys.value.length > 0) {
    expandedKeys.value = []
  } else {
    expandedKeys.value = collectAllSigns(tableData.value)
  }
}

function openAddModal(parentSign?: string) {
  modalMode.value = 'add'
  modalInitialData.value = parentSign ? ({ parentSign } as ProjectPermission) : undefined
  showModal.value = true
}

function openEditModal(row: ProjectPermission) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(sign: string) {
  try {
    await deleteProjectPermission(sign)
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

<style scoped>
.permission-list-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.toolbar-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
}

.table-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
}
</style>
