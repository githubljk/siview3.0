<template>
  <CommonModal
    :visible="visible"
    title="分配用户角色"
    width="600px"
    height="500px"
    :loading="loading"
    @confirm="handleConfirm"
    @cancel="handleCancel"
    @update:visible="handleVisibleUpdate"
  >
    <div class="role-assign-content">
      <div class="user-info">
        <NText strong>用户名：</NText>
        <NText>{{ userName }}</NText>
      </div>

      <NTransfer
        v-model:value="selectedRoleIds"
        :options="roleOptions"
        :render-label="renderRoleLabel"
        source-title="可选角色"
        target-title="已选角色"
        source-filter-placeholder="搜索角色"
        target-filter-placeholder="搜索已选角色"
        filterable
        :loading="roleLoading"
      />
    </div>
  </CommonModal>
</template>

<script setup lang="ts">
/**
 * 用户角色分配弹窗组件
 *
 * 功能说明：
 * 1. 使用穿梭框展示可选角色和已选角色
 * 2. 支持搜索过滤角色
 * 3. 编辑模式下自动加载用户已绑定的角色
 * 4. 提交时调用 assignUserRoles API 分配角色
 *
 * @component UserRoleAssignModal
 */

import { NTransfer, NText, type TransferOption } from 'naive-ui'
import { h } from 'vue'
import { CommonModal } from '@/components/common'
import { assignUserRoles } from '@/api/system/user'
import { getAllRoles, getRolesByUserName } from '@/api/system/role'
import type { Role } from '/#/type/system/role'

interface Props {
  visible: boolean
  userName: string
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)
const roleLoading = ref(false)

/** 角色列表 */
const roleList = ref<Role[]>([])

/** 已选角色ID列表 */
const selectedRoleIds = ref<number[]>([])

/** 角色选项（用于穿梭框） */
const roleOptions = computed(() => {
  return roleList.value.map(role => ({
    label: role.roleName,
    value: role.id!,
    disabled: role.status === 1 // 禁用状态的角色不可选
  }))
})

/**
 * 渲染角色选项标签
 * 显示角色名称和角色标识
 */
function renderRoleLabel(option: TransferOption) {
  const role = roleList.value.find(r => r.id === option.value)
  return h('div', { style: { display: 'flex', flexDirection: 'column' } }, [
    h('span', { style: { fontWeight: '500' } }, option.label as string),
    role?.roleKey ? h('span', { style: { fontSize: '12px', color: '#999' } }, role.roleKey) : null
  ])
}

/**
 * 加载全部角色列表
 */
async function loadAllRoles() {
  roleLoading.value = true
  try {
    const { data } = await getAllRoles()
    roleList.value = data || []
  } catch (error) {
    console.error('加载角色列表失败:', error)
    window.$message?.error('加载角色列表失败')
  } finally {
    roleLoading.value = false
  }
}

/**
 * 加载用户已绑定的角色
 */
async function loadUserRoles() {
  if (!props.userName) return

  try {
    const { data } = await getRolesByUserName(props.userName)
    if (data && data.length > 0) {
      selectedRoleIds.value = data.map(role => role.id!)
    } else {
      selectedRoleIds.value = []
    }
  } catch (error) {
    console.error('加载用户角色失败:', error)
    selectedRoleIds.value = []
  }
}

/**
 * 处理确认提交
 */
async function handleConfirm() {
  if (!props.userName) {
    window.$message?.warning('用户名不能为空')
    return
  }

  loading.value = true
  try {
    await assignUserRoles(props.userName, selectedRoleIds.value)
    window.$message?.success('角色分配成功')
    emit('update:visible', false)
    emit('submit', true)
  } catch (error) {
    console.error('角色分配失败:', error)
    window.$message?.error('角色分配失败')
  } finally {
    loading.value = false
  }
}

/**
 * 处理取消
 */
function handleCancel() {
  emit('update:visible', false)
}

/**
 * 处理弹窗显示状态更新
 */
function handleVisibleUpdate(value: boolean) {
  emit('update:visible', value)
}

/**
 * 监听弹窗显示状态
 * 显示时加载角色数据
 */
watch(
  () => props.visible,
  newVal => {
    if (newVal && props.userName) {
      // 加载角色列表
      loadAllRoles()
      // 加载用户已绑定的角色
      loadUserRoles()
    }
  }
)
</script>

<style scoped>
.role-assign-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
}

.user-info {
  padding: 8px 0;
}

.user-info :deep(.n-text) {
  margin-right: 8px;
}
</style>