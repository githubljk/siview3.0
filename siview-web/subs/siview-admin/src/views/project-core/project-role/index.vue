<template>
  <div class="role-list-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchName"
          placeholder="搜索角色名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NSelect
          v-model:value="searchType"
          :options="ROLE_TYPE_OPTIONS"
          placeholder="角色类型"
          style="width: 140px"
          clearable
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增角色</NButton>
        <NPopconfirm :disabled="checkedRowKeys.length === 0" @positive-click="handleBatchDelete">
          <template #trigger>
            <NButton type="error" :disabled="checkedRowKeys.length === 0">批量删除</NButton>
          </template>
          确定删除选中的角色吗？
        </NPopconfirm>
      </NSpace>
    </NCard>

    <!-- 数据表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          v-model:checked-row-keys="checkedRowKeys"
          :columns="columns"
          :data="filteredTableData"
          :row-key="(row: ProjectRole) => row.id!"
          :bordered="false"
          :scroll-x="1100"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑弹窗 -->
    <RoleFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :initial-data="modalInitialData"
      @submit="handleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import {
  NButton,
  NCard,
  NDataTable,
  NInput,
  NPopconfirm,
  NSelect,
  NSpace,
  NSpin,
  NTag,
} from 'naive-ui'
import { h } from 'vue'
import { debounce } from 'lodash-es'
import RoleFormModal from './RoleFormModal.vue'
import {
  deleteProjectRole,
  deleteProjectRoleBatch,
  listProjectRole,
} from '@/api/project-admin/project-role'
import type { ProjectRole } from '/#/type/project'
import type { DataTableColumns, DataTableRowKey } from 'naive-ui'
import { ROLE_TYPE_LABEL, ROLE_TYPE_OPTIONS, ROLE_TYPE_TAG_TYPE, StatusEnum } from '@/enums'

const loading = ref(false)
const tableData = ref<ProjectRole[]>([])
const searchName = ref('')
const searchType = ref<number | null>(null)
const checkedRowKeys = ref<DataTableRowKey[]>([])
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProjectRole>()

const filteredTableData = computed(() => {
  return tableData.value.filter(item => {
    const matchName = searchName.value ? item.name.includes(searchName.value) : true
    const matchType = searchType.value !== null ? item.type === searchType.value : true
    return matchName && matchType
  })
})

const columns: DataTableColumns<ProjectRole> = [
  { type: 'selection' },
  { title: '角色名称', key: 'name', width: 180, fixed: 'left' },
  {
    title: '角色类型',
    key: 'type',
    width: 120,
    render: row => {
      const roleType = row.type
      if (!roleType) return h('span', {}, { default: () => '-' })
      return h(
        NTag,
        { type: ROLE_TYPE_TAG_TYPE[roleType] || 'default', size: 'small' },
        { default: () => ROLE_TYPE_LABEL[roleType] || roleType }
      )
    },
  },
  {
    title: '权限数量',
    key: 'permissionSigns',
    width: 100,
    render: row => row.permissionSigns?.length || 0,
  },
  {
    title: '用户数量',
    key: 'userNames',
    width: 100,
    render: row => row.userNames?.length || 0,
  },
  {
    title: '节点数量',
    key: 'nodeIds',
    width: 100,
    render: row => row.nodeIds?.length || 0,
  },
  {
    title: '状态',
    key: 'status',
    width: 80,
    render: row =>
      h(
        NTag,
        { type: row.status === StatusEnum.FORBIDDEN ? 'error' : 'success', size: 'small' },
        { default: () => (row.status === StatusEnum.FORBIDDEN ? '停用' : '正常') }
      ),
  },
  { title: '排序', key: 'sort', width: 70 },
  { title: '备注', key: 'remark', width: 220, ellipsis: { tooltip: true } },
  {
    title: '操作',
    key: 'actions',
    width: 160,
    fixed: 'right',
    render: row =>
      h(
        NSpace,
        { size: 'small' },
        {
          default: () => [
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => openEditModal(row) },
              { default: () => '编辑' }
            ),
            h(
              NPopconfirm,
              { onPositiveClick: () => handleDelete(row.id!) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该角色吗？',
              }
            ),
          ],
        }
      ),
  },
]

async function loadData() {
  loading.value = true
  try {
    const { data } = await listProjectRole({
      name: searchName.value || undefined,
      type: searchType.value || undefined,
    })
    tableData.value = data || []
  } catch (error) {
    console.error('加载角色列表失败:', error)
    window.$message?.error('加载角色列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearchInput = debounce(() => {
  loadData()
}, 500)

function handleSearch() {
  loadData()
}

function handleReset() {
  searchName.value = ''
  searchType.value = null
  checkedRowKeys.value = []
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: ProjectRole) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(id: number) {
  try {
    await deleteProjectRole(id)
    window.$message?.success('删除成功')
    checkedRowKeys.value = checkedRowKeys.value.filter(key => key !== id)
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

async function handleBatchDelete() {
  if (checkedRowKeys.value.length === 0) return
  try {
    await deleteProjectRoleBatch(checkedRowKeys.value.map(Number))
    window.$message?.success('删除成功')
    checkedRowKeys.value = []
    loadData()
  } catch (error) {
    console.error('批量删除失败:', error)
    window.$message?.error('批量删除失败')
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.role-list-container {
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
