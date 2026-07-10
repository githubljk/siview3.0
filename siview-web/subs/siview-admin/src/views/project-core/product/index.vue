<template>
  <div class="product-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchName"
          placeholder="搜索产品名称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NSelect
          v-model:value="searchProductTypeId"
          :options="productTypeOptions"
          placeholder="产品类型"
          style="width: 180px"
          clearable
          filterable
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增产品</NButton>
      </NSpace>
    </NCard>

    <!-- 数据表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="filteredTableData"
          :row-key="(row: ProductVO) => row.id!"
          :bordered="false"
          :scroll-x="1300"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑弹窗 -->
    <ProductFormModal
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
import ProductFormModal from './ProductFormModal.vue'
import { listProduct, deleteProduct } from '@/api/project-core/product'
import { listProductType } from '@/api/project-core/product-type'
import type { ProductVO, ProductTypeVO } from '/#/type/project'
import type { DataTableColumns, SelectOption } from 'naive-ui'
import { STATUS_LABEL, STATUS_TAG_TYPE, StatusEnum, dynamicRouteEnum } from '@/enums'

const router = useRouter()

const loading = ref(false)
const tableData = ref<ProductVO[]>([])
const searchName = ref('')
const searchProductTypeId = ref<number | undefined>(undefined)
const productTypeOptions = ref<SelectOption[]>([])
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProductVO>()

/** 产品类型 ID → 名称 映射 */
const productTypeNameMap = computed(() => {
  const map = new Map<number, string>()
  const walk = (list: SelectOption[]) => {
    for (const item of list) {
      map.set(item.value as number, item.label as string)
    }
  }
  walk(productTypeOptions.value)
  return map
})

/** 将产品类型树展平为 Select 选项 */
function flattenTypeTree(nodes: ProductTypeVO[]): SelectOption[] {
  const result: SelectOption[] = []
  const walk = (list: ProductTypeVO[]) => {
    for (const node of list) {
      result.push({ label: node.name, value: node.id! })
      if (node.children?.length) walk(node.children)
    }
  }
  walk(nodes)
  return result
}

/** 加载产品类型选项 */
async function loadProductTypeOptions() {
  try {
    const { data } = await listProductType()
    productTypeOptions.value = flattenTypeTree(data || [])
  } catch (error) {
    console.error('加载产品类型选项失败:', error)
  }
}

/** 过滤后的数据 */
const filteredTableData = computed(() => {
  let result = tableData.value
  if (searchName.value) {
    result = result.filter(item => item.name.includes(searchName.value))
  }
  if (searchProductTypeId.value !== undefined) {
    result = result.filter(item => item.productTypeId === searchProductTypeId.value)
  }
  return result
})

const columns: DataTableColumns<ProductVO> = [
  { title: '产品名称', key: 'name', width: 180, fixed: 'left' },
  { title: '产品标识', key: 'sign', width: 150, ellipsis: { tooltip: true } },
  {
    title: '产品类型',
    key: 'productTypeId',
    width: 150,
    render: row => productTypeNameMap.value.get(row.productTypeId) || '-',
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
  { title: '描述', key: 'description', width: 220, ellipsis: { tooltip: true } },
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
                default: () => '确定删除该产品吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 加载产品列表 */
async function loadData() {
  loading.value = true
  try {
    const { data } = await listProduct()
    tableData.value = data || []
  } catch (error) {
    console.error('加载产品列表失败:', error)
    window.$message?.error('加载产品列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearchInput = debounce(() => {
  // 仅前端过滤，无需重新请求
}, 500)

function handleSearch() {
  // 前端过滤，computed 自动响应
}

function handleReset() {
  searchName.value = ''
  searchProductTypeId.value = undefined
  loadData()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openDetail(row: ProductVO) {
  router.push({
    path: dynamicRouteEnum.PRODUCT_DETAIL_PATH,
    query: { productId: row.id?.toString() },
  })
}

function openEditModal(row: ProductVO) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(id: number) {
  try {
    await deleteProduct(id)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

onMounted(() => {
  loadProductTypeOptions()
  loadData()
})
</script>

<style scoped>
.product-container {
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
