<template>
  <CommonModal
    :visible="visible"
    title="分配API权限"
    width="800px"
    height="500px"
    :loading="loading"
    @confirm="handleConfirm"
    @cancel="handleCancel"
    @update:visible="handleVisibleUpdate"
  >
    <div class="permission-container">
      <NSpin :show="tableLoading">
        <div class="toolbar">
          <NSpace>
            <NInput
              v-model:value="searchForm.permName"
              placeholder="搜索权限名称..."
              clearable
              style="width: 200px"
              @input="handleSearch"
            />
            <NCheckbox
              :checked="checkAll"
              :indeterminate="indeterminate"
              @update:checked="handleCheckAll"
            >
              全选/取消
            </NCheckbox>
          </NSpace>
        </div>
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: Permission) => row.id ?? 0"
          v-model:checked-row-keys="checkedKeys"
          :bordered="false"
          :max-height="300"
          virtual-scroll
        />
      </NSpin>
    </div>
  </CommonModal>
</template>

<script setup lang="ts">
import { NDataTable, NSpin, NSpace, NInput, NCheckbox, NTag } from 'naive-ui'
import { h } from 'vue'
import { CommonModal } from '@/components/common'
import { getPermissionList } from '@/api/system/permission'
import { getRolePermissions, assignPermissions } from '@/api/system/role'
import type { Permission } from '/#/type/system/permission'
import type { DataTableColumns } from 'naive-ui'
import { debounce } from 'lodash-es'

interface Props {
  visible: boolean
  roleId?: number
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)
const tableLoading = ref(false)
const tableData = ref<Permission[]>([])
const checkedKeys = ref<number[]>([])
const allPermissionIds = ref<number[]>([])

const searchForm = reactive({
  permName: '',
})

const checkAll = computed(() => {
  return allPermissionIds.value.length > 0 && checkedKeys.value.length === allPermissionIds.value.length
})

const indeterminate = computed(() => {
  return checkedKeys.value.length > 0 && checkedKeys.value.length < allPermissionIds.value.length
})

function getStatusTagType(status: number): 'success' | 'error' {
  return status === 0 ? 'success' : 'error'
}

function getStatusText(status: number): string {
  return status === 0 ? '正常' : '停用'
}

const columns: DataTableColumns<Permission> = [
  { type: 'selection' },
  { title: '权限名称', key: 'permName', width: 150 },
  { title: '权限标识', key: 'permissionKey', width: 200 },
  { title: '接口路径', key: 'url', width: 200, ellipsis: { tooltip: true } },
  { title: '请求方法', key: 'method', width: 80 },
  {
    title: '状态',
    key: 'status',
    width: 80,
    render: (row: Permission) =>
      h(
        NTag,
        {
          type: getStatusTagType(row.status as number),
          size: 'small',
        },
        { default: () => getStatusText(row.status as number) }
      ),
  },
]

async function loadData() {
  if (!props.roleId) return

  tableLoading.value = true
  try {
    // 获取权限列表
    const { data: permissions } = await getPermissionList({
      permName: searchForm.permName,
    })
    tableData.value = permissions || []
    allPermissionIds.value = tableData.value.map(p => p.id!).filter(Boolean)

    // 获取角色已分配的权限ID
    const { data: assignedPermissionIds } = await getRolePermissions(props.roleId)
    checkedKeys.value = assignedPermissionIds || []
  } catch (error) {
    console.error('加载权限数据失败:', error)
    window.$message?.error('加载权限数据失败')
  } finally {
    tableLoading.value = false
  }
}

const handleSearch = debounce(() => {
  loadData()
}, 300)

function handleCheckAll(checked: boolean) {
  if (checked) {
    checkedKeys.value = [...allPermissionIds.value]
  } else {
    checkedKeys.value = []
  }
}

async function handleConfirm() {
  if (!props.roleId) return

  loading.value = true
  try {
    await assignPermissions({
      roleId: props.roleId,
      permissionIds: checkedKeys.value,
    })
    window.$message?.success('API权限分配成功')
    emit('update:visible', false)
    emit('submit', true)
  } catch (error) {
    console.error('分配API权限失败:', error)
    window.$message?.error('分配API权限失败')
  } finally {
    loading.value = false
  }
}

function handleCancel() {
  emit('update:visible', false)
}

function handleVisibleUpdate(value: boolean) {
  emit('update:visible', value)
}

watch(
  () => props.visible,
  newVal => {
    if (newVal && props.roleId) {
      loadData()
    }
  }
)
</script>

<style scoped>
.permission-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toolbar {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}
</style>