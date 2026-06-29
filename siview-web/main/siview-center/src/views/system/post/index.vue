<template>
  <div class="post-list-container">
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.postName"
          placeholder="搜索岗位名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NInput
          v-model:value="searchForm.postCode"
          placeholder="搜索岗位编码..."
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
        <NButton type="primary" @click="openAddModal">新增岗位</NButton>
        <NPopconfirm @positive-click="handleBatchDelete">
          <template #default> 确定批量删除选中的岗位吗？ </template>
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
          :row-key="(row: Post) => row.id ?? 0"
          v-model:checked-row-keys="selectedRowKeys"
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

    <PostFormModal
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
import PostFormModal from './PostFormModal.vue'
import { getPostPage, deletePost, deletePostBatch, updatePostStatus } from '@/api/system/post'
import type { Post } from '/#/type/system/post'
import type { SelectOption, DataTableColumns } from 'naive-ui'
import { debounce } from 'lodash-es'

const loading = ref(false)
const tableData = ref<Post[]>([])
const selectedRowKeys = ref<number[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<Post>()

const searchForm = reactive<Partial<Post>>({
  postName: '',
  postCode: '',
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

const columns: DataTableColumns<Post> = [
  { type: 'selection' },
  { title: '岗位名称', key: 'postName', width: 150 },
  { title: '岗位编码', key: 'postCode', width: 180 },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row: Post) =>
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
    render: (row: Post) => formatTime(row.createTime as string),
  },
  {
    title: '操作',
    key: 'actions',
    width: 200,
    fixed: 'right' as const,
    render: (row: Post) =>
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
                default: () => '确定删除该岗位吗?',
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
      const { data } = await getPostPage(
        {
          ...searchForm,
        },
        { pageNum: pageNum.value, pageSize: pageSize.value }
      )
      tableData.value = data?.list || []
      total.value = data?.total || 0
    }
  } catch (error) {
    console.error('加载岗位数据失败:', error)
    window.$message?.error('加载岗位数据失败')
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
  searchForm.postName = ''
  searchForm.postCode = ''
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
  modalInitialData.value = { id } as Post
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
    await updatePostStatus(id, newStatus)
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
    await deletePost(id)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

async function handleBatchDelete() {
  if (selectedRowKeys.value.length === 0) {
    window.$message?.warning('请选择要删除的岗位')
    return
  }
  try {
    await deletePostBatch(selectedRowKeys.value)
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
.post-list-container {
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