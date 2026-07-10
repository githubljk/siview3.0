<template>
  <div class="app-branch-container">
    <!-- 页面头部 -->
    <NCard class="header-card">
      <NSpace align="center" justify="space-between">
        <NSpace align="center" :size="16">
          <NButton quaternary @click="handleBack">
            <template #icon>
              <NIcon><ArrowLeftOutlined /></NIcon>
            </template>
            返回
          </NButton>
          <NDivider vertical />
          <NText strong style="font-size: 16px">
            {{ currentAppName ? `${currentAppName} - 分支管理` : '应用分支管理' }}
          </NText>
          <NTag v-if="currentAppKey" type="info" size="small">
            {{ currentAppKey }}
          </NTag>
        </NSpace>
        <NButton type="primary" @click="openAddModal">新增分支</NButton>
      </NSpace>
    </NCard>

    <!-- 分支列表 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: AppBranchListVO) => `${row.appKey}-${row.id}`"
          :bordered="false"
          :scroll-x="1600"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑分支弹窗 -->
    <AppBranchFormModal
      v-model:visible="showFormModal"
      :mode="formMode"
      :app-options="[]"
      :app-key="formAppKey"
      :app-name="formAppName"
      :initial-data="formInitialData"
      @submit="handleFormSubmit"
    />

    <!-- 开发人员分配弹窗 -->
    <BranchDeveloperAssignModal
      v-model:visible="showDeveloperModal"
      :app-key="developerModalAppKey"
       :branch-key="developerModalBranchKey"
      :branch-id="developerModalBranchId"
      :branch-name="developerModalBranchName"
      :developers="developerModalDevelopers"
      @submit="handleDeveloperModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * 应用分支管理页面
 *
 * 功能：
 * 1. 支持从应用列表跳转（带 appKey 参数）自动筛选指定应用的分支
 * 2. 支持独立访问，展示全部分支并提供应用筛选
 * 3. 分支增删改查、状态切换、进入子应用、分配开发人员
 */
import {
  NCard,
  NButton,
  NSpace,
  NDataTable,
  NTag,
  NSpin,
  NPopconfirm,
  NIcon,
  NDivider,
  NText,
} from 'naive-ui'
import { ArrowLeftOutlined } from '@vicons/antd'
import { h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AppBranchFormModal from './AppBranchFormModal.vue'
import BranchDeveloperAssignModal from './BranchDeveloperAssignModal.vue'
import {
  getAppBranchListByAppKey,
  deleteAppBranch,
  updateAppBranch,
  getAppBranchDetail,
} from '@/api/system/app-branch'
import { loadOnClick } from '@/plugins/micro-frontend/microAppService'
import { useMicroAppStoreWithOut } from '@/store/modules/microApp'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { AppBranchListVO, AppBranchVO } from '/#/type/system/app'
import type { DataTableColumns } from 'naive-ui'

const microAppStore = useMicroAppStoreWithOut()

const router = useRouter()
const route = useRoute()

/** 从路由参数获取应用标识（可选） */
const routeAppKey = computed(() => (route.query.appKey as string) || '')

/** 当前关联的应用信息 */
const currentAppKey = ref('')
const currentAppName = ref('')

// === 加载状态 ===
const loading = ref(false)

// === 分支数据 ===
const tableData = ref<AppBranchListVO[]>([])

// === 进入按钮 loading ===
const enterLoadingMap = ref<Record<string, boolean>>({})

// === 表单弹窗 ===
const showFormModal = ref(false)
const formMode = ref<'add' | 'edit'>('add')
const formAppKey = ref('')
const formAppName = ref('')
const formInitialData = ref<AppBranchVO>()

// === 开发人员弹窗 ===
const showDeveloperModal = ref(false)
const developerModalAppKey = ref('')
const developerModalBranchId = ref<null | number>() 
const developerModalBranchKey = ref('')
const developerModalBranchName = ref('')
const developerModalDevelopers = ref<string[]>([])

// === 筛选选项 ===

// === 标签渲染 ===
function getMainTagType(isMain?: number): 'success' | 'info' {
  return isMain === 1 ? 'success' : 'info'
}

function getMainText(isMain?: number): string {
  return isMain === 1 ? '主分支' : '普通'
}

function getVisibilityTagType(visibility?: number): 'success' | 'warning' {
  return visibility === 0 ? 'success' : 'warning'
}

function getVisibilityText(visibility?: number): string {
  return visibility === 0 ? '公开' : '私有'
}

function getStatusTagType(status?: number): 'success' | 'error' {
  return status === 0 ? 'success' : 'error'
}

function getStatusText(status?: number): string {
  return status === 0 ? '正常' : '禁用'
}

function formatTime(time?: string): string {
  if (!time) return '-'
  return new Date(time).toLocaleString()
}

// === 表格列定义 ===
const columns: DataTableColumns<AppBranchListVO> = [
  { title: '应用名称', key: 'appName', width: 150 },
  { title: '应用标识', key: 'appKey', width: 120 },
  { title: '分支标识', key: 'id', width: 120 },
  { title: '分支名称', key: 'branchName', width: 150 },
  {
    title: '类型',
    key: 'isMain',
    width: 100,
    render: (row: AppBranchListVO) =>
      h(NTag, { type: getMainTagType(row.isMain), size: 'small' }, { default: () => getMainText(row.isMain) }),
  },
  {
    title: '可见性',
    key: 'visibility',
    width: 80,
    render: (row: AppBranchListVO) =>
      h(NTag, { type: getVisibilityTagType(row.visibility), size: 'small' }, { default: () => getVisibilityText(row.visibility) }),
  },
  { title: '入口地址', key: 'url', width: 200, ellipsis: { tooltip: true } },
  {
    title: '状态',
    key: 'status',
    width: 80,
    render: (row: AppBranchListVO) =>
      h(NTag, { type: getStatusTagType(row.status), size: 'small' }, { default: () => getStatusText(row.status) }),
  },
  { title: '排序', key: 'sort', width: 60 },
  {
    title: '创建时间',
    key: 'createTime',
    width: 150,
    render: (row: AppBranchListVO) => formatTime(row.createTime),
  },
  {
    title: '操作',
    key: 'actions',
    width: 310,
    fixed: 'right' as const,
    render: (row: AppBranchListVO) =>
      h(NSpace, { size: 'small' }, {
        default: () => [
          h(NButton, {
            size: 'small', quaternary: true, type: 'primary',
            loading: enterLoadingMap.value[`${row.appKey}-${row.id}`],
            onClick: () => handleEnterBranch(row),
          }, { default: () => '进入' }),
          h(NButton, {
            size: 'small', quaternary: true,
            onClick: () => openEditModal(row),
          }, { default: () => '编辑' }),
          h(NButton, {
            size: 'small', quaternary: true, type: 'info',
            onClick: () => openDeveloperModal(row),
          }, { default: () => '开发人员' }),
          h(NButton, {
            size: 'small', quaternary: true,
            onClick: () => toggleStatus(row),
          }, { default: () => (row.status === 0 ? '禁用' : '启用') }),
          h(NPopconfirm, {
            onPositiveClick: () => row.id != null && handleDelete(row.appKey, String(row.id)),
          }, {
            trigger: () => h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
            default: () => '确定删除该分支吗?',
          }),
        ],
      }),
  },
]

// === 数据加载 ===

/** 加载分支数据 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await getAppBranchListByAppKey(currentAppKey.value)
    debugger
    data?.branches?.forEach(item => ((item as AppBranchListVO).appName = data.appName))
    tableData.value = (data?.branches as AppBranchListVO[]) || []


    // let filtered = data || []
    // // 应用筛选（使用路由参数）
    // if (currentAppKey.value) {
    //   filtered = filtered.filter(item => item.appKey === currentAppKey.value)
    // }

    // tableData.value = filtered
  } catch (error) {
    tableData.value =  []
    console.error('加载分支数据失败:', error)
    window.$message?.error('加载分支数据失败')
    tableData.value = []
  } finally {
    loading.value = false
  }
}

// === 弹窗操作 ===

function openAddModal() {
  formMode.value = 'add'
  formAppKey.value = currentAppKey.value
  formAppName.value = currentAppName.value
  formInitialData.value = undefined
  showFormModal.value = true
}

async function openEditModal(row: AppBranchListVO) {
  formMode.value = 'edit'
  formAppKey.value = row.appKey
  formAppName.value = row.appName || ''

  try {
    const { data } = await getAppBranchDetail(row.id!)
    if (data) {
      formInitialData.value = data
      showFormModal.value = true
    } else {
      window.$message?.error('获取分支详情失败')
    }
  } catch (error) {
    console.error('获取分支详情失败:', error)
    window.$message?.error('获取分支详情失败')
  }
}

function handleFormSubmit(success: boolean) {
  if (success) {
    loadData()
  }
}

function openDeveloperModal(row: AppBranchListVO) {
  developerModalAppKey.value = row.appKey
  developerModalBranchId.value = row.id
  developerModalBranchKey.value = row.id != null ? String(row.id) : ''
  developerModalBranchName.value = row.branchName || ''
  developerModalDevelopers.value = row.developers || []
  showDeveloperModal.value = true
}

function handleDeveloperModalSubmit(success: boolean) {
  if (success) {
    loadData()
  }
}

// === 数据操作 ===

async function handleDelete(appKey: string, id: string) {
  try {
    await deleteAppBranch(appKey, id)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

async function toggleStatus(row: AppBranchListVO) {
  const newStatus = row.status === 0 ? 1 : 0
  try {
    await updateAppBranch(row.appKey, {
      appKey: row.appKey,
      id: row.id,
      status: newStatus,
    } as AppBranchVO)
    window.$message?.success('状态更新成功')
    loadData()
  } catch (error) {
    console.error('状态更新失败:', error)
    window.$message?.error('状态更新失败')
  }
}

// async function handleEnterBranch(row: AppBranchListVO) {
//   debugger
//   const loadingKey = `${row.appKey}-${row.id}`
//   enterLoadingMap.value[loadingKey] = true
// debugger
//   try {
//     if (!row.url) {
//       window.$message?.warning('该分支未配置入口地址')
//       return
//     }

//     const success = await enterBranchMicroApp(
//       {
//         appKey: row.appKey,
//         branchUrl: row.url,
//         id: row.id,
//         branchName: row.branchName,
//       },
//       vueApp,
//       router
//     )

//     if (!success) {
//       window.$message?.error('进入子应用失败')
//     }
//   } catch (error) {
//     console.error('进入分支失败:', error)
//     window.$message?.error('进入子应用失败')
//   } finally {
//     enterLoadingMap.value[loadingKey] = false
//   }
// }




async function handleEnterBranch(row: AppBranchListVO) {
  const loadingKey = `${row.appKey}-${row.id}`
  enterLoadingMap.value[loadingKey] = true
  try {
    if (!row.url) {
      window.$message?.warning(`分支 ${row.branchName} 缺少有效的入口地址`)
      return
    }

    // 同步缓存 app 信息，方便 service 在加载时拿到 appName/branches
    microAppStore.addChildApp(row as any)

    await loadOnClick({
      appKey: row.appKey,
      rawBranchUrl: row.url,
      // 进入子应用 project-card 路由：URL = /siview-base/<appKey>/project-card
      // 子应用 router base = /siview-base/<appKey>，会 strip 出 /project-card 命中 ProjectCardRoute
      // targetSubPath: '/project-card',
    })
  } finally {
    enterLoadingMap.value[loadingKey] = false
  }
}

// === 导航 ===
function handleBack() {
  router.push(buildBaseAppPath('/app/app'))
}

// === 初始化 ===
onMounted(async () => {
  // 如果路由带 appKey 参数，设置当前应用信息
  if (routeAppKey.value) {
    currentAppKey.value = routeAppKey.value
  }

  loadData()
})
</script>

<style scoped>
.app-branch-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.header-card,
.table-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}
</style>
