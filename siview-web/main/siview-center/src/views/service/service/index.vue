<template>
  <div class="service-list-container">
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.serviceName"
          placeholder="搜索服务名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NInput
          v-model:value="searchForm.serviceCode"
          placeholder="搜索服务编码..."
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
        <NButton type="primary" @click="openAddModal">新增服务</NButton>
      </NSpace>
    </NCard>

    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: Service) => row.serviceCode"
          :bordered="false"
          :scroll-x="1200"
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

    <ServiceFormModal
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
import ServiceFormModal from './ServiceFormModal.vue'
import { getServicePage, deleteService } from '@/api/system/service'
import type { Service } from '/#/type/system/service'
import type { SelectOption, DataTableColumns } from 'naive-ui'
import { debounce } from 'lodash-es'

const loading = ref(false)
const tableData = ref<Service[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<Service>()

const searchForm = reactive<Partial<Service>>({
  serviceName: '',
  serviceCode: '',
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

function formatTime(time?: string): string {
  if (!time) return '-'
  return new Date(time).toLocaleString()
}

const columns: DataTableColumns<Service> = [
  { title: '服务编码', key: 'serviceCode', width: 180 },
  { title: '服务名称', key: 'serviceName', width: 200 },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row: Service) =>
      h(
        NTag,
        {
          type: getStatusTagType(row.status as number),
          size: 'small',
        },
        { default: () => getStatusText(row.status as number) }
      ),
  },
  { title: '排序', key: 'sort', width: 80 },
  { title: '备注', key: 'remark', width: 200, ellipsis: { tooltip: true } },
  {
    title: '创建时间',
    key: 'createTime',
    width: 160,
    render: (row: Service) => formatTime(row.createTime as string),
  },
  {
    title: '操作',
    key: 'actions',
    width: 180,
    fixed: 'right' as const,
    render: (row: Service) =>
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
                onClick: () => openEditModal(row.serviceCode),
              },
              { default: () => '编辑' }
            ),
            h(
              NPopconfirm,
              {
                onPositiveClick: () => handleDelete(row.serviceCode),
              },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该服务吗?',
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
    const { data } = await getServicePage({
      ...searchForm,
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
    tableData.value = data?.list || []
    total.value = data?.total || 0
  } catch (error) {
    console.error('加载服务数据失败:', error)
    window.$message?.error('加载服务数据失败')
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
  searchForm.serviceName = ''
  searchForm.serviceCode = ''
  searchForm.status = undefined
  initPageInfo()
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(serviceCode?: string) {
  if (!serviceCode) return
  modalMode.value = 'edit'
  modalInitialData.value = { serviceCode } as Service
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) {
    loadData()
  }
}

async function handleDelete(serviceCode?: string) {
  if (!serviceCode) return
  try {
    await deleteService(serviceCode)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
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
.service-list-container {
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