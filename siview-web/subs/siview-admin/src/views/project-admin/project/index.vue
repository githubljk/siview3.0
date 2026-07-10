<template>
  <div class="project-list-container">
    <!-- 搜索工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.name"
          placeholder="搜索项目名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NSelect
          v-model:value="searchForm.taskStatus"
          :options="TASK_STATUS_OPTIONS"
          placeholder="任务状态"
          style="width: 140px"
          clearable
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增项目</NButton>
      </NSpace>
    </NCard>

    <!-- 数据表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: ProjectInfo) => row.id!"
          :bordered="false"
          :scroll-x="1300"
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

    <!-- 新增/编辑弹窗 -->
    <ProjectFormModal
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
  NSpin,
  NInput,
  NSelect,
  NPagination,
  NPopconfirm,
} from 'naive-ui'
import { h } from 'vue'
import { debounce } from 'lodash-es'
import ProjectFormModal from './ProjectFormModal.vue'
import ProjectPreviewImage from './components/ProjectPreviewImage.vue'
import { getProjectInfoPage, deleteProjectInfo } from '@/api/project-admin/project-info'
import type { ProjectInfo } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { TASK_STATUS_OPTIONS, TASK_STATUS_TAG_TYPE, TASK_STATUS_LABEL, StatusEnum } from '@/enums'
import { useRouter } from 'vue-router'
import { ProjectDetailRoute } from '@/router'
import { useProjectCore } from '@/hooks/project/useProjectCore'

const router = useRouter()
const { setProjectSign } = useProjectCore()

/** 进入项目详情（project-core 路由） */
function handleEnterProject(row: ProjectInfo) {
  // 先设定项目标识，使后续 /core 请求自动携带 X-Project-Sign 头
  setProjectSign(row.sign)
  router.push({ name: ProjectDetailRoute.name, query: { sign: row.sign } })
}

const loading = ref(false)
const tableData = ref<ProjectInfo[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProjectInfo>()

/**
 * 项目预览图定向刷新触发器：sign -> 计数器
 * 仅刷新指定项目 sign 的预览图，避免编辑一个项目就重拉全表预览图
 */
const previewRefreshTriggers = reactive(new Map<string, number>())

/** 格式化时间戳为日期字符串 */
function formatDate(timestamp: number): string {
  const date = new Date(timestamp)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const searchForm = reactive<Partial<ProjectInfo>>({
  name: '',
  taskStatus: undefined,
})

/** 表格列定义（用 computed 包裹，使定向刷新触发器变化时能重新渲染对应行的预览图） */
const columns = computed<DataTableColumns<ProjectInfo>>(() => [
  { title: '项目名称', key: 'name', width: 180, fixed: 'left' },
  { title: '项目标识', key: 'sign', width: 150, ellipsis: { tooltip: true } },
  {
    title: '预览图',
    key: 'previewImage',
    width: 100,
    render: row =>
      h(ProjectPreviewImage, {
        sign: row.sign,
        // 仅读取本行 sign 对应的刷新计数，父组件定向 +1 时仅触发该行重拉
        refreshKey: previewRefreshTriggers.get(row.sign) || 0,
        width: 48,
        height: 48,
      }),
  },
  {
    title: '开始时间',
    key: 'startTime',
    width: 160,
    render: row => (row.startTime ? formatDate(row.startTime) : '-'),
  },
  {
    title: '结束时间',
    key: 'endTime',
    width: 160,
    render: row => (row.endTime ? formatDate(row.endTime) : '-'),
  },
  {
    title: '任务状态',
    key: 'taskStatus',
    width: 100,
    render: row => {
      if (!row.taskStatus) return h('span', {}, { default: () => '-' })
      return h(
        NTag,
        { type: TASK_STATUS_TAG_TYPE[row.taskStatus] || 'default', size: 'small' },
        { default: () => TASK_STATUS_LABEL[row.taskStatus!] || row.taskStatus }
      )
    },
  },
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
              {
                size: 'small',
                type: 'primary',
                quaternary: true,
                onClick: () => handleEnterProject(row),
              },
              { default: () => '进入' }
            ),
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => openEditModal(row) },
              { default: () => '编辑' }
            ),
            h(
              NPopconfirm,
              { onPositiveClick: () => handleDelete(row.sign!) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该项目吗？',
              }
            ),
          ],
        }
      ),
  },
])

/** 加载数据 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await getProjectInfoPage(searchForm, {
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
    tableData.value = data?.list || []
    total.value = data?.total || 0
  } catch (error) {
    console.error('加载项目列表失败:', error)
    window.$message?.error('加载项目列表失败')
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
  searchForm.name = ''
  searchForm.taskStatus = undefined
  pageNum.value = 1
  loadData()
}

function handlePageSizeChange(size: number) {
  pageSize.value = size
  pageNum.value = 1
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: ProjectInfo) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

async function handleModalSubmit(success: boolean, sign?: string) {
  if (!success) return
  await loadData()
  // 仅刷新被编辑/新增项目的预览图，避免重拉整页所有项目的预览图
  if (sign) {
    previewRefreshTriggers.set(sign, (previewRefreshTriggers.get(sign) || 0) + 1)
  }
}

async function handleDelete(sign: string) {
  try {
    await deleteProjectInfo(sign)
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
.project-list-container {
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
