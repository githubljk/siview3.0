<template>
  <div class="node-list-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchName"
          placeholder="搜索节点名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal()">新增节点</NButton>
        <NButton @click="handleExpandAll">展开/折叠</NButton>
      </NSpace>
    </NCard>

    <!-- 树形表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="filteredTableData"
          :row-key="(row: ProjectNode) => row.id!"
          :expanded-keys="expandedKeys"
          :bordered="false"
          :scroll-x="1000"
          @update:expanded-keys="(keys: number[]) => (expandedKeys = keys)"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑弹窗 -->
    <NodeFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :initial-data="modalInitialData"
      :node-tree="tableData"
      @submit="handleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { NCard, NButton, NSpace, NDataTable, NTag, NSpin, NInput, NPopconfirm } from 'naive-ui'
import { h } from 'vue'
import { debounce } from 'lodash-es'
import NodeFormModal from './NodeFormModal.vue'
import { listProjectNode, deleteProjectNode } from '@/api/project-core/project-node'
import type { ProjectNode } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { NODE_TYPE_LABEL, NODE_TYPE_TAG_TYPE, StatusEnum } from '@/enums'

const loading = ref(false)
const tableData = ref<ProjectNode[]>([])
const searchName = ref('')
const expandedKeys = ref<number[]>([])
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProjectNode>()

/** 递归过滤树形数据 */
function filterTree(nodes: ProjectNode[], keyword: string): ProjectNode[] {
  const result: ProjectNode[] = []
  for (const node of nodes) {
    const children = node.children ? filterTree(node.children, keyword) : []
    if (node.name.includes(keyword) || children.length > 0) {
      result.push({ ...node, children: children.length > 0 ? children : node.children })
    }
  }
  return result
}

/** 过滤后的树形数据 */
const filteredTableData = computed(() => {
  if (!searchName.value) return tableData.value
  return filterTree(tableData.value, searchName.value)
})

const columns: DataTableColumns<ProjectNode> = [
  { title: '节点名称', key: 'name', width: 200, fixed: 'left' },
  { title: '节点标识', key: 'sign', width: 200, ellipsis: { tooltip: true } },
  {
    title: '类型',
    key: 'type',
    width: 100,
    render: row => {
      const nodeType = row.type
      if (nodeType === undefined || nodeType === null) return h('span', {}, { default: () => '-' })
      return h(
        NTag,
        { type: NODE_TYPE_TAG_TYPE[nodeType] || 'default', size: 'small' },
        { default: () => NODE_TYPE_LABEL[nodeType] || nodeType }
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
        { type: row.status === StatusEnum.FORBIDDEN ? 'error' : 'success', size: 'small' },
        { default: () => (row.status === StatusEnum.FORBIDDEN ? '停用' : '正常') }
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
              { size: 'small', quaternary: true, onClick: () => openAddModal(row.id) },
              { default: () => '新增子节点' }
            ),
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => openEditModal(row) },
              { default: () => '编辑' }
            ),
            h(
              NPopconfirm,
              { onPositiveClick: () => handleDelete(row.id!) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该节点吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 递归收集所有节点 ID */
function collectAllIds(nodes: ProjectNode[]): number[] {
  const ids: number[] = []
  for (const node of nodes) {
    if (node.id) ids.push(node.id)
    if (node.children?.length) {
      ids.push(...collectAllIds(node.children))
    }
  }
  return ids
}

/** 加载节点树 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await listProjectNode()
    tableData.value = data || []
    expandedKeys.value = collectAllIds(tableData.value)
  } catch (error) {
    console.error('加载节点列表失败:', error)
    window.$message?.error('加载节点列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearchInput = debounce(() => {
  // 搜索时展开所有节点
  expandedKeys.value = collectAllIds(tableData.value)
}, 500)

function handleSearch() {
  expandedKeys.value = collectAllIds(tableData.value)
}

function handleReset() {
  searchName.value = ''
  loadData()
}

function handleExpandAll() {
  if (expandedKeys.value.length > 0) {
    expandedKeys.value = []
  } else {
    expandedKeys.value = collectAllIds(tableData.value)
  }
}

function openAddModal(parentId?: number) {
  modalMode.value = 'add'
  modalInitialData.value = parentId ? ({ parentId } as ProjectNode) : undefined
  showModal.value = true
}

function openEditModal(row: ProjectNode) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(id: number) {
  try {
    await deleteProjectNode(id)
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
.node-list-container {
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
