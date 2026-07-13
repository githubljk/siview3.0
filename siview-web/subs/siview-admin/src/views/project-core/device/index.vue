<template>
  <div class="device-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchName"
          placeholder="搜索设备名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NSelect
          v-model:value="searchDeviceType"
          :options="DEVICE_TYPE_OPTIONS"
          placeholder="设备类型"
          style="width: 150px"
          clearable
          @update:value="handleSearch"
        />
        <NSelect
          v-model:value="searchProductId"
          :options="productOptions"
          placeholder="来源产品"
          style="width: 180px"
          clearable
          filterable
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增设备</NButton>
        <NButton @click="handleExpandAll">展开/折叠</NButton>
      </NSpace>
    </NCard>

    <!-- 树形表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="filteredTableData"
          :row-key="(row: DeviceVO) => row.id!"
          :expanded-keys="expandedKeys"
          :bordered="false"
          :scroll-x="1400"
          @update:expanded-keys="(keys: number[]) => (expandedKeys = keys)"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑弹窗 -->
    <DeviceFormModal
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
  NPopconfirm,
} from 'naive-ui'
import { h } from 'vue'
import { useRouter } from 'vue-router'
import { debounce } from 'lodash-es'
import DeviceFormModal from './DeviceFormModal.vue'
import { listDeviceTree, deleteDevice } from '@/api/project-core/device'
import { listProduct } from '@/api/project-core/product'
import type { DeviceVO, ProductVO } from '/#/type/project'
import type { DataTableColumns, SelectOption } from 'naive-ui'
import {
  STATUS_LABEL,
  STATUS_TAG_TYPE,
  StatusEnum,
  DEVICE_TYPE_OPTIONS,
  DEVICE_TYPE_LABEL,
  DEVICE_TYPE_TAG_TYPE,
} from '@/enums'
import { DeviceDetailRoutePath } from '@/router/constant'

const router = useRouter()

const loading = ref(false)
const tableData = ref<DeviceVO[]>([])
const searchName = ref('')
const searchDeviceType = ref<number | undefined>(undefined)
const searchProductId = ref<number | undefined>(undefined)
const productOptions = ref<SelectOption[]>([])
const expandedKeys = ref<number[]>([])
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<DeviceVO>()

/** 产品 ID → 名称 映射 */
const productNameMap = computed(() => {
  const map = new Map<number, string>()
  for (const item of productOptions.value) {
    map.set(item.value as number, item.label as string)
  }
  return map
})

/** 加载产品选项 */
async function loadProductOptions() {
  try {
    const { data } = await listProduct()
    productOptions.value = (data || []).map((p: ProductVO) => ({
      label: p.name,
      value: p.id!,
    }))
  } catch (error) {
    console.error('加载产品选项失败:', error)
  }
}

/** 递归过滤树形数据 */
function filterTree(nodes: DeviceVO[]): DeviceVO[] {
  const result: DeviceVO[] = []
  for (const node of nodes) {
    const children = node.children ? filterTree(node.children) : []
    const matchName = !searchName.value || node.name.includes(searchName.value)
    const matchType =
      searchDeviceType.value === undefined || node.deviceType === searchDeviceType.value
    const matchProduct =
      searchProductId.value === undefined || node.productId === searchProductId.value
    if ((matchName && matchType && matchProduct) || children.length > 0) {
      result.push({ ...node, children: children.length > 0 ? children : node.children })
    }
  }
  return result
}

/** 过滤后的树形数据 */
const filteredTableData = computed(() => {
  if (
    !searchName.value &&
    searchDeviceType.value === undefined &&
    searchProductId.value === undefined
  ) {
    return tableData.value
  }
  return filterTree(tableData.value)
})

const columns: DataTableColumns<DeviceVO> = [
  { title: '设备名称', key: 'name', width: 180, fixed: 'left' },
  { title: '设备标识', key: 'sign', width: 150, ellipsis: { tooltip: true } },
  {
    title: '设备类型',
    key: 'deviceType',
    width: 100,
    render: row => {
      const t = row.deviceType
      if (t === undefined || t === null) return h('span', {}, { default: () => '-' })
      return h(
        NTag,
        { type: DEVICE_TYPE_TAG_TYPE[t] ?? 'default', size: 'small', bordered: false },
        { default: () => DEVICE_TYPE_LABEL[t] || t }
      )
    },
  },
  {
    title: '来源产品',
    key: 'productId',
    width: 150,
    render: row => productNameMap.value.get(row.productId) || '-',
  },
  {
    title: '状态',
    key: 'status',
    width: 80,
    render: row =>
      h(
        NTag,
        {
          type: STATUS_TAG_TYPE[row.status ?? StatusEnum.NORMAL] ?? 'default',
          size: 'small',
          bordered: false,
        },
        { default: () => STATUS_LABEL[row.status ?? StatusEnum.NORMAL] ?? '未知' }
      ),
  },
  { title: '排序', key: 'sort', width: 70 },
  { title: '描述', key: 'description', width: 200, ellipsis: { tooltip: true } },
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
              { size: 'small', quaternary: true, onClick: () => openDetail(row) },
              { default: () => '详情' }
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
                default: () => '确定删除该设备吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 递归收集所有节点 ID */
function collectAllIds(nodes: DeviceVO[]): number[] {
  const ids: number[] = []
  for (const node of nodes) {
    if (node.id) ids.push(node.id)
    if (node.children?.length) {
      ids.push(...collectAllIds(node.children))
    }
  }
  return ids
}

/** 加载设备树 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await listDeviceTree()
    tableData.value = data || []
    expandedKeys.value = collectAllIds(tableData.value)
  } catch (error) {
    console.error('加载设备列表失败:', error)
    window.$message?.error('加载设备列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearchInput = debounce(() => {
  expandedKeys.value = collectAllIds(tableData.value)
}, 500)

function handleSearch() {
  expandedKeys.value = collectAllIds(tableData.value)
}

function handleReset() {
  searchName.value = ''
  searchDeviceType.value = undefined
  searchProductId.value = undefined
  loadData()
}

function handleExpandAll() {
  if (expandedKeys.value.length > 0) {
    expandedKeys.value = []
  } else {
    expandedKeys.value = collectAllIds(tableData.value)
  }
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: DeviceVO) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

/** 跳转到设备详情页 */
function openDetail(row: DeviceVO) {
  router.push({ path: DeviceDetailRoutePath, query: { deviceId: row.id } })
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(id: number) {
  try {
    await deleteDevice(id)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

onMounted(() => {
  loadProductOptions()
  loadData()
})
</script>

<style scoped>
.device-container {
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
