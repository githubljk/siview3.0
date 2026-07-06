<template>
  <div class="task-list-container">
    <!-- 搜索工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NSelect
          v-model:value="searchProjectSign"
          :options="projectOptions"
          placeholder="选择项目"
          style="width: 240px"
          clearable
          filterable
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NDivider vertical />
        <NButton type="primary" @click="openOperation('import')">导入</NButton>
        <NButton type="primary" @click="openOperation('export')">导出</NButton>
        <NButton type="primary" @click="openOperation('copy')">复制</NButton>
        <NButton type="primary" @click="openOperation('restore')">恢复</NButton>
        <NButton type="primary" @click="openOperation('backup')">备份</NButton>
      </NSpace>
    </NCard>

    <!-- 数据表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: TaskExecutionVO) => row.id"
          :bordered="false"
          :scroll-x="1200"
        />
      </NSpin>
      <div v-if="total > 0" class="pagination">
        <NPagination
          v-model:page="pageNum"
          v-model:page-size="pageSize"
          :page-count="Math.ceil(total / pageSize)"
          :page-sizes="[10, 20, 50]"
          show-size-picker
          @update:page="loadData"
          @update:page-size="handlePageSizeChange"
        />
      </div>
    </NCard>

    <!-- 任务详情弹窗 -->
    <TaskDetailModal v-model:visible="showDetailModal" :execution-id="currentExecutionId" />

    <!-- 任务操作弹窗 -->
    <TaskOperationModal
      v-model:visible="showOperationModal"
      :operation="currentOperation"
      @submit="handleOperationSubmit"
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
  NSpin,
  NSelect,
  NPagination,
  NPopconfirm,
  NDivider,
} from 'naive-ui'
import { h } from 'vue'
import TaskDetailModal from './TaskDetailModal.vue'
import TaskOperationModal from './TaskOperationModal.vue'
import { getTaskList, retryTask } from '@/api/project-admin/project-task'
import { listProjectInfo } from '@/api/project-admin/project-info'
import type { TaskExecutionVO } from '/#/type/project/project-task'
import type { ProjectInfo } from '/#/type/project/project-info'
import type { DataTableColumns } from 'naive-ui'

type OperationType = 'import' | 'export' | 'copy' | 'restore' | 'backup'

const loading = ref(false)
const tableData = ref<TaskExecutionVO[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const searchProjectSign = ref<string | null>(null)
const projectOptions = ref<{ label: string; value: string }[]>([])

const showDetailModal = ref(false)
const currentExecutionId = ref<string>('')

const showOperationModal = ref(false)
const currentOperation = ref<OperationType>('import')

/** 格式化时间 */
function formatTime(time: string): string {
  if (!time) return '-'
  return time.replace('T', ' ').slice(0, 19)
}

/** 渲染 statusMap 为 NTag 列表 */
function renderStatusMap(statusMap: Record<string, string>) {
  if (!statusMap || Object.keys(statusMap).length === 0) {
    return h('span', {}, { default: () => '-' })
  }
  const tagTypeMap: Record<string, 'info' | 'warning' | 'success' | 'error'> = {
    CHECKING: 'info',
    EXECUTING: 'warning',
    SUCCESS: 'success',
    FAILED: 'error',
  }
  return h(
    NSpace,
    { size: 4, wrap: true },
    {
      default: () =>
        Object.entries(statusMap).map(([service, status]) =>
          h(
            NTag,
            { size: 'small', type: tagTypeMap[status] || 'default' },
            { default: () => `${service}: ${status}` }
          )
        ),
    }
  )
}

/** 表格列定义 */
const columns: DataTableColumns<TaskExecutionVO> = [
  { title: '执行ID', key: 'id', width: 180, ellipsis: { tooltip: true } },
  { title: '目标项目', key: 'targetSign', width: 120 },
  { title: '参考项目', key: 'referSign', width: 120 },
  { title: '任务编码', key: 'taskCode', width: 120, ellipsis: { tooltip: true } },
  {
    title: '执行服务',
    key: 'executors',
    width: 150,
    render: row => {
      if (!row.executors?.length) return h('span', {}, { default: () => '-' })
      return h(
        NSpace,
        { size: 4, wrap: true },
        {
          default: () =>
            row.executors.map(e => h(NTag, { size: 'small', type: 'info' }, { default: () => e })),
        }
      )
    },
  },
  { title: '操作人', key: 'operator', width: 100 },
  {
    title: '开始时间',
    key: 'startTime',
    width: 170,
    render: row => formatTime(row.startTime),
  },
  {
    title: '完成时间',
    key: 'finishTime',
    width: 170,
    render: row => formatTime(row.finishTime),
  },
  {
    title: '状态',
    key: 'statusMap',
    width: 200,
    render: row => renderStatusMap(row.statusMap),
  },
  {
    title: '操作',
    key: 'actions',
    width: 150,
    fixed: 'right',
    render: row =>
      h(
        NSpace,
        { size: 'small' },
        {
          default: () => [
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => openDetail(row.id) },
              { default: () => '详情' }
            ),
            h(
              NPopconfirm,
              { onPositiveClick: () => handleRetry(row.id) },
              {
                trigger: () =>
                  h(
                    NButton,
                    { size: 'small', quaternary: true, type: 'warning' },
                    { default: () => '重试' }
                  ),
                default: () => '确定重试该任务吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 加载项目列表（用于筛选和操作弹窗） */
async function loadProjects() {
  try {
    const { data } = await listProjectInfo()
    projectOptions.value = (data || []).map((p: ProjectInfo) => ({
      label: `${p.name}（${p.sign}）`,
      value: p.sign!,
    }))
  } catch (error) {
    console.error('加载项目列表失败:', error)
  }
}

/** 加载任务列表 */
async function loadData() {
  if (!searchProjectSign.value) {
    tableData.value = []
    total.value = 0
    return
  }
  loading.value = true
  try {
    const { data } = await getTaskList(searchProjectSign.value, {
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
    tableData.value = data?.list || []
    total.value = data?.total || 0
  } catch (error) {
    console.error('加载任务列表失败:', error)
    window.$message?.error('加载任务列表失败')
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  pageNum.value = 1
  loadData()
}

function handleReset() {
  searchProjectSign.value = null
  pageNum.value = 1
  tableData.value = []
  total.value = 0
}

function handlePageSizeChange(size: number) {
  pageSize.value = size
  pageNum.value = 1
  loadData()
}

function openDetail(executionId: string) {
  currentExecutionId.value = executionId
  showDetailModal.value = true
}

function openOperation(type: OperationType) {
  currentOperation.value = type
  showOperationModal.value = true
}

async function handleRetry(executionId: string) {
  try {
    await retryTask(executionId)
    window.$message?.success('重试任务已提交')
    loadData()
  } catch (error) {
    console.error('重试失败:', error)
    window.$message?.error('重试失败')
  }
}

function handleOperationSubmit(success: boolean) {
  if (success && searchProjectSign.value) {
    loadData()
  }
}

onMounted(() => {
  loadProjects()
})
</script>

<style scoped>
.task-list-container {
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

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
