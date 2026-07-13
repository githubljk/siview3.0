<template>
  <div class="product-type-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchName"
          placeholder="搜索类型名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal()">新增类型</NButton>
        <NButton @click="handleExpandAll">展开/折叠</NButton>
      </NSpace>
    </NCard>

    <!-- 树形表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="filteredTableData"
          :row-key="(row: ProductTypeVO) => row.id!"
          :expanded-keys="expandedKeys"
          :bordered="false"
          :scroll-x="1100"
          @update:expanded-keys="(keys: number[]) => (expandedKeys = keys)"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑弹窗 -->
    <ProductTypeFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :initial-data="modalInitialData"
      :type-tree="tableData"
      @submit="handleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { NCard, NButton, NSpace, NDataTable, NTag, NSpin, NInput, NPopconfirm } from 'naive-ui'
import { h } from 'vue'
import { useRouter } from 'vue-router'
import { debounce } from 'lodash-es'
import ProductTypeFormModal from './ProductTypeFormModal.vue'
import { listProductType, deleteProductType } from '@/api/project-core/product-type'
import type { ProductTypeVO } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { STATUS_LABEL, STATUS_TAG_TYPE, StatusEnum } from '@/enums'
import { ProductTypeAttributeRoutePath, DeviceDetailRoutePath } from '@/router/constant'

const router = useRouter()

const loading = ref(false)
const tableData = ref<ProductTypeVO[]>([])
const searchName = ref('')
const expandedKeys = ref<number[]>([])
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProductTypeVO>()

/** 递归过滤树形数据 */
function filterTree(nodes: ProductTypeVO[], keyword: string): ProductTypeVO[] {
  const result: ProductTypeVO[] = []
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

const columns: DataTableColumns<ProductTypeVO> = [
  { title: '类型名称', key: 'name', width: 200, fixed: 'left' },
  { title: '类型标识', key: 'sign', width: 180, ellipsis: { tooltip: true } },
  {
    title: '状态',
    key: 'status',
    width: 90,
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
  { title: '描述', key: 'description', width: 220, ellipsis: { tooltip: true } },
  { title: '备注', key: 'remark', width: 180, ellipsis: { tooltip: true } },
  {
    title: '操作',
    key: 'actions',
    width: 320,
    fixed: 'right',
    render: row =>
      h(
        NSpace,
        { size: 'small' },
        {
          default: () => [
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => goAttribute(row) },
              { default: () => '属性管理' }
            ),
            h(
              NButton,
              { size: 'small', quaternary: true, onClick: () => openAddModal(row.id) },
              { default: () => '新增子类型' }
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
                default: () => '确定删除该产品类型吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 递归收集所有节点 ID */
function collectAllIds(nodes: ProductTypeVO[]): number[] {
  const ids: number[] = []
  for (const node of nodes) {
    if (node.id) ids.push(node.id)
    if (node.children?.length) {
      ids.push(...collectAllIds(node.children))
    }
  }
  return ids
}

/** 加载产品类型树 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await listProductType()

    tableData.value = data || []
    expandedKeys.value = collectAllIds(tableData.value)
  } catch (error) {
    console.error('加载产品类型列表失败:', error)
    window.$message?.error('加载产品类型列表失败')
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
  modalInitialData.value = parentId ? ({ parentId } as ProductTypeVO) : undefined
  showModal.value = true
}

function openEditModal(row: ProductTypeVO) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

/** 进入属性管理页面 */
function goAttribute(row: ProductTypeVO) {
  if (!row.id) return
  router.push({
    path: ProductTypeAttributeRoutePath,
    query: { productTypeId: row.id.toString() },
  })
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(id: number) {
  try {
    await deleteProductType(id)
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
.product-type-container {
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
