<template>
  <div class="service-list-container">
    <!-- 搜索工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchServiceCode"
          placeholder="搜索服务标识..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增服务配置</NButton>
      </NSpace>
    </NCard>

    <!-- 数据表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="filteredTableData"
          :row-key="(row: ProjectServiceConfig) => row.id!"
          :bordered="false"
          :scroll-x="800"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑弹窗 -->
    <ServiceFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :initial-data="modalInitialData"
      @submit="handleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { NCard, NButton, NSpace, NDataTable, NTag, NSpin, NInput, NPopconfirm } from 'naive-ui'
import { h } from 'vue'
import { debounce } from 'lodash-es'
import ServiceFormModal from './ServiceFormModal.vue'
import {
  listServiceConfig,
  deleteServiceConfig,
  updateServiceConfigStatus,
} from '@/api/project-admin/project-service-config'
import type { ProjectServiceConfig } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { StatusEnum } from '@/enums'

const loading = ref(false)
const tableData = ref<ProjectServiceConfig[]>([])
const searchServiceCode = ref('')
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProjectServiceConfig>()

/** 过滤后的数据 */
const filteredTableData = computed(() => {
  if (!searchServiceCode.value) return tableData.value
  return tableData.value.filter(item =>
    item.serviceCode.toLowerCase().includes(searchServiceCode.value.toLowerCase())
  )
})

/** 表格列定义 */
const columns: DataTableColumns<ProjectServiceConfig> = [
  { title: '服务标识', key: 'serviceCode', width: 200, fixed: 'left' },
  {
    title: '模块列表',
    key: 'modules',
    width: 300,
    render: row => {
      if (!row.modules?.length) return h('span', {}, { default: () => '-' })
      return h(
        NSpace,
        { size: 'small', wrap: true },
        {
          default: () =>
            row.modules!.map(m => h(NTag, { size: 'small', type: 'info' }, { default: () => m })),
        }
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
  { title: '备注', key: 'remark', width: 200, ellipsis: { tooltip: true } },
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
              { size: 'small', quaternary: true, onClick: () => openEditModal(row) },
              { default: () => '编辑' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                type: row.status === StatusEnum.NORMAL ? 'warning' : 'success',
                onClick: () => handleToggleStatus(row),
              },
              { default: () => (row.status === StatusEnum.NORMAL ? '停用' : '启用') }
            ),
            h(
              NPopconfirm,
              { onPositiveClick: () => handleDelete(row.id!) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该服务配置吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 加载数据 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await listServiceConfig()
    tableData.value = data || []
  } catch (error) {
    console.error('加载服务配置列表失败:', error)
    window.$message?.error('加载服务配置列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearchInput = debounce(() => {
  loadData()
}, 500)

function handleSearch() {
  loadData()
}

function handleReset() {
  searchServiceCode.value = ''
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: ProjectServiceConfig) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleToggleStatus(row: ProjectServiceConfig) {
  try {
    const newStatus = row.status === StatusEnum.NORMAL ? StatusEnum.FORBIDDEN : StatusEnum.NORMAL
    await updateServiceConfigStatus({ id: row.id, status: newStatus } as ProjectServiceConfig)
    window.$message?.success('状态修改成功')
    loadData()
  } catch (error) {
    console.error('状态修改失败:', error)
    window.$message?.error('状态修改失败')
  }
}

async function handleDelete(id: number) {
  try {
    await deleteServiceConfig(id)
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
.service-list-container {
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
</style>
