<template>
  <div class="permission-list-container">
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.permName"
          placeholder="搜索权限名称..."
          clearable
          style="width: 180px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NInput
          v-model:value="searchForm.serviceCode"
          placeholder="搜索服务编码..."
          clearable
          style="width: 150px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NInput
          v-model:value="searchForm.module"
          placeholder="搜索模块标识..."
          clearable
          style="width: 150px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NSelect
          v-model:value="searchForm.method"
          :options="HTTP_METHOD_FILTER_OPTIONS"
          placeholder="全部方法"
          style="width: 120px"
          clearable
          @update:value="handleSearch"
        />
        <NSelect
          v-model:value="searchForm.status"
          :options="PERMISSION_STATUS_OPTIONS"
          placeholder="全部状态"
          style="width: 120px"
          clearable
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增权限</NButton>
      </NSpace>
    </NCard>

    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: Permission) => row.id ?? 0"
          :bordered="false"
          :scroll-x="1400"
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

    <PermissionFormModal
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
import type { DataTableColumns } from 'naive-ui'
import { h } from 'vue'
import PermissionFormModal from './PermissionFormModal.vue'
import {
  getPermissionPage,
  deletePermission,
  updatePermissionStatus,
} from '@/api/system/permission'
import type { Permission } from '/#/type/system/permission'
import {
  HTTP_METHOD_FILTER_OPTIONS,
  HttpMethodEnum,
  PERMISSION_STATUS_OPTIONS,
  getPermissionStatusTagType,
  getPermissionStatusText,
} from '@/enums/system/permission-enums'
import { debounce } from 'lodash-es'

const loading = ref(false)
const tableData = ref<Permission[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<Permission>()

const searchForm = reactive<Partial<Permission>>({
  permName: '',
  serviceCode: '',
  module: '',
  method: undefined,
  status: undefined,
})

/** HTTP方法显示文本 */
function getMethodText(method?: string): string {
  return method || HttpMethodEnum.ALL
}

/** HTTP方法标签类型 */
function getMethodTagType(method?: string): 'default' | 'info' | 'success' | 'warning' | 'error' {
  switch (method) {
    case HttpMethodEnum.GET:
      return 'success'
    case HttpMethodEnum.POST:
      return 'info'
    case HttpMethodEnum.PUT:
      return 'warning'
    case HttpMethodEnum.DELETE:
      return 'error'
    case HttpMethodEnum.PATCH:
      return 'default'
    default:
      return 'default'
  }
}

/** 格式化时间 */
function formatTime(time?: string): string {
  if (!time) return '-'
  return new Date(time).toLocaleString()
}

/** 表格列定义 */
const columns: DataTableColumns<Permission> = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '权限名称', key: 'permName', width: 150, ellipsis: { tooltip: true } },
  { title: '服务编码', key: 'serviceCode', width: 120 },
  { title: '模块标识', key: 'module', width: 100 },
  {
    title: 'HTTP方法',
    key: 'method',
    width: 100,
    render: (row: Permission) =>
      h(
        NTag,
        {
          type: getMethodTagType(row.method),
          size: 'small',
        },
        { default: () => getMethodText(row.method) }
      ),
  },
  { title: 'URI模式', key: 'uriPattern', width: 180, ellipsis: { tooltip: true } },
  {
    title: '状态',
    key: 'status',
    width: 80,
    render: (row: Permission) =>
      h(
        NTag,
        {
          type: getPermissionStatusTagType(row.status as number),
          size: 'small',
        },
        { default: () => getPermissionStatusText(row.status as number) }
      ),
  },
  { title: '排序', key: 'sort', width: 60 },
  {
    title: '创建时间',
    key: 'createTime',
    width: 150,
    render: (row: Permission) => formatTime(row.createTime),
  },
  {
    title: '操作',
    key: 'actions',
    width: 200,
    fixed: 'right' as const,
    render: (row: Permission) =>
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
                onClick: () => openEditModal(row),
              },
              { default: () => '编辑' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                onClick: () => toggleStatus(row.id as number, row.status as number),
              },
              { default: () => (row.status === 0 ? '禁用' : '启用') }
            ),
            h(
              NPopconfirm,
              {
                onPositiveClick: () => handleDelete(row.id as number),
              },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该权限吗?',
              }
            ),
          ],
        }
      ),
  },
]

/** 加载权限数据 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await getPermissionPage(
      {
        ...searchForm,
        method: searchForm.method,
        status: searchForm.status,
      },
      { pageNum: pageNum.value, pageSize: pageSize.value }
    )
    tableData.value = data?.list || []
    total.value = data?.total || 0
  } catch (error) {
    console.error('加载权限数据失败:', error)
    window.$message?.error('加载权限数据失败')
    tableData.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

/** 重置分页信息 */
function initPageInfo() {
  pageNum.value = 1
}

/** 搜索输入防抖 */
const handleSearchInput = debounce(() => {
  initPageInfo()
  loadData()
}, 500)

/** 搜索按钮 */
function handleSearch() {
  initPageInfo()
  loadData()
}

/** 重置搜索条件 */
function handleReset() {
  searchForm.permName = ''
  searchForm.serviceCode = ''
  searchForm.module = ''
  searchForm.method = undefined
  searchForm.status = undefined
  initPageInfo()
  loadData()
}

/** 打开新增弹窗 */
function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

/** 打开编辑弹窗 */
function openEditModal(row: Permission) {
  modalMode.value = 'edit'
  modalInitialData.value = { id: row.id } as Permission
  showModal.value = true
}

/** 弹窗提交回调 */
function handleModalSubmit(success: boolean) {
  if (success) {
    loadData()
  }
}

/** 删除权限 */
async function handleDelete(id: number) {
  try {
    await deletePermission(id)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

/** 切换状态 */
async function toggleStatus(id: number, currentStatus: number) {
  const newStatus = currentStatus === 0 ? 1 : 0
  try {
    await updatePermissionStatus(id, newStatus)
    window.$message?.success('状态更新成功')
    loadData()
  } catch (error) {
    console.error('状态更新失败:', error)
    window.$message?.error('状态更新失败')
  }
}

/** 分页切换 */
function handlePageChange(page: number) {
  pageNum.value = page
  loadData()
}

/** 分页大小切换 */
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
.permission-list-container {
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