<template>
  <div class="attribute-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" justify="space-between">
        <NSpace align="center" :size="16">
          <NButton quaternary @click="goBack">
            <template #icon>
              <svg
                class="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </template>
            返回
          </NButton>
          <NDivider vertical />
          <span class="type-title">{{ typeName ? `产品类型 [${typeName}]` : '产品类型属性' }}</span>
        </NSpace>
        <NSpace align="center" :size="16">
          <NInput
            v-model:value="searchKey"
            placeholder="搜索属性标识/名称..."
            clearable
            style="width: 220px"
          />
          <NButton type="primary" @click="openAddModal">新增属性</NButton>
        </NSpace>
      </NSpace>
    </NCard>

    <!-- 属性表格 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="filteredTableData"
          :row-key="(row: ProductTypeAttributeVO) => row.attrKey"
          :bordered="false"
          :scroll-x="800"
        />
      </NSpin>
    </NCard>

    <!-- 新增/编辑弹窗 -->
    <AttributeFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :type-id="typeId"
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
  NPopconfirm,
  NDivider,
} from 'naive-ui'
import { h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AttributeFormModal from './AttributeFormModal.vue'
import {
  listProductTypeAttribute,
  deleteProductTypeAttribute,
  getProductTypeDetail,
} from '@/api/project-core/product-type'
import type { ProductTypeAttributeVO } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { DATA_TYPE_LABEL, DataTypeEnum } from '@/enums'

const router = useRouter()
const route = useRoute()

/** 路由 query 参数：产品类型 ID */
const typeId = Number(route.query.productTypeId)
const typeName = ref('')

const loading = ref(false)
const tableData = ref<ProductTypeAttributeVO[]>([])
const searchKey = ref('')
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProductTypeAttributeVO>()

/** 过滤后的数据 */
const filteredTableData = computed(() => {
  if (!searchKey.value) return tableData.value
  const kw = searchKey.value.toLowerCase()
  return tableData.value.filter(
    item => item.attrKey?.toLowerCase().includes(kw) || item.name?.toLowerCase().includes(kw)
  )
})

const columns: DataTableColumns<ProductTypeAttributeVO> = [
  { title: '属性标识', key: 'attrKey', width: 180, fixed: 'left' },
  { title: '显示名称', key: 'name', width: 180 },
  {
    title: '数据类型',
    key: 'dataType',
    width: 120,
    render: row =>
      h(
        NTag,
        { size: 'small', bordered: false, type: 'info' },
        { default: () => DATA_TYPE_LABEL[row.dataType ?? DataTypeEnum.STRING] ?? '-' }
      ),
  },
  { title: '单位', key: 'unit', width: 100, render: row => row.unit || '-' },
  { title: '排序', key: 'sort', width: 80 },
  {
    title: '操作',
    key: 'actions',
    width: 160,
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
              NPopconfirm,
              { onPositiveClick: () => handleDelete(row.attrKey) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该属性吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 加载属性列表 */
async function loadData() {
  if (!typeId) return
  loading.value = true
  try {
    const { data } = await listProductTypeAttribute(typeId)
    tableData.value = data || []
  } catch (error) {
    console.error('加载属性列表失败:', error)
    window.$message?.error('加载属性列表失败')
  } finally {
    loading.value = false
  }
}

/** 加载产品类型详情（用于标题展示） */
async function loadTypeName() {
  if (!typeId) return
  try {
    const { data } = await getProductTypeDetail(typeId)
    typeName.value = data?.name || ''
  } catch (error) {
    console.error('加载产品类型详情失败:', error)
  }
}

function goBack() {
  router.back()
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: ProductTypeAttributeVO) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(attrKey: string) {
  try {
    await deleteProductTypeAttribute(typeId, attrKey)
    window.$message?.success('删除成功')
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
    window.$message?.error('删除失败')
  }
}

onMounted(() => {
  loadTypeName()
  loadData()
})
</script>

<style scoped>
.attribute-container {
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

.type-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}
</style>
