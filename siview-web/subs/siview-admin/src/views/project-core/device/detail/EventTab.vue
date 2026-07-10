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
        :row-key="(row: DeviceEventVO) => row.eventKey"
        :bordered="false"
        :scroll-x="1000"
      />
    </NSpin>

    <!-- 新增/编辑弹窗 -->
    <EventFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :device-id="deviceId"
      :initial-data="modalInitialData"
      @submit="handleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { NButton, NSpace, NDataTable, NTag, NSpin, NInput, NPopconfirm } from 'naive-ui'
import { h } from 'vue'
import EventFormModal from './EventFormModal.vue'
import { getMergedDeviceEvent, deleteDeviceEvent } from '@/api/project-core/device'
import type { DeviceEventVO } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'
import { EVENT_TYPE_LABEL, EVENT_TYPE_TAG_TYPE, EventTypeEnum } from '@/enums'

interface Props {
  deviceId: number
}
const props = defineProps<Props>()

const loading = ref(false)
const tableData = ref<DeviceEventVO[]>([])
const searchKey = ref('')
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<DeviceEventVO>()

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

const columns: DataTableColumns<DeviceEventVO> = [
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
    title: '来源类型',
    key: 'inherit',
    width: 100,
    render: row =>
      h(
        NTag,
        {
          size: 'small',
          bordered: false,
          type: row.inherit ? 'default' : 'success',
        },
        { default: () => (row.inherit ? '继承' : '自定义') }
      ),
  },
  {
    title: '操作',
    key: 'actions',
    width: 160,
    fixed: 'right',
    render: row => {
      if (row.inherit) {
        return h(NTag, { size: 'small', bordered: false }, { default: () => '只读' })
      }
      return h(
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
      )
    },
  },
]

/** 加载事件合并视图（设备自有 + 产品继承） */
async function loadData() {
  if (!props.deviceId) return
  loading.value = true
  try {
    const { data } = await getMergedDeviceEvent(props.deviceId)
    tableData.value = data ? Object.values(data) : []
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

function openEditModal(row: DeviceEventVO) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(eventKey: string) {
  try {
    await deleteDeviceEvent(props.deviceId, eventKey)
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

.inherit-tip {
  font-size: 12px;
  color: var(--text-tertiary);
}
</style>
