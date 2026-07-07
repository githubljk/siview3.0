<template>
  <div class="tab-container">
    <!-- 工具栏 -->
    <NSpace align="center" justify="space-between" class="toolbar">
      <NInput
        v-model:value="searchKey"
        placeholder="搜索属性标识/名称..."
        clearable
        style="width: 220px"
      />
      <NButton type="primary" @click="openAddModal">新增属性</NButton>
    </NSpace>

    <!-- 属性表格 -->
    <NSpin :show="loading">
      <NDataTable
        :columns="columns"
        :data="filteredTableData"
        :row-key="(row: ProductAttributeVO) => row.attrKey"
        :bordered="false"
        :scroll-x="900"
      />
    </NSpin>

    <!-- 新增/编辑弹窗 -->
    <AttributeFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :product-id="productId"
      :initial-data="modalInitialData"
      @submit="handleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { NButton, NSpace, NDataTable, NTag, NSpin, NInput, NPopconfirm } from 'naive-ui'
import { h } from 'vue'
import AttributeFormModal from './AttributeFormModal.vue'
import { listProductAttribute, deleteProductAttribute } from '@/api/project-core/product'
import type { ProductAttributeVO } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { DATA_TYPE_LABEL, SOURCE_LABEL, SOURCE_TAG_TYPE, DataTypeEnum } from '@/enums'

interface Props {
  productId: number
}
const props = defineProps<Props>()

const loading = ref(false)
const tableData = ref<ProductAttributeVO[]>([])
const searchKey = ref('')
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProductAttributeVO>()

/** 过滤后的数据 */
const filteredTableData = computed(() => {
  if (!searchKey.value) return tableData.value
  const kw = searchKey.value.toLowerCase()
  return tableData.value.filter(
    item => item.attrKey?.toLowerCase().includes(kw) || item.name?.toLowerCase().includes(kw)
  )
})

const columns: DataTableColumns<ProductAttributeVO> = [
  { title: '属性标识', key: 'attrKey', width: 180, fixed: 'left' },
  { title: '显示名称', key: 'name', width: 160 },
  {
    title: '数据类型',
    key: 'dataType',
    width: 100,
    render: row =>
      h(
        NTag,
        { size: 'small', bordered: false, type: 'info' },
        { default: () => DATA_TYPE_LABEL[row.dataType ?? DataTypeEnum.STRING] ?? '-' }
      ),
  },
  { title: '单位', key: 'unit', width: 80, render: row => row.unit || '-' },
  {
    title: '来源',
    key: 'source',
    width: 100,
    render: row => {
      const v = row.source
      if (v === undefined || v === null) return '-'
      return h(
        NTag,
        { size: 'small', bordered: false, type: SOURCE_TAG_TYPE[v] ?? 'default' },
        { default: () => SOURCE_LABEL[v] ?? '-' }
      )
    },
  },
  { title: '排序', key: 'sort', width: 70 },
  {
    title: '操作',
    key: 'actions',
    width: 140,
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
  if (!props.productId) return
  loading.value = true
  try {
    const { data } = await listProductAttribute(props.productId)
    tableData.value = data || []
  } catch (error) {
    console.error('加载属性列表失败:', error)
    window.$message?.error('加载属性列表失败')
  } finally {
    loading.value = false
  }
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: ProductAttributeVO) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(attrKey: string) {
  try {
    await deleteProductAttribute(props.productId, attrKey)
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
.tab-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toolbar {
  padding: 4px 0;
}
</style>
