<template>
  <div class="dict-data-list-container">
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NButton text @click="goBack">
          <template #icon>
            <NIcon>
              <ArrowBack />
            </NIcon>
          </template>
          返回
        </NButton>
        <NDivider vertical />
        <div class="dict-type-info">
          <span class="label">字典类型：</span>
          <span class="value">{{ dictType }}</span>
        </div>
        <NDivider vertical />
        <NInput
          v-model:value="searchForm.dictLabel"
          placeholder="搜索字典标签..."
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
        <NButton type="primary" @click="openAddModal">新增字典值</NButton>
      </NSpace>
    </NCard>

    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: DictData) => row.id ?? 0"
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

    <DictDataFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :initial-data="modalInitialData"
      :dict-type="dictType"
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
  NDivider,
  NIcon,
} from 'naive-ui'
import { h } from 'vue'
import { ArrowBack } from '@vicons/ionicons5'
import { useRouter, useRoute } from 'vue-router'
import DictDataFormModal from './DictDataFormModal.vue'
import {
  getDictDataPage,
  deleteDictData,
  updateDictDataStatus,
} from '@/api/system/dict-data'
import { buildBaseAppPath } from '@/utils/router-helper'
import { debounce } from 'lodash-es'

import type { DictData } from '/#/type/system/dict-data'
import type { SelectOption, DataTableColumns } from 'naive-ui'

const router = useRouter()
const route = useRoute()
const dictType = computed(() => (route.query.dictType as string) || '')

const loading = ref(false)
const tableData = ref<DictData[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<DictData>()

const searchForm = reactive<Partial<DictData>>({
  dictLabel: '',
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

function getIsDefaultText(isDefault: number): string {
  return isDefault === 1 ? '是' : '否'
}

function getIsDefaultTagType(isDefault: number): 'info' | 'success' {
  return isDefault === 1 ? 'success' : 'info'
}

const columns: DataTableColumns<DictData> = [
  { title: '字典标签', key: 'dictLabel', width: 180 },
  { title: '字典键值', key: 'dictValue', width: 180 },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row: DictData) =>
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
    title: '是否默认',
    key: 'isDefault',
    width: 100,
    render: (row: DictData) =>
      h(
        NTag,
        {
          type: getIsDefaultTagType(row.isDefault as number),
          size: 'small',
        },
        { default: () => getIsDefaultText(row.isDefault as number) }
      ),
  },
  { title: '排序', key: 'sort', width: 80 },
  { title: '备注', key: 'remark', width: 200, ellipsis: { tooltip: true } },
  {
    title: '创建时间',
    key: 'createTime',
    width: 160,
    render: (row: DictData) => formatTime(row.createTime as string),
  },
  {
    title: '操作',
    key: 'actions',
    width: 200,
    fixed: 'right' as const,
    render: (row: DictData) =>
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
                default: () => '确定删除该字典值吗?',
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

function goBack() {
  router.push({
    path: buildBaseAppPath('/system/dict-type'),
  })
}

async function loadData() {
  loading.value = true
  try {
    const { data } = await getDictDataPage({
      dictType: dictType.value,
      ...searchForm,
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
    tableData.value = data?.list || []
    total.value = data?.total || 0
  } catch (error) {
    console.error('加载字典值数据失败:', error)
    window.$message?.error('加载字典值数据失败')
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
  searchForm.dictLabel = ''
  searchForm.status = undefined
  initPageInfo()
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = { dictType: dictType.value } as DictData
  showModal.value = true
}

function openEditModal(id?: number) {
  if (!id) return
  modalMode.value = 'edit'
  modalInitialData.value = { id } as DictData
  showModal.value = true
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
    await updateDictDataStatus(id, newStatus)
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
    await deleteDictData(id)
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

watch(
  () => dictType.value,
  () => {
    loadData()
  }
)

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.dict-data-list-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.toolbar-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.dict-type-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dict-type-info .label {
  color: var(--text-color-2);
  font-size: 14px;
}

.dict-type-info .value {
  color: var(--text-color-1);
  font-weight: 500;
  font-size: 14px;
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