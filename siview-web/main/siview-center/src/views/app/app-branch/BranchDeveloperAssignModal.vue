<template>
  <CommonModal
    :visible="visible"
    :title="`分配开发人员 - ${branchName || branchKey}`"
    width="700px"
    height="500px"
    :loading="loading"
    @confirm="handleConfirm"
    @cancel="handleCancel"
    @update:visible="handleVisibleUpdate"
  >
    <div class="developer-assign-content">
      <NTransfer
        v-model:value="selectedUserNames"
        :options="userOptions"
        :render-label="renderUserLabel"
        source-title="可选用户"
        target-title="已选开发人员"
        source-filter-placeholder="搜索用户"
        target-filter-placeholder="搜索已选用户"
        filterable
        :loading="userLoading"
      />
    </div>
  </CommonModal>
</template>

<script setup lang="ts">
/**
 * 分支开发人员分配弹窗
 *
 * 功能：
 * 1. 使用穿梭框展示可选用户和已选开发人员
 * 2. 支持搜索过滤用户
 * 3. 打开时自动加载全部用户列表和当前分支已绑定的开发人员
 * 4. 提交时调用 setBranchDevelopers API 保存
 */
import { NTransfer, type TransferOption } from 'naive-ui'
import { h } from 'vue'
import { CommonModal } from '@/components/common'
import { setBranchDevelopers } from '@/api/system/app-branch'
import { listAllUser } from '@/api/system/user'
import type { User } from '/#/type/system/user'

interface Props {
  visible: boolean
  /** 应用标识 */
  appKey: string
  /** 分支标识 */
  branchKey: string
  /** 分支名称（用于标题显示） */
  branchName?: string
  /** 当前已绑定的开发人员用户名列表 */
  developers?: string[]
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

const props = withDefaults(defineProps<Props>(), {
  branchName: '',
  developers: () => [],
})

const emit = defineEmits<Emits>()

const loading = ref(false)
const userLoading = ref(false)

/** 全部用户列表 */
const userList = ref<User[]>([])

/** 已选中的用户名列表 */
const selectedUserNames = ref<string[]>([])

/** 用户选项（用于穿梭框） */
const userOptions = computed(() => {
  return userList.value.map(user => ({
    label: user.nickName || user.userName || '',
    value: user.userName || '',
    disabled: user.status === 1,
  }))
})

/**
 * 渲染用户选项标签
 * 显示昵称和用户名
 */
function renderUserLabel(option: TransferOption) {
  const user = userList.value.find(u => u.userName === option.value)
  return h('div', { style: { display: 'flex', flexDirection: 'column' } }, [
    h('span', { style: { fontWeight: '500' } }, option.label as string),
    user?.userName && user.nickName !== user.userName
      ? h('span', { style: { fontSize: '12px', color: '#999' } }, user.userName)
      : null,
  ])
}

/** 加载全部用户列表 */
async function loadUserList() {
  userLoading.value = true
  try {
    const { data } = await listAllUser()
    userList.value = data || []
  } catch (error) {
    console.error('加载用户列表失败:', error)
    window.$message?.error('加载用户列表失败')
  } finally {
    userLoading.value = false
  }
}

/** 初始化已选开发人员 */
function initSelectedDevelopers() {
  selectedUserNames.value = [...(props.developers || [])]
}

/** 处理确认提交 */
async function handleConfirm() {
  if (!props.appKey || !props.branchKey) {
    window.$message?.warning('缺少分支信息')
    return
  }

  loading.value = true
  try {
    const response = await setBranchDevelopers(props.appKey, props.branchKey, selectedUserNames.value)
    if(response.success){
    window.$message?.success('开发人员分配成功')
    emit('update:visible', false)
    emit('submit', true)
    }else{
       window.$message?.error('开发人员分配失败')
    }

  } catch (error) {
    console.error('开发人员分配失败:', error)
    window.$message?.error('开发人员分配失败')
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
    if (newVal && props.appKey && props.branchKey) {
      loadUserList()
      initSelectedDevelopers()
    }
  }
)
</script>

<style scoped>
.developer-assign-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
}
</style>
