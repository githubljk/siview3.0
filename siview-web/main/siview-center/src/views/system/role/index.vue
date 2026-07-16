<template>
  <div class="role-list-container">
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.roleName"
          placeholder="搜索角色名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NInput
          v-model:value="searchForm.roleKey"
          placeholder="搜索权限字符..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NSelect
          v-model:value="searchForm.status"
          :options="statusFilterOptions"
          placeholder="全部状态"
          style="width: 140px"
          clearable
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增角色</NButton>
        <NPopconfirm @positive-click="handleBatchDelete">
          <template #default> 确定批量删除选中的角色吗？ </template>
          <template #trigger>
            <NButton type="error" :disabled="selectedRowKeys.length === 0">批量删除</NButton>
          </template>
        </NPopconfirm>
      </NSpace>
    </NCard>

    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: Role) => row.id ?? 0"
          v-model:checked-row-keys="selectedRowKeys"
          :bordered="false"
          :scroll-x="1600"
          :height="500"
        />
      </NSpin>

      <div class="pagination">
        <NPagination
          v-model:page="pageNum"
          v-model:page-size="pageSize"
          :page-count="Math.ceil(total / pageSize)"
          :page-sizes="[10, 20, 50, 100]"
          show-size-picker
          @update:page="handlePageChange"
          @update:page-size="handlePageSizeChange"
        />
      </div>
    </NCard>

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
  NCard,
  NButton,
  NSpace,
  NDataTable,
  NTag,
  NPopconfirm,
  NSpin,
  NInput,
  NSelect,
  NPagination,
} from 'naive-ui'
import { h } from 'vue'
import { useRouter } from 'vue-router'
import RoleFormModal from './RoleFormModal.vue'
import { getRolePage, deleteRole, deleteRoleBatch, updateRoleStatus } from '@/api/system/role'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { Role } from '/#/type/system/role'
import type { SelectOption, DataTableColumns } from 'naive-ui'
import { debounce } from 'lodash-es'

const router = useRouter()

const loading = ref(false)
const tableData = ref<Role[]>([])
const selectedRowKeys = ref<number[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<Role>()

const searchForm = reactive<Partial<Role>>({
  roleName: '',
  roleKey: '',
  status: undefined,
})

const statusFilterOptions: SelectOption[] = [
  { label: '全部状态', value: undefined },
  { label: '正常', value: 0 },
  { label: '停用', value: 1 },
]

function getStatusTagType(status: number): 'success' | 'error' {
  return status === 0 ? 'success' : 'error'
}

function getStatusText(status: number): string {
  return status === 0 ? '正常' : '停用'
}

function getDataScopeText(dataScope?: number): string {
  const scopeMap: Record<number, string> = {
    1: '全部',
    2: '本部门',
    3: '本部门及下级',
    4: '仅本人',
  }
  return dataScope ? scopeMap[dataScope] || '-' : '-'
}

const columns: DataTableColumns<Role> = [
  { type: 'selection' },
  { title: '角色名称', key: 'roleName', width: 150 },
  { title: '权限字符', key: 'roleKey', width: 180 },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row: Role) =>
      h(
        NTag,
        {
          type: getStatusTagType(row.status as number),
          size: 'small',
        },
        { default: () => getStatusText(row.status as number) }
      ),
  },
  {
    title: '数据范围',
    key: 'dataScope',
    width: 120,
    render: (row: Role) => getDataScopeText(row.dataScope),
  },
  { title: '排序', key: 'sort', width: 80 },
  { title: '备注', key: 'remark', width: 150, ellipsis: { tooltip: true } },
  {
    title: '操作',
    key: 'actions',
    width: 280,
    fixed: 'right' as const,
    render: (row: Role) =>
      h(
        NSpace,
        { size: 'small' },
        {
          default: () => [
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                onClick: () => openEditModal(row.id),
              },
              { default: () => '编辑' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                type: 'primary',
                onClick: () => goToMenuPage(row.id),
              },
              { default: () => '菜单' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                type: 'primary',
                onClick: () => goToAppPage(row.id),
              },
              { default: () => '应用' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                type: 'primary',
                onClick: () => goToApiPage(row.id),
              },
              { default: () => 'API' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                onClick: () => toggleStatus(row.id, row.status),
              },
              { default: () => (row.status === 0 ? '停用' : '启用') }
            ),
            h(
              NPopconfirm,
              {
                onPositiveClick: () => handleDelete(row.id),
              },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该角色吗?',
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
    if (pageNum.value && pageSize.value) {
      const { data } = await getRolePage(
        {
          ...searchForm,
        },
        { pageNum: pageNum.value, pageSize: pageSize.value }
      )
      tableData.value = data?.list || []
      total.value = data?.total || 0
    }
  } catch (error) {
    console.error('加载角色数据失败:', error)
    window.$message?.error('加载角色数据失败')
    tableData.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

function initPageInfo() {
  pageNum.value = 1
  pageSize.value = 10
}

const handleSearchInput = debounce(() => {
  initPageInfo()
  loadData()
}, 500)

function handleSearch() {
  initPageInfo()
  loadData()
}

function handleReset() {
  searchForm.roleName = ''
  searchForm.roleKey = ''
  searchForm.status = undefined
  initPageInfo()
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(id?: number) {
  if (!id) return
  modalMode.value = 'edit'
  modalInitialData.value = { id } as Role
  showModal.value = true
}

function goToMenuPage(id?: number) {
  if (!id) return
  router.push({
    path: buildBaseAppPath('/system/role-menu'),
    query: { roleId: id },
  })
}

function goToAppPage(id?: number) {
  if (!id) return
  router.push({
    path: buildBaseAppPath('/system/role-app'),
    query: { roleId: id },
  })
}

function goToApiPage(id?: number) {
  if (!id) return
  router.push({
    path: buildBaseAppPath('/system/role-api'),
    query: { roleId: id },
  })
}

function handleModalSubmit(success: boolean) {
  if (success) {
    loadData()
  }
}

async function toggleStatus(id?: number, status?: number) {
  if (!id) return
  try {
    const newStatus = status === 0 ? 1 : 0
    await updateRoleStatus(id, newStatus)
    window.$message?.success('状态更新成功')
    loadData()
  } catch (error) {
    console.error('状态更新失败:', error)
    window.$message?.error('状态更新失败')
  }
}

async function handleDelete(id?: number) {
  if (!id) return
  try {
    await deleteRole(id)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

async function handleBatchDelete() {
  if (selectedRowKeys.value.length === 0) {
    window.$message?.warning('请选择要删除的角色')
    return
  }
  try {
    await deleteRoleBatch(selectedRowKeys.value)
    window.$message?.success('批量删除成功')
    selectedRowKeys.value = []
    loadData()
  } catch (error) {
    console.error('批量删除失败:', error)
    window.$message?.error('批量删除失败')
  }
}

function handlePageChange(page: number) {
  pageNum.value = page
  loadData()
}

function handlePageSizeChange(size: number) {
  pageSize.value = size
  pageNum.value = 1
  loadData()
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
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.table-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>