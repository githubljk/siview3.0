<template>
  <div class="tab-container">
    <!-- 工具栏 -->
    <NSpace align="center" justify="space-between" class="toolbar">
      <NInput
        v-model:value="searchKey"
        placeholder="搜索指令标识/名称..."
        clearable
        style="width: 220px"
      />
      <NButton type="primary" @click="openAddModal">新增指令</NButton>
    </NSpace>

    <!-- 指令表格 -->
    <NSpin :show="loading">
      <NDataTable
        :columns="columns"
        :data="filteredTableData"
        :row-key="(row: DeviceCommandVO) => row.cmdKey"
        :bordered="false"
        :scroll-x="1000"
      />
    </NSpin>

    <!-- 新增/编辑弹窗 -->
    <CommandFormModal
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
import CommandFormModal from './CommandFormModal.vue'
import { getMergedDeviceCommand, deleteDeviceCommand } from '@/api/project-core/device'
import type { DeviceCommandVO } from '/#/type/project'
import type { DataTableColumns } from 'naive-ui'

interface Props {
  deviceId: number
}
const props = defineProps<Props>()

const loading = ref(false)
const tableData = ref<DeviceCommandVO[]>([])
const searchKey = ref('')
const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const modalInitialData = ref<DeviceCommandVO>()

/** 过滤后的数据 */
const filteredTableData = computed(() => {
  if (!searchKey.value) return tableData.value
  const kw = searchKey.value.toLowerCase()
  return tableData.value.filter(
    item => item.cmdKey?.toLowerCase().includes(kw) || item.name?.toLowerCase().includes(kw)
  )
})

/** JSON 对象转短字符串（表格展示用） */
function jsonPreview(val: unknown): string {
  if (val === undefined || val === null) return '-'
  const s = JSON.stringify(val)
  return s || '-'
}

const columns: DataTableColumns<DeviceCommandVO> = [
  { title: '指令标识', key: 'cmdKey', width: 180, fixed: 'left' },
  { title: '显示名称', key: 'name', width: 160 },
  { title: '排序', key: 'sort', width: 70 },
  {
    title: '输入参数',
    key: 'inputParams',
    width: 220,
    ellipsis: { tooltip: true },
    render: row => jsonPreview(row.inputParams),
  },
  {
    title: '输出参数',
    key: 'outputParams',
    width: 220,
    ellipsis: { tooltip: true },
    render: row => jsonPreview(row.outputParams),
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
              { onPositiveClick: () => handleDelete(row.cmdKey) },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该指令吗？',
              }
            ),
          ],
        }
      )
    },
  },
]

/** 加载指令合并视图（设备自有 + 产品继承） */
async function loadData() {
  if (!props.deviceId) return
  loading.value = true
  try {
    const { data } = await getMergedDeviceCommand(props.deviceId)
    tableData.value = data ? Object.values(data) : []
  } catch (error) {
    console.error('加载指令列表失败:', error)
    window.$message?.error('加载指令列表失败')
  } finally {
    loading.value = false
  }
}

function openAddModal() {
  modalMode.value = 'add'
  modalInitialData.value = undefined
  showModal.value = true
}

function openEditModal(row: DeviceCommandVO) {
  modalMode.value = 'edit'
  modalInitialData.value = { ...row }
  showModal.value = true
}

function handleModalSubmit(success: boolean) {
  if (success) loadData()
}

async function handleDelete(cmdKey: string) {
  try {
    await deleteDeviceCommand(props.deviceId, cmdKey)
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
