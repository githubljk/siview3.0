<template>
  <div class="app-list-container">
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.appName"
          placeholder="搜索应用名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NInput
          v-model:value="searchForm.appKey"
          placeholder="搜索应用标识..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增应用</NButton>
      </NSpace>
    </NCard>

    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="filteredData"
          :row-key="(row: AppVO) => row.appKey"
          :bordered="false"
          :scroll-x="1400"
          :height="500"
        />
      </NSpin>
    </NCard>

    <AppFormModal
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
} from 'naive-ui'
import { h, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppFormModal from './AppFormModal.vue'
import { getAppList, deleteApp } from '@/api/system/app'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { AppVO } from '/#/type/system/app'
import { debounce } from 'lodash-es'
import { StatusEnum } from '@/enums'

const router = useRouter()

const loading = ref(false)
const tableData = ref<AppVO[]>([])

const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<AppVO>()


const searchForm = reactive({
  appName: '',
  appKey: '',
})

function getStatusTagType(status?: number): 'success' | 'error' | 'warning' {
  if (status === StatusEnum.NORMAL) return 'success'
  if (status === StatusEnum.FORBIDDEN) return 'error'
  return 'warning'
}

function getStatusText(status?: number): string {
  if (status === StatusEnum.NORMAL) return '正常'
  if (status === StatusEnum.FORBIDDEN) return '禁用'
  return '未知'
}

const filteredData = computed(() => {
  let data = tableData.value
  if (searchForm.appName) {
    data = data.filter(item => item.appName?.includes(searchForm.appName))
  }
  if (searchForm.appKey) {
    data = data.filter(item => item.appKey?.includes(searchForm.appKey))
  }
  return data
})

const columns = [
  { title: '应用名称', key: 'appName', width: 150 },
  { title: '应用标识', key: 'appKey', width: 180 },
  { title: '描述', key: 'description', width: 200, ellipsis: { tooltip: true } },
  { title: '前端框架', key: 'framework', width: 120 },
  { title: '构建工具', key: 'buildTool', width: 120 },
  { title: '开发语言', key: 'language', width: 100 },
  {
    title: '分支数',
    key: 'branches',
    width: 100,
    render: (row: AppVO) => row.branches?.length || 0,
  },
  {
    title: '依赖服务',
    key: 'serviceCodes',
    width: 100,
    render: (row: AppVO) => row.serviceCodes?.length || 0,
  },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row: AppVO) =>
      h(
        NTag,
        {
          type: getStatusTagType(row.status),
          size: 'small',
        },
        { default: () => getStatusText(row.status) }
      ),
  },
  { title: '排序', key: 'sort', width: 80 },
  {
    title: '操作',
    key: 'actions',
    width: 300,
    fixed: 'right' as const,
    render: (row: AppVO) =>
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
                type: 'primary',
                onClick: () => goToBranchPage(row.appKey),
              },
              { default: () => '管理分支' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                type: 'primary',
                onClick: () => goToServicePage(row.appKey, row.appName),
              },
              { default: () => '依赖服务' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                onClick: () => handleDelete(row.appKey),
              },
              { default: () => '删除' }
            ),
          ],
        }
      ),
  },
]

async function loadData() {
  loading.value = true
  try {
    const { data } = await getAppList()
    tableData.value = data || []
  } catch (error) {
    console.error('加载应用数据失败:', error)
    window.$message?.error('加载应用数据失败')
    tableData.value = []
  } finally {
    loading.value = false
  }
}

const handleSearchInput = debounce(() => {
  // 本地筛选，无需重新请求
}, 500)

function handleSearch() {
  // 重新请求后端数据
  loadData()
}

function handleReset() {
  searchForm.appName = ''
  searchForm.appKey = ''
  // 重置后重新请求后端数据
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: AppVO) {
  modalMode.value = 'edit'
  modalInitialData.value = row
  showModal.value = true
}

/** 跳转到分支管理页面 */
function goToBranchPage(appKey: string) {
  router.push({
    path: buildBaseAppPath('/app/app-branch'),
    query: { appKey },
  })
}

function goToServicePage(appKey: string, _appName?: string) {
  router.push({
    path: buildBaseAppPath('/app/app-service'),
    query: { appKey },
  })
}

function handleModalSubmit(success: boolean) {
  if (success) {
    loadData()
  }
}

async function handleDelete(appKey: string) {
  try {
    await deleteApp(appKey)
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
.app-list-container {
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
</style>