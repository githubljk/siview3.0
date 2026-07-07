<template>
  <div class="tab-container">
    <!-- 工具栏 -->
    <NSpace align="center" justify="space-between" class="toolbar">
      <NInput
        v-model:value="searchKey"
        placeholder="搜索事件标识/名称..."
        clearable
        style="width: 220px"
      />
      <NButton type="primary" @click="openAddModal">新增事件</NButton>
    </NSpace>

    <!-- 事件表格 -->
    <NSpin :show="loading">
      <NDataTable
        :columns="columns"
        :data="filteredTableData"
        :row-key="(row: ProductEventVO) => row.eventKey"
        :bordered="false"
        :scroll-x="900"
      />
    </NSpin>

    <!-- 新增/编辑弹窗 -->
    <EventFormModal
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
import EventFormModal from './EventFormModal.vue'
import { listProductEvent, deleteProductEvent } from '@/api/project-core/product'
import type { ProductEventVO } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { EVENT_TYPE_LABEL, EVENT_TYPE_TAG_TYPE, EventTypeEnum } from '@/enums'

interface Props {
  productId: number
}
const props = defineProps<Props>()

const loading = ref(false)
const tableData = ref<ProductEventVO[]>([])
const searchKey = ref('')
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<ProductEventVO>()

/** 过滤后的数据 */
const filteredTableData = computed(() => {
  if (!searchKey.value) return tableData.value
  const kw = searchKey.value.toLowerCase()
  return tableData.value.filter(
    item => item.eventKey?.toLowerCase().includes(kw) || item.name?.toLowerCase().includes(kw)
  )
})

/** JSON 对象转短字符串（表格展示用） */
function jsonPreview(val: unknown): string {
  if (val === undefined || val === null) return '-'
  const s = JSON.stringify(val)
  return s || '-'
}

const columns: DataTableColumns<ProductEventVO> = [
  { title: '事件标识', key: 'eventKey', width: 180, fixed: 'left' },
  { title: '显示名称', key: 'name', width: 160 },
  {
    title: '事件类型',
    key: 'eventType',
    width: 100,
    render: row =>
      h(
        NTag,
        {
          size: 'small',
          bordered: false,
          type: EVENT_TYPE_TAG_TYPE[row.eventType ?? EventTypeEnum.INFO] ?? 'default',
        },
        { default: () => EVENT_TYPE_LABEL[row.eventType ?? EventTypeEnum.INFO] ?? '-' }
      ),
  },
  { title: '排序', key: 'sort', width: 70 },
  {
    title: '事件参数',
    key: 'params',
    width: 240,
    ellipsis: { tooltip: true },
    render: row => jsonPreview(row.params),
  },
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
              { onPositiveClick: () => handleDelete(row.eventKey) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该事件吗？',
              }
            ),
          ],
        }
      ),
  },
]

/** 加载事件列表 */
async function loadData() {
  if (!props.productId) return
  loading.value = true
  try {
    const { data } = await listProductEvent(props.productId)
    tableData.value = data || []
  } catch (error) {
    console.error('加载事件列表失败:', error)
    window.$message?.error('加载事件列表失败')
  } finally {
    loading.value = false
  }
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: ProductEventVO) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(eventKey: string) {
  try {
    await deleteProductEvent(props.productId, eventKey)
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
