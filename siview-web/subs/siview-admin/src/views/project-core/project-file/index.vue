<template>
  <div class="file-list-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchFileName"
          placeholder="搜索文件名..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NDatePicker
          v-model:value="searchTimeRange"
          type="datetimerange"
          clearable
          style="width: 380px"
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openUploadModal">上传文件</NButton>
        <NPopconfirm :disabled="checkedRowKeys.length === 0" @positive-click="handleBatchDelete">
          <template #trigger>
            <NButton type="error" :disabled="checkedRowKeys.length === 0">批量删除</NButton>
          </template>
          确定删除选中的文件吗？
        </NPopconfirm>
      </NSpace>
    </NCard>

    <!-- 文件表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          v-model:checked-row-keys="checkedRowKeys"
          :columns="columns"
          :data="tableData"
          :row-key="(row: ProjectFile) => row.id!"
          :bordered="false"
          :scroll-x="1200"
        />
      </NSpin>
    </NCard>

    <!-- 分页 -->
    <div class="pagination-wrapper">
      <NPagination
        v-model:page="pageNum"
        :page-size="pageSize"
        :item-count="total"
        :page-sizes="[10, 20, 50, 100]"
        show-size-picker
        @update:page="handlePageChange"
        @update:page-size="handlePageSizeChange"
      />
    </div>

    <!-- 上传弹窗 -->
    <FileUploadModal
      v-model:visible="uploadModalVisible"
      @submit="handleUploadSubmit"
    />

    <!-- 重命名弹窗 -->
    <NModal
      v-model:show="renameModalVisible"
      preset="card"
      title="重命名文件"
      style="width: 450px"
    >
      <NForm ref="renameFormRef" :model="renameForm" label-placement="left" label-width="80px">
        <NFormItem label="文件名" path="fileName" :rule="renameRule">
          <NInput v-model:value="renameForm.fileName" placeholder="请输入新文件名" />
        </NFormItem>
      </NForm>
      <template #footer>
        <NSpace justify="end">
          <NButton @click="renameModalVisible = false">取消</NButton>
          <NButton type="primary" :loading="renameLoading" @click="handleRenameConfirm">确定</NButton>
        </NSpace>
      </template>
    </NModal>
  </div>
</template>

<script setup lang="ts">
import {
  NButton,
  NCard,
  NDataTable,
  NDatePicker,
  NInput,
  NModal,
  NPopconfirm,
  NPagination,
  NSpace,
  NSpin,
  NTag,
} from 'naive-ui'
import { h } from 'vue'
import { debounce } from 'lodash-es'
import FileUploadModal from './FileUploadModal.vue'
import {
  getProjectFilePage,
  deleteProjectFile,
  downloadProjectFile,
  renameProjectFile,
} from '@/api/project-core/project-file'
import type { ProjectFile } from '/#/type/project'
import type { DataTableColumns, DataTableRowKey, FormInst, FormRules } from 'naive-ui'
import { FILE_TYPE_LABEL, FILE_TYPE_TAG_TYPE } from '@/enums'

const loading = ref(false)
const tableData = ref<ProjectFile[]>([])
const searchFileName = ref('')
const searchTimeRange = ref<[number, number] | null>(null)
const pageNum = ref(1)
const pageSize = ref(20)
const total = ref(0)
const checkedRowKeys = ref<DataTableRowKey[]>([])

/** 上传弹窗 */
const uploadModalVisible = ref(false)

/** 重命名弹窗 */
const renameModalVisible = ref(false)
const renameLoading = ref(false)
const renameFormRef = ref<FormInst | null>(null)
const renameForm = reactive({ id: 0, fileName: '' })
const renameRule: FormRules = {
  fileName: [{ required: true, message: '请输入文件名', trigger: 'blur' }],
}

/** 格式化文件大小 */
function formatFileSize(bytes?: number): string {
  if (!bytes || bytes === 0) return '-'
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`
}

/** 格式化时间戳为字符串 */
function formatTimestamp(ts?: string | number): string {
  if (!ts) return '-'
  const date = new Date(ts)
  if (Number.isNaN(date.getTime())) return '-'
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

const columns: DataTableColumns<ProjectFile> = [
  { type: 'selection' },
  { title: '文件名', key: 'fileName', width: 250, fixed: 'left', ellipsis: { tooltip: true } },
  { title: '后缀', key: 'suffix', width: 80 },
  {
    title: '大小',
    key: 'fileSize',
    width: 100,
    render: row => formatFileSize(row.fileSize),
  },
  {
    title: '类型',
    key: 'type',
    width: 80,
    render: row => {
      const fileType = row.type
      if (fileType === undefined || fileType === null) return h('span', {}, '-')
      return h(
        NTag,
        { type: FILE_TYPE_TAG_TYPE[fileType] || 'default', size: 'small' },
        { default: () => FILE_TYPE_LABEL[fileType] || fileType }
      )
    },
  },
  { title: 'MIME', key: 'mimeType', width: 150, ellipsis: { tooltip: true } },
  { title: '上传时间', key: 'createTime', width: 170, render: row => formatTimestamp(row.createTime) },
  {
    title: '操作',
    key: 'actions',
    width: 200,
    fixed: 'right',
    render: row =>
      h(
        NSpace,
        { size: 'small' },
        {
          default: () => [
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => handleDownload(row) },
              { default: () => '下载' }
            ),
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => openRenameModal(row) },
              { default: () => '重命名' }
            ),
            h(
              NPopconfirm,
              { onPositiveClick: () => handleDelete(row.id!) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该文件吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 加载文件列表 */
async function loadData() {
  loading.value = true
  try {
    const params: Partial<ProjectFile> = {}
    if (searchFileName.value.trim()) {
      params.fileNameLike = searchFileName.value.trim()
    }
    if (searchTimeRange.value) {
      params.startTime = new Date(searchTimeRange.value[0]).toISOString()
      params.endTime = new Date(searchTimeRange.value[1]).toISOString()
    }
    const { data } = await getProjectFilePage(params, {
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
    tableData.value = data?.list || []
    total.value = data?.total || 0
  } catch (error) {
    console.error('加载文件列表失败:', error)
    window.$message?.error('加载文件列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearchInput = debounce(() => {
  pageNum.value = 1
  loadData()
}, 500)

function handleSearch() {
  pageNum.value = 1
  loadData()
}

function handleReset() {
  searchFileName.value = ''
  searchTimeRange.value = null
  pageNum.value = 1
  checkedRowKeys.value = []
  loadData()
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

function openUploadModal() {
  uploadModalVisible.value = true
}

function handleUploadSubmit(success: boolean) {
  if (success) loadData()
}

/** 下载文件 */
async function handleDownload(row: ProjectFile) {
  try {
    const blob = await downloadProjectFile(row.id!)
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = row.fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('下载文件失败:', error)
    window.$message?.error('下载文件失败')
  }
}

/** 打开重命名弹窗 */
function openRenameModal(row: ProjectFile) {
  renameForm.id = row.id!
  renameForm.fileName = row.fileName
  renameModalVisible.value = true
}

/** 确认重命名 */
async function handleRenameConfirm() {
  try {
    await renameFormRef.value?.validate()
    renameLoading.value = true
    await renameProjectFile(renameForm.id, renameForm.fileName)
    window.$message?.success('重命名成功')
    renameModalVisible.value = false
    loadData()
  } catch (error: any) {
    if (error?.fields) {
      const errorMsg = Object.values(error.fields)
        .flat()
        .map((e: any) => e?.message)
        .filter(Boolean)
        .join('; ')
      window.$message?.error(errorMsg)
    } else {
      console.error('重命名失败:', error)
      window.$message?.error('重命名失败')
    }
  } finally {
    renameLoading.value = false
  }
}

async function handleDelete(id: number) {
  try {
    await deleteProjectFile([id])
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
    await deleteProjectFile(checkedRowKeys.value.map(Number))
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
.file-list-container {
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

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
}
</style>
