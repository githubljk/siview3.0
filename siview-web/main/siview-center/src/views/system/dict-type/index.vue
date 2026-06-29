<template>
  <div class="dict-type-list-container">
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.dictName"
          placeholder="搜索字典名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NInput
          v-model:value="searchForm.dictType"
          placeholder="搜索字典类型..."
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
        <NButton type="primary" @click="openAddModal">新增字典类型</NButton>
      </NSpace>
    </NCard>

    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: SysDictType) => row.id ?? 0"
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

    <DictTypeFormModal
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
import DictTypeFormModal from './DictTypeFormModal.vue'
import { getDictTypePage, deleteDictType, updateDictTypeStatus } from '@/api/system/dict-type'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { SysDictType } from '/#/type/system/dict-type'
import type { SelectOption, DataTableColumns } from 'naive-ui'
import { debounce } from 'lodash-es'

const router = useRouter()
const loading = ref(false)
const tableData = ref<SysDictType[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<SysDictType>()

const searchForm = reactive<Partial<SysDictType>>({
  dictName: '',
  dictType: '',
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

const columns: DataTableColumns<SysDictType> = [
  { title: '字典名称', key: 'dictName', width: 180 },
  { title: '字典类型', key: 'dictType', width: 180 },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row: SysDictType) =>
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
    render: (row: SysDictType) => formatTime(row.createTime as string),
  },
  {
    title: '操作',
    key: 'actions',
    width: 250,
    fixed: 'right' as const,
    render: (row: SysDictType) =>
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
                onClick: () => goToDictData(row.dictType),
              },
              { default: () => '详情' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                onClick: () => openEditModal(row.dictType),
              },
              { default: () => '编辑' }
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
                default: () => '确定删除该字典类型吗?',
              }
            ),
          ],
        }
      ),
  },
]

function formatTime(time?: string): string {
  if (!time) return '-'
  return new Date(time).toLocaleString()
}

async function loadData() {
  loading.value = true
  try {
    const { data } = await getDictTypePage({
      ...searchForm,
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
    tableData.value = data?.list || []
    total.value = data?.total || 0
  } catch (error) {
    console.error('加载字典类型数据失败:', error)
    window.$message?.error('加载字典类型数据失败')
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
  searchForm.dictName = ''
  searchForm.dictType = ''
  searchForm.status = undefined
  initPageInfo()
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(dictType?: string) {
  if (!dictType) return
  modalMode.value = 'edit'
  modalInitialData.value = { dictType } as SysDictType
  showModal.value = true
}

function goToDictData(dictType?: string) {
  if (!dictType) return
  // 使用路径跳转，避免依赖后端菜单的name配置
  router.push({
    path: buildBaseAppPath('/system/dict-data'),
    query: { dictType },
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
    await updateDictTypeStatus(id, newStatus)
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
    await deleteDictType(id)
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
.dict-type-list-container {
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
