<template>
  <div class="role-api-container">
    <!-- 页面头部 -->
    <NCard class="header-card">
      <NSpace align="center" justify="space-between">
        <NSpace align="center" :size="16">
          <NButton quaternary @click="handleBack">
            <template #icon>
              <NIcon><ArrowLeftOutlined /></NIcon>
            </template>
            返回
          </NButton>
          <NDivider vertical />
          <NText strong style="font-size: 16px">
            {{ roleInfo.roleName }} - API权限配置
          </NText>
          <NTag v-if="roleInfo.roleKey" type="info" size="small">
            {{ roleInfo.roleKey }}
          </NTag>
        </NSpace>
        <NSpace :size="16">
          <NButton type="primary" :loading="saveLoading" :disabled="!hasChanges" @click="handleSave">
            保存
          </NButton>
        </NSpace>
      </NSpace>
    </NCard>

    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" justify="space-between">
        <NSpace :size="16">
          <NCheckbox
            :checked="currentTabCheckAll"
            :indeterminate="currentTabIndeterminate"
            @update:checked="handleTabCheckAll"
          >
            全选当前服务权限
          </NCheckbox>
        </NSpace>
        <NSpace>
          <NText depth="3">
            已选择 {{ boundPermissionIds.size }} 个API权限
          </NText>
        </NSpace>
      </NSpace>
    </NCard>

    <!-- 服务编码 Tab + 权限列表 -->
    <NCard class="content-card">
      <NSpin :show="loading">
        <div class="tab-content">
          <NTabs
            v-if="serviceGroups.length > 0"
            v-model:value="activeServiceCode"
            type="card"
            @update:value="handleTabChange"
          >
            <NTabPane
              v-for="group in serviceGroups"
              :key="group.serviceCode"
              :name="group.serviceCode"
              :tab="renderServiceTab(group)"
            >
              <NSpin :show="tabLoading">
                <div class="permission-list">
                  <template v-if="group.permissions.length > 0">
                    <div
                      v-for="perm in group.permissions"
                      :key="perm.id"
                      class="permission-item"
                      :class="{ 'permission-selected': boundPermissionIds.has(perm.id!) }"
                    >
                      <NCheckbox
                        :checked="boundPermissionIds.has(perm.id!)"
                        @update:checked="(checked: boolean) => handlePermissionCheck(perm.id!, checked)"
                      />
                      <NText strong class="perm-name">{{ perm.permName }}</NText>
                      <NTag v-if="perm.method" size="small" type="info" class="perm-method">
                        {{ perm.method }}
                      </NTag>
                      <NText depth="3" class="perm-url">{{ perm.url || perm.uriPattern }}</NText>
                    </div>
                  </template>
                  <NEmpty v-else-if="group.loaded" description="该服务暂无API权限" />
                </div>
              </NSpin>
            </NTabPane>
          </NTabs>

          <NEmpty v-if="serviceGroups.length === 0 && !loading" description="暂无微服务数据" />
        </div>
      </NSpin>
    </NCard>
  </div>
</template>

<script setup lang="ts">
/**
 * 角色API权限配置页面
 *
 * 功能：
 * 1. 加载全部微服务列表，以 serviceCode 为维度展示为 Tab
 * 2. 点击 Tab 懒加载该服务下的全部权限列表
 * 3. 加载角色已绑定的权限ID，自动勾选已绑定的权限
 * 4. 支持单个勾选/取消、当前 Tab 全选/取消、保存
 */
import {
  NCard,
  NButton,
  NSpace,
  NCheckbox,
  NText,
  NTag,
  NDivider,
  NIcon,
  NEmpty,
  NSpin,
  NTabs,
  NTabPane,
} from 'naive-ui'
import { ArrowLeftOutlined, CloudServerOutlined } from '@vicons/antd'
import { h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getPermissionsByServiceCode } from '@/api/system/permission'
import { getRolePermissionIds, assignRolePermissions } from '@/api/system/role-api'
import { getServiceList } from '@/api/system/service'
import { getRoleDetail } from '@/api/system/role'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { Permission } from '/#/type/system/permission'
import type { Service } from '/#/type/system/service'
import type { Role } from '/#/type/system/role'

/** 每个服务编码 Tab 的数据结构 */
interface ServicePermGroup {
  /** 服务编码，用作 Tab 的 name */
  serviceCode: string
  /** 服务名称，用于 Tab 显示 */
  serviceName: string
  /** 该服务下的权限列表（懒加载，初始为空） */
  permissions: Permission[]
  /** 是否已加载过权限数据 */
  loaded: boolean
}

const router = useRouter()
const route = useRoute()

/** 从路由参数获取角色ID */
const roleId = computed(() => Number(route.query.roleId))

/** 角色基本信息 */
const roleInfo = reactive<Partial<Role>>({
  roleName: '',
  roleKey: '',
})

// === 加载状态 ===
const loading = ref(false)
const tabLoading = ref(false)
const saveLoading = ref(false)

// === Tab 数据 ===
const serviceGroups = ref<ServicePermGroup[]>([])
const activeServiceCode = ref('')

// === 权限选中状态 ===
/** 当前角色已绑定的权限ID集合（用户可修改） */
const boundPermissionIds = ref<Set<number>>(new Set())
/** 原始绑定的权限ID快照（用于检测变更） */
const originalBoundIds = ref<Set<number>>(new Set())

// === 计算属性 ===

/** 当前 Tab 的权限列表 */
const currentTabPermissions = computed(() => {
  const group = serviceGroups.value.find(g => g.serviceCode === activeServiceCode.value)
  return group?.permissions || []
})

/** 当前 Tab 是否全选 */
const currentTabCheckAll = computed(() => {
  const perms = currentTabPermissions.value
  return perms.length > 0 && perms.every(p => boundPermissionIds.value.has(p.id!))
})

/** 当前 Tab 是否半选 */
const currentTabIndeterminate = computed(() => {
  const perms = currentTabPermissions.value
  const checkedCount = perms.filter(p => boundPermissionIds.value.has(p.id!)).length
  return checkedCount > 0 && checkedCount < perms.length
})

/** 是否有未保存的变更 */
const hasChanges = computed(() => {
  if (boundPermissionIds.value.size !== originalBoundIds.value.size) return true
  for (const id of boundPermissionIds.value) {
    if (!originalBoundIds.value.has(id)) return true
  }
  return false
})

/**
 * 渲染 Tab 标签（带图标和权限计数徽标）
 */
function renderServiceTab(group: ServicePermGroup) {
  const tabPermIds = group.permissions.map(p => p.id).filter((id): id is number => id !== undefined)
  const checkedCount = tabPermIds.filter(id => boundPermissionIds.value.has(id)).length
  const totalCount = group.permissions.length

  return h('div', { class: 'service-tab-label' }, [
    h(NIcon, { size: 16, style: { marginRight: '4px' } }, () => h(CloudServerOutlined)),
    h('span', group.serviceName),
    group.loaded
      ? h(
          NTag,
          {
            size: 'small',
            type: checkedCount > 0 ? 'success' : 'default',
            style: { marginLeft: '6px' },
          },
          { default: () => `${checkedCount}/${totalCount}` }
        )
      : null,
  ])
}

/**
 * 页面初始化加载
 * 并行请求：角色信息 + 全部微服务 + 角色已绑定权限ID
 */
async function loadData() {
  if (!roleId.value) {
    window.$message?.warning('缺少角色ID参数')
    handleBack()
    return
  }

  loading.value = true
  try {
    // 并行请求三个接口
    const [roleRes, servicesRes, permIdsRes] = await Promise.all([
      getRoleDetail(roleId.value),
      getServiceList(),
      getRolePermissionIds(roleId.value),
    ])

    // 填充角色信息
    if (roleRes.data) {
      roleInfo.roleName = roleRes.data.roleName
      roleInfo.roleKey = roleRes.data.roleKey
    }

    // 存储已绑定的权限ID
    const assignedIds = permIdsRes.data || []
    boundPermissionIds.value = new Set(assignedIds)
    originalBoundIds.value = new Set(assignedIds)

    // 构建 Tab 列表（按服务名称排序）
    const services: Service[] = (servicesRes.data || []).sort((a, b) =>
      (a.serviceName || '').localeCompare(b.serviceName || '')
    )

    serviceGroups.value = services.map(s => ({
      serviceCode: s.serviceCode,
      serviceName: s.serviceName || s.serviceCode,
      permissions: [],
      loaded: false,
    }))

    // 默认加载第一个 Tab 的权限
    if (serviceGroups.value.length > 0) {
      activeServiceCode.value = serviceGroups.value[0].serviceCode
      await loadTabPermissions(serviceGroups.value[0].serviceCode)
    }
  } catch (error) {
    console.error('加载数据失败:', error)
    window.$message?.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

/**
 * 懒加载指定 Tab 的权限列表
 * 已加载过的直接使用缓存
 */
async function loadTabPermissions(serviceCode: string) {
  const group = serviceGroups.value.find(g => g.serviceCode === serviceCode)
  if (!group || group.loaded) return

  tabLoading.value = true
  try {
    const { data } = await getPermissionsByServiceCode(serviceCode)
    group.permissions = (data || []).sort((a, b) => (a.sort || 0) - (b.sort || 0))
    group.loaded = true
  } catch (error) {
    console.error(`获取服务 ${serviceCode} 的权限列表失败:`, error)
    window.$message?.error('获取权限列表失败')
  } finally {
    tabLoading.value = false
  }
}

/**
 * Tab 切换处理
 * 懒加载目标 Tab 的权限数据
 */
async function handleTabChange(serviceCode: string) {
  activeServiceCode.value = serviceCode
  await loadTabPermissions(serviceCode)
}

/**
 * 单个权限勾选/取消
 */
function handlePermissionCheck(permId: number, checked: boolean) {
  if (checked) {
    boundPermissionIds.value.add(permId)
  } else {
    boundPermissionIds.value.delete(permId)
  }
  // 触发响应式更新（Set 内部变更需要重新赋值）
  boundPermissionIds.value = new Set(boundPermissionIds.value)
}

/**
 * 当前 Tab 全选/取消全选
 */
function handleTabCheckAll(checked: boolean) {
  const tabPermIds = currentTabPermissions.value.map(p => p.id).filter(Boolean) as number[]
  if (checked) {
    tabPermIds.forEach(id => boundPermissionIds.value.add(id))
  } else {
    tabPermIds.forEach(id => boundPermissionIds.value.delete(id))
  }
  boundPermissionIds.value = new Set(boundPermissionIds.value)
}

/**
 * 保存角色权限分配
 */
async function handleSave() {
  if (!roleId.value) {
    window.$message?.warning('缺少角色ID参数')
    return
  }

  saveLoading.value = true
  try {
    await assignRolePermissions({
      roleId: roleId.value,
      permissionIds: [...boundPermissionIds.value],
    })
    // 同步原始快照
    originalBoundIds.value = new Set(boundPermissionIds.value)
    window.$message?.success('API权限分配成功')
    handleBack()
  } catch (error) {
    console.error('保存失败:', error)
    window.$message?.error('保存失败')
  } finally {
    saveLoading.value = false
  }
}

function handleBack() {
  router.push(buildBaseAppPath('/system/role'))
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.role-api-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.header-card,
.toolbar-card,
.content-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.tab-content {
  padding: 16px;
  max-height: calc(100vh - 280px);
  overflow: auto;
}

/* Tab 标签样式 */
.service-tab-label {
  display: flex;
  align-items: center;
  padding: 4px 0;
}

/* 权限列表 */
.permission-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 0;
  min-height: 200px;
}

/* 单个权限项 */
.permission-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.2s;
  background: var(--sv-card-bg);
  border: 1px solid var(--border-color);
}

.permission-item:hover {
  background: rgba(var(--primary-color-rgb), 0.08);
  border-color: rgba(var(--primary-color-rgb), 0.3);
}

.permission-selected {
  background: rgba(var(--primary-color-rgb), 0.12);
  border-color: var(--primary-color);
}

.perm-name {
  font-size: 14px;
}

.perm-method {
  flex-shrink: 0;
}

.perm-url {
  font-size: 12px;
  opacity: 0.6;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
