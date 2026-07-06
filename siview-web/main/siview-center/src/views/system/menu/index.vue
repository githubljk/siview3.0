<template>
  <div class="menu-list-container">
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.menuName"
          placeholder="搜索菜单名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NSelect
          v-model:value="searchForm.menuType"
          :options="getMenuTypeOptions"
          placeholder="菜单类型"
          style="width: 140px"
          clearable
          @update:value="handleSearch"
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
        <NButton type="primary" @click="() => openAddModal()">新增菜单</NButton>
        <NButton @click="handleExpandAll">展开/折叠</NButton>
      </NSpace>
    </NCard>

    <NCard class="table-card">
      <NSpin :show="loadingApps">
        <NTabs v-model:value="currentAppKey" type="line" @update:value="handleTabChange">
          <NTabPane
            v-for="tab in appTabs"
            :key="tab.key ?? 'unclassified'"
            :name="tab.key ?? ''"
            :tab="tab.label"
          >
            <NSpin :show="loading">
              <NDataTable
                :columns="columns"
                :data="filteredTableData"
                :row-key="(row: Menu) => row.id"
                :bordered="false"
                :scroll-x="1400"
                :max-height="600"
              />
            </NSpin>
          </NTabPane>
        </NTabs>
      </NSpin>
    </NCard>

    <MenuFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :initial-data="modalInitialData"
      :app-key="currentAppKey"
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
  NTabs,
  NTabPane,
  NPopconfirm,
} from 'naive-ui'
import { h, computed } from 'vue'
import { debounce } from 'lodash-es'
import MenuFormModal from './MenuFormModal.vue'
import { deleteMenu, updateMenuStatus, getMenusByAppKey } from '@/api/system/menu'
import { getAppList } from '@/api/system/app'
import type { Menu } from '/#/type/system/menu'
import type { MenuAppTab } from '@/enums/system/menu-enums'
import type { SelectOption } from 'naive-ui'
import { UNCLASSIFIED_MENU_LABEL } from '@/enums/system/menu-enums'
import { useDict } from '@/hooks'
import { DictTypeEnum } from '@/enums'

const loading = ref(false)
const loadingApps = ref(false)
const tableData = ref<Menu[]>([])
const expandedKeys = ref<number[]>([])
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<Menu>()

const appTabs = ref<MenuAppTab[]>([])
const currentAppKey = ref<string | undefined>(undefined)

const searchForm = reactive({
  menuName: '',
  menuType: undefined as number | undefined,
  status: undefined as number | undefined,
})

const { createOptions } = useDict(DictTypeEnum.SYS_MENU_TYPE_ENUM)

const getMenuTypeOptions = computed(() => createOptions(DictTypeEnum.SYS_MENU_TYPE_ENUM))
// const menuTypeFilterOptions = [
//   { label: '目录', value: 0 },
//   { label: '菜单', value: 1 },
//   { label: '按钮', value: 2 },
// ]

const statusFilterOptions: SelectOption[] = [
  { label: '全部状态', value: undefined },
  { label: '正常', value: 0 },
  { label: '停用', value: 1 },
]

// 过滤后的表格数据 - 过滤掉按钮类型(menuType=2)，并构建树形结构
const filteredTableData = computed(() => {
  const flatData = tableData.value.filter(item => item.menuType !== 2)
  return buildTree(flatData)
})

/**
 * 将扁平数据转换为树形结构
 */
function buildTree(list: Menu[]): Menu[] {
  const map = new Map<number, Menu>()
  const roots: Menu[] = []

  // 先建立 id -> node 映射，拷贝一份避免污染原数据
  list.forEach(item => {
    map.set(item.id, { ...item, children: [] })
  })

  map.forEach(node => {
    if (node.parentId && map.has(node.parentId)) {
      map.get(node.parentId)!.children!.push(node)
    } else {
      roots.push(node)
    }
  })

  // 按 sort 排序
  const sortChildren = (nodes: Menu[]) => {
    nodes.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0))
    nodes.forEach(n => n.children && sortChildren(n.children))
  }
  sortChildren(roots)

  return roots
}

function getMenuTypeText(menuType: number): string {
  const typeMap: Record<number, string> = {
    0: '目录',
    1: '菜单',
    2: '按钮',
  }
  return typeMap[menuType] || '-'
}

function getMenuTypeTagType(menuType: number): 'info' | 'success' | 'warning' {
  const typeMap: Record<number, 'info' | 'success' | 'warning'> = {
    0: 'info',
    1: 'success',
    2: 'warning',
  }
  return typeMap[menuType] || 'info'
}

function getVisibleText(visible: number): string {
  return visible === 0 ? '显示' : '隐藏'
}

function getVisibleTagType(visible: number): 'success' | 'default' {
  return visible === 0 ? 'success' : 'default'
}

const columns = [
  { title: '菜单名称', key: 'menuName', width: 200, fixed: 'left' as const },
  {
    title: '菜单类型',
    key: 'menuType',
    width: 100,
    render: (row: Menu) =>
      h(
        NTag,
        {
          type: getMenuTypeTagType(row.menuType as number),
          size: 'small',
        },
        { default: () => getMenuTypeText(row.menuType as number) }
      ),
  },
  { title: '路由地址', key: 'path', width: 200, ellipsis: { tooltip: true } },
  { title: '组件路径', key: 'component', width: 200, ellipsis: { tooltip: true } },
  { title: '权限标识', key: 'perms', width: 150, ellipsis: { tooltip: true } },
  {
    title: '是否外链',
    key: 'isFrame',
    width: 100,
    render: (row: Menu) => (row.isFrame === 0 ? '是' : '否'),
  },
  {
    title: '是否缓存',
    key: 'isCache',
    width: 100,
    render: (row: Menu) => (row.isCache === 0 ? '缓存' : '不缓存'),
  },
  {
    title: '是否可见',
    key: 'visible',
    width: 100,
    render: (row: Menu) =>
      h(
        NTag,
        {
          type: getVisibleTagType(row.visible as number),
          size: 'small',
        },
        { default: () => getVisibleText(row.visible as number) }
      ),
  },
  { title: '排序', key: 'sort', width: 80 },
  { title: '备注', key: 'remark', width: 200, ellipsis: { tooltip: true } },
  {
    title: '操作',
    key: 'actions',
    width: 280,
    fixed: 'right' as const,
    render: (row: Menu) =>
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
                onClick: () => openAddModal(row.id),
              },
              { default: () => '新增' }
            ),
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
                default: () => '确定删除该菜单吗？',
              }
            ),
          ],
        }
      ),
  },
]

// 加载应用列表
async function loadAppList() {
  loadingApps.value = true
  try {
    const { data } = await getAppList()
    appTabs.value = (data ?? []).map(app => ({
      key: app.appKey,
      label: app.appName || app.appKey,
    }))
  } catch (error) {
    console.error('加载应用列表失败:', error)
    window.$message?.error('加载应用列表失败')
    appTabs.value = []
  } finally {
    // 无论成功或失败，都追加“未分类”Tab 并触发一次数据加载，
    // 保证页面在接口异常时仍可正常展示与交互。
    appTabs.value.push({
      key: undefined,
      label: UNCLASSIFIED_MENU_LABEL,
    })
    if (currentAppKey.value === undefined && appTabs.value.length > 0) {
      currentAppKey.value = appTabs.value[0].key
    }
    loadingApps.value = false
    // 列表渲染就绪后再加载菜单数据，互不阻塞
    loadData()
  }
}

// Tab切换处理
function handleTabChange(appKey: string | number) {
  currentAppKey.value = appKey === '' ? undefined : String(appKey)
  expandedKeys.value = []
  loadData()
}

// 加载菜单数据
async function loadData() {
  loading.value = true
  try {
    const appKey = currentAppKey.value
    const params = {
      menuName: searchForm.menuName || undefined,
      menuType: searchForm.menuType,
      status: searchForm.status,
    }
    const { data } = await getMenusByAppKey(appKey ?? '', params)
    tableData.value = (data as Menu[]) || []
  } catch (error) {
    console.error('加载菜单数据失败:', error)
    window.$message?.error('加载菜单数据失败')
    tableData.value = []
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
  searchForm.menuName = ''
  searchForm.menuType = undefined
  searchForm.status = undefined
  loadData()
}

function handleExpandAll() {
  const allKeys = collectAllIds(filteredTableData.value)
  if (expandedKeys.value.length === 0) {
    expandedKeys.value = allKeys
  } else {
    expandedKeys.value = []
  }
}

/** 递归收集所有节点 ID */
function collectAllIds(nodes: Menu[]): number[] {
  const ids: number[] = []
  for (const node of nodes) {
    if (node.children?.length) {
      ids.push(node.id)
      ids.push(...collectAllIds(node.children))
    }
  }
  return ids
}

function openAddModal(parentId?: number) {
  modalMode.value = 'add'
  modalInitialData.value = parentId ? ({ parentId } as Menu) : undefined
  showModal.value = true
}

function openEditModal(id?: number) {
  if (!id) return
  modalMode.value = 'edit'
  modalInitialData.value = { id } as Menu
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
    const { success } = await updateMenuStatus(id, newStatus)
    if (success) {
      window.$message?.success('状态更新成功')
      loadData()
    }
  } catch (error) {
    console.error('状态更新失败:', error)
    window.$message?.error('状态更新失败')
  }
}

async function handleDelete(id?: number) {
  if (!id) return
  try {
    const hasChildren = tableData.value.some(item => item.parentId === id)
    if (hasChildren) {
      window.$message?.warning('请先删除子菜单')
      return
    }
    const { success, message } = await deleteMenu(id)
    if (success) {
      window.$message?.success('删除成功')
      loadData()
    } else {
      window.$message?.error(message || '删除失败')
    }
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

onMounted(() => {
  loadAppList()
})
</script>

<style scoped>
.menu-list-container {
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
