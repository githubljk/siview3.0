# 角色 API 权限配置页面改造 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 改造 role-api 页面，从「加载全部微服务做 Tabs」改为「先加载角色已绑定应用 → 展开为服务 Tabs → 每服务 Tab 勾选接口权限」，支持新增/解绑服务、切 Tab 自动保存。

**Architecture:** Composable 模式（方案 A）。核心逻辑抽到 `src/hooks/role/useRoleApiPermission.ts`，页面只做展示+事件转发，➕按钮抽为 `ServiceAddButton.vue` 子组件。不引入 pinia store。

**Tech Stack:** Vue 3.4 + TypeScript 5.4 + Naive UI 2.38 + vue-router 4。类型在 `typings/type/system/`，通过 `/#/type/system/xxx` 导入。请求用 `@/utils/http/axios` 的 `http.request<T>`，错误处理用 `window.$message?.error()`，确认对话框用 `window.$dialog?.info()`。

## Global Constraints

- **不硬编码**：服务/应用列表全部从后端接口获取，不在代码中写死 serviceCode 或 appKey。
- **目录规范**：子组件直接放在视图目录下（如 `role-api/ServiceAddButton.vue`），不建 `components/` 子目录（项目约定：`role/RoleFormModal.vue`、`user/UserFormModal.vue` 等）。
- **类型导入路径**：`/#/type/system/role`、`/#/type/system/app`、`/#/type/system/service`、`/#/type/system/permission`。
- **API 导入路径**：`@/api/system/role`、`@/api/system/role-app`、`@/api/system/role-api`、`@/api/system/app`、`@/api/system/service`、`@/api/system/permission`。
- **TS 严格模式**：`noUnusedLocals: true`、`noUnusedParameters: true` — 所有导入和参数必须被使用，否则编译报错。
- **不自动 commit**：按用户偏好，文件写完后不执行 git commit/push，由用户自己提交。每个 Task 末尾的 commit 步骤标记为「由用户执行」。
- **无测试框架**：项目无 vitest/jest。验证用 `npx vue-tsc --noEmit` 类型检查 + 手动 `npm run dev` 验证。
- **代码注释**：中文注释，说明 why 而非 what，删除多余注释。

## File Structure

| 文件 | 操作 | 职责 |
|---|---|---|
| `src/hooks/role/useRoleApiPermission.ts` | 新建 | 核心 composable：状态 + 数据流 + 业务方法 |
| `src/views/system/role-api/ServiceAddButton.vue` | 新建 | ➕按钮子组件：下拉勾选未绑定服务 |
| `src/views/system/role-api/index.vue` | 重写 | 页面：纯展示 + 事件转发 |
| `src/api/system/permission.ts` | 修改 | 给重复的 `getRolePermissionIds` 加 `@deprecated` 注释 |

不新增 API 文件、不新增类型文件、不新增枚举文件。

## API 接口清单（全部复用现有）

| 接口 | 来源文件 | 签名 |
|---|---|---|
| `getRoleDetail(roleId)` | `@/api/system/role` | `→ { data: Role }` |
| `getRoleAppKeys(roleId)` | `@/api/system/role-app` | `→ { data: string[] }` |
| `assignRoleApps({ roleId, appKeys })` | `@/api/system/role-app` | `→ { data: boolean }` |
| `getRolePermissionIds(roleId)` | `@/api/system/role-api` | `→ { data: number[] }` |
| `assignRolePermissions({ roleId, permissionIds })` | `@/api/system/role-api` | `→ { data: boolean }` |
| `getAppList()` | `@/api/system/app` | `→ { data: AppVO[] }` |
| `getServiceList()` | `@/api/system/service` | `→ { data: Service[] }` |
| `getPermissionsByServiceCode(serviceCode)` | `@/api/system/permission` | `→ { data: Permission[] }` |

---

### Task 1: 创建 composable `useRoleApiPermission`

**Files:**
- Create: `src/hooks/role/useRoleApiPermission.ts`

**Interfaces:**
- Consumes: 上述 8 个 API 函数 + `buildBaseAppPath` + 类型 `Role`/`AppVO`/`Service`/`Permission`
- Produces: `useRoleApiPermission(roleId: Ref<number>)` 返回值（见下方完整代码 return 块），供 Task 3 的 `index.vue` 消费

- [ ] **Step 1: 创建文件目录并写入 composable**

创建 `src/hooks/role/useRoleApiPermission.ts`，写入以下完整代码：

```ts
/**
 * 角色 API 权限配置 composable
 *
 * 数据流：
 * 1. 加载角色已绑定应用(appKeys) → 展开为服务(serviceCode) Tabs
 * 2. 每个 Tab 懒加载该服务权限列表，回显已绑定的权限勾选
 * 3. 切 Tab 时自动保存当前变更，保留手动保存按钮做全量保存
 * 4. ➕新增服务（绑定其所属应用）、Tab 关闭解绑服务（解绑所属应用）
 */
import { ref, reactive, computed, type Ref, type ComputedRef } from 'vue'
import { useRouter } from 'vue-router'
import { getRoleDetail } from '@/api/system/role'
import { getRoleAppKeys, assignRoleApps } from '@/api/system/role-app'
import { getRolePermissionIds, assignRolePermissions } from '@/api/system/role-api'
import { getAppList } from '@/api/system/app'
import { getServiceList } from '@/api/system/service'
import { getPermissionsByServiceCode } from '@/api/system/permission'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { Role } from '/#/type/system/role'
import type { AppVO } from '/#/type/system/app'
import type { Service } from '/#/type/system/service'
import type { Permission } from '/#/type/system/permission'

/** 服务 Tab 数据项 */
export interface ServiceTabItem {
  /** 服务编码，用作 Tab name */
  serviceCode: string
  /** 服务名称，Tab 显示 */
  serviceName: string
  /** 所属应用标识（解绑时用） */
  appKey: string
  /** 权限是否已加载 */
  loaded: boolean
}

/**
 * 查找 serviceCode 所属的 appKey
 * 假设一个 serviceCode 唯一属于一个 app；若被多个 app 依赖取第一个匹配
 */
function findAppKeyByServiceCode(apps: AppVO[], serviceCode: string): string {
  const app = apps.find(a => a.serviceCodes?.includes(serviceCode))
  return app?.appKey || ''
}

/**
 * 角色 API 权限配置 composable
 * @param roleId - 角色ID的响应式引用
 */
export function useRoleApiPermission(roleId: Ref<number>) {
  const router = useRouter()

  // === 角色信息 ===
  const roleInfo = reactive<Partial<Role>>({ roleName: '', roleKey: '' })

  // === 应用/服务数据 ===
  /** 全部应用列表（含 appKey + serviceCodes） */
  const allApps = ref<AppVO[]>([])
  /** 全部微服务列表（含 serviceCode + serviceName） */
  const allServices = ref<Service[]>([])
  /** 角色已绑定应用标识集合 */
  const boundAppKeys = ref<Set<string>>(new Set())
  /** 展开后的服务 Tab 列表 */
  const serviceTabs = ref<ServiceTabItem[]>([])
  /** 当前选中 Tab 的 serviceCode */
  const activeServiceCode = ref('')

  // === 权限数据 ===
  /** 角色已绑定的权限ID集合（用户可修改） */
  const boundPermissionIds = ref<Set<number>>(new Set())
  /** 原始绑定的权限ID快照（检测变更用） */
  const originalBoundIds = ref<Set<number>>(new Set())
  /** 服务Code → 权限列表缓存（懒加载） */
  const tabPermissions = ref<Map<string, Permission[]>>(new Map())

  // === 加载状态 ===
  const loading = ref(false)
  const tabLoading = ref(false)
  const saveLoading = ref(false)
  const addLoading = ref(false)

  // === 计算属性 ===

  /** 当前 Tab 的权限列表 */
  const currentTabPermissions: ComputedRef<Permission[]> = computed(() =>
    tabPermissions.value.get(activeServiceCode.value) || []
  )

  /** 当前 Tab 是否全选 */
  const currentTabCheckAll: ComputedRef<boolean> = computed(() => {
    const perms = currentTabPermissions.value
    return perms.length > 0 && perms.every(p => p.id != null && boundPermissionIds.value.has(p.id))
  })

  /** 当前 Tab 是否半选 */
  const currentTabIndeterminate: ComputedRef<boolean> = computed(() => {
    const perms = currentTabPermissions.value
    const checkedCount = perms.filter(p => p.id != null && boundPermissionIds.value.has(p.id)).length
    return checkedCount > 0 && checkedCount < perms.length
  })

  /** 是否有未保存的变更 */
  const hasChanges: ComputedRef<boolean> = computed(() => {
    if (boundPermissionIds.value.size !== originalBoundIds.value.size) return true
    for (const id of boundPermissionIds.value) {
      if (!originalBoundIds.value.has(id)) return true
    }
    return false
  })

  /** 未绑定的服务列表（➕下拉用） */
  const unbindServices: ComputedRef<Service[]> = computed(() => {
    const boundCodes = new Set(serviceTabs.value.map(t => t.serviceCode))
    return allServices.value.filter(s => !boundCodes.has(s.serviceCode))
  })

  // === 方法 ===

  /**
   * 从已绑定 appKeys 展开服务 Tabs
   */
  function buildServiceTabs(appKeys: string[]): ServiceTabItem[] {
    const tabs: ServiceTabItem[] = []
    const seenCodes = new Set<string>()

    for (const appKey of appKeys) {
      const app = allApps.value.find(a => a.appKey === appKey)
      if (!app?.serviceCodes) continue
      for (const code of app.serviceCodes) {
        if (seenCodes.has(code)) continue
        seenCodes.add(code)
        const svc = allServices.value.find(s => s.serviceCode === code)
        tabs.push({
          serviceCode: code,
          serviceName: svc?.serviceName || code,
          appKey,
          loaded: false,
        })
      }
    }
    tabs.sort((a, b) => a.serviceName.localeCompare(b.serviceName))
    return tabs
  }

  /**
   * 初始化加载
   * 并行请求5个接口，然后展开 Tabs 并默认加载第一个
   */
  async function loadData() {
    if (!roleId.value) {
      window.$message?.warning('缺少角色ID参数')
      handleBack()
      return
    }

    loading.value = true
    try {
      const [roleRes, appKeysRes, permIdsRes, appsRes, servicesRes] = await Promise.all([
        getRoleDetail(roleId.value),
        getRoleAppKeys(roleId.value),
        getRolePermissionIds(roleId.value),
        getAppList(),
        getServiceList(),
      ])

      // 角色信息
      if (roleRes.data) {
        roleInfo.roleName = roleRes.data.roleName
        roleInfo.roleKey = roleRes.data.roleKey
      }

      // 已绑权限ID
      const ids = permIdsRes.data || []
      boundPermissionIds.value = new Set(ids)
      originalBoundIds.value = new Set(ids)

      // 全部应用 + 服务
      allApps.value = appsRes.data || []
      allServices.value = (servicesRes.data || []).sort((a, b) =>
        (a.serviceName || '').localeCompare(b.serviceName || '')
      )

      // 已绑定应用 → 展开 Tabs
      boundAppKeys.value = new Set(appKeysRes.data || [])
      serviceTabs.value = buildServiceTabs([...boundAppKeys.value])

      // 默认加载第一个 Tab 的权限
      if (serviceTabs.value.length > 0) {
        activeServiceCode.value = serviceTabs.value[0].serviceCode
        await loadTabPermissions(activeServiceCode.value)
      }
    } catch (error) {
      console.error('加载数据失败:', error)
      window.$message?.error('加载数据失败')
    } finally {
      loading.value = false
    }
  }

  /**
   * 懒加载某服务的权限列表（已加载则跳过）
   */
  async function loadTabPermissions(serviceCode: string) {
    const tab = serviceTabs.value.find(t => t.serviceCode === serviceCode)
    if (!tab || tab.loaded) return

    tabLoading.value = true
    try {
      const { data } = await getPermissionsByServiceCode(serviceCode)
      const perms = (data || []).sort((a, b) => (a.sort || 0) - (b.sort || 0))
      tabPermissions.value.set(serviceCode, perms)
      tab.loaded = true
    } catch (error) {
      console.error(`获取服务 ${serviceCode} 的权限列表失败:`, error)
      window.$message?.error('获取权限列表失败')
    } finally {
      tabLoading.value = false
    }
  }

  /**
   * 切 Tab：先保存当前变更，再加载目标 Tab
   */
  async function handleTabChange(serviceCode: string) {
    if (hasChanges.value) {
      await handleSave()
    }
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
    // Set 内部变更需重新赋值以触发响应式
    boundPermissionIds.value = new Set(boundPermissionIds.value)
  }

  /**
   * 当前 Tab 全选/取消全选
   */
  function handleTabCheckAll(checked: boolean) {
    const ids = currentTabPermissions.value
      .map(p => p.id)
      .filter((id): id is number => id != null)
    if (checked) {
      ids.forEach(id => boundPermissionIds.value.add(id))
    } else {
      ids.forEach(id => boundPermissionIds.value.delete(id))
    }
    boundPermissionIds.value = new Set(boundPermissionIds.value)
  }

  /**
   * 保存权限（全量替换）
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
      window.$message?.success('API权限保存成功')
    } catch (error) {
      console.error('保存失败:', error)
      window.$message?.error('保存失败')
    } finally {
      saveLoading.value = false
    }
  }

  /**
   * 新增服务（绑定其所属应用）
   * 找到选中服务所属的 appKey，合并到已绑定列表后全量提交
   */
  async function handleAddServices(serviceCodes: string[]) {
    if (!roleId.value || serviceCodes.length === 0) return

    addLoading.value = true
    try {
      // 找到新增服务所属的 appKeys
      const newAppKeys = new Set<string>()
      for (const code of serviceCodes) {
        const appKey = findAppKeyByServiceCode(allApps.value, code)
        if (appKey) newAppKeys.add(appKey)
      }

      // 合并已绑定 + 新增，全量提交
      const merged = new Set([...boundAppKeys.value, ...newAppKeys])
      await assignRoleApps({ roleId: roleId.value, appKeys: [...merged] })
      boundAppKeys.value = merged

      // 记录之前的 serviceCode，用于选中新 Tab
      const prevCodes = new Set(serviceTabs.value.map(t => t.serviceCode))

      // 重新展开 Tabs
      serviceTabs.value = buildServiceTabs([...boundAppKeys.value])

      // 自动选中第一个新增的 Tab
      const firstNew = serviceCodes.find(c => !prevCodes.has(c))
      if (firstNew) {
        activeServiceCode.value = firstNew
        await loadTabPermissions(firstNew)
      }

      window.$message?.success('服务绑定成功')
    } catch (error) {
      console.error('新增服务失败:', error)
      window.$message?.error('新增服务失败')
    } finally {
      addLoading.value = false
    }
  }

  /**
   * 解绑服务（解绑其所属应用）
   * 移除该服务所属 appKey，同时清空该应用下所有服务的已绑权限
   */
  async function handleRemoveService(serviceCode: string) {
    if (!roleId.value) return

    const tab = serviceTabs.value.find(t => t.serviceCode === serviceCode)
    if (!tab) return

    try {
      // 移除该服务所属应用
      const remaining = new Set(boundAppKeys.value)
      remaining.delete(tab.appKey)
      await assignRoleApps({ roleId: roleId.value, appKeys: [...remaining] })
      boundAppKeys.value = remaining

      // 清空该应用下所有服务的权限缓存和已绑权限（避免脏数据）
      const removedApp = allApps.value.find(a => a.appKey === tab.appKey)
      if (removedApp?.serviceCodes) {
        for (const code of removedApp.serviceCodes) {
          // 先取出权限列表，再删缓存（顺序不能反）
          const perms = tabPermissions.value.get(code)
          tabPermissions.value.delete(code)
          if (perms) {
            perms.forEach(p => {
              if (p.id != null) boundPermissionIds.value.delete(p.id)
            })
          }
        }
        boundPermissionIds.value = new Set(boundPermissionIds.value)
      }

      // 刷新 Tabs
      serviceTabs.value = buildServiceTabs([...boundAppKeys.value])

      // 若当前 Tab 被移除，切到第一个
      if (activeServiceCode.value === serviceCode) {
        if (serviceTabs.value.length > 0) {
          activeServiceCode.value = serviceTabs.value[0].serviceCode
          await loadTabPermissions(activeServiceCode.value)
        } else {
          activeServiceCode.value = ''
        }
      }

      window.$message?.success('服务解绑成功')
    } catch (error) {
      console.error('解绑服务失败:', error)
      window.$message?.error('解绑服务失败')
    }
  }

  /**
   * 返回：有未保存变更先保存，再跳转
   */
  async function handleBack() {
    if (hasChanges.value) {
      await handleSave()
    }
    router.push(buildBaseAppPath('/system/role'))
  }

  return {
    // 状态
    roleInfo,
    serviceTabs,
    activeServiceCode,
    boundPermissionIds,
    loading,
    tabLoading,
    saveLoading,
    addLoading,
    /** 权限缓存 Map（页面渲染 Tab 权限列表用） */
    tabPermissions,
    // 计算属性
    currentTabPermissions,
    currentTabCheckAll,
    currentTabIndeterminate,
    hasChanges,
    unbindServices,
    // 方法
    loadData,
    loadTabPermissions,
    handleTabChange,
    handlePermissionCheck,
    handleTabCheckAll,
    handleSave,
    handleAddServices,
    handleRemoveService,
    handleBack,
  }
}
```

- [ ] **Step 2: 类型检查**

Run: `cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx vue-tsc --noEmit 2>&1 | head -40`
Expected: 无新增错误（可能有既有的无关错误）。重点关注 `useRoleApiPermission.ts` 相关行。

- [ ] **Step 3: 由用户执行 commit**

提示用户：
```
新文件 src/hooks/role/useRoleApiPermission.ts 已创建，类型检查通过。
请自行执行 git commit。
```

---

### Task 2: 创建 `ServiceAddButton.vue` 子组件

**Files:**
- Create: `src/views/system/role-api/ServiceAddButton.vue`

**Interfaces:**
- Consumes: `Service` 类型 from `/#/type/system/service`
- Produces: `<ServiceAddButton :unbind-services="..." :loading="..." @add="..." />`

- [ ] **Step 1: 写入组件代码**

创建 `src/views/system/role-api/ServiceAddButton.vue`，写入：

```vue
<!--
  服务新增按钮
  ➕按钮 + 下拉勾选未绑定服务，确认后 emit add
-->
<template>
  <NPopover trigger="click" placement="bottom-end" :width="280" @update:show="handlePopoverUpdate">
    <template #trigger>
      <NButton quaternary circle :loading="loading" :disabled="unbindServices.length === 0">
        <template #icon>
          <NIcon><PlusOutlined /></NIcon>
        </template>
      </NButton>
    </template>

    <div class="service-add-panel">
      <NText depth="2" class="panel-title">选择要新增的服务</NText>
      <NDivider style="margin: 8px 0" />
      <NScrollbar v-if="unbindServices.length > 0" style="max-height: 240px">
        <NCheckboxGroup v-model:value="selectedCodes" class="panel-list">
          <NSpace vertical :size="8">
            <NCheckbox
              v-for="svc in unbindServices"
              :key="svc.serviceCode"
              :value="svc.serviceCode"
            >
              <NText>{{ svc.serviceName || svc.serviceCode }}</NText>
              <NText depth="3" style="font-size: 12px; margin-left: 4px">
                {{ svc.serviceCode }}
              </NText>
            </NCheckbox>
          </NSpace>
        </NCheckboxGroup>
      </NScrollbar>
      <NEmpty v-else description="没有可新增的服务" style="padding: 16px 0" />

      <NDivider style="margin: 8px 0" />
      <NSpace justify="end" :size="8">
        <NButton size="small" @click="handleCancel">取消</NButton>
        <NButton
          size="small"
          type="primary"
          :disabled="selectedCodes.length === 0"
          @click="handleConfirm"
        >
          确认
        </NButton>
      </NSpace>
    </div>
  </NPopover>
</template>

<script setup lang="ts">
/**
 * 服务新增按钮组件
 * - 展示未绑定的服务列表供勾选
 * - 确认后 emit add 事件，由父组件发起绑定请求
 */
import { ref } from 'vue'
import {
  NButton,
  NIcon,
  NPopover,
  NCheckbox,
  NCheckboxGroup,
  NScrollbar,
  NSpace,
  NText,
  NDivider,
  NEmpty,
} from 'naive-ui'
import { PlusOutlined } from '@vicons/antd'
import type { Service } from '/#/type/system/service'

const props = defineProps<{
  /** 未绑定的服务列表 */
  unbindServices: Service[]
  /** 加载状态 */
  loading: boolean
}>()

const emit = defineEmits<{
  /** 用户确认新增 */
  add: [serviceCodes: string[]]
}>()

/** 当前勾选的服务编码 */
const selectedCodes = ref<string[]>([])

function handleConfirm() {
  if (selectedCodes.value.length === 0) return
  emit('add', [...selectedCodes.value])
  selectedCodes.value = []
}

function handleCancel() {
  selectedCodes.value = []
}

/** Popover 关闭时清空选择 */
function handlePopoverUpdate(show: boolean) {
  if (!show) {
    selectedCodes.value = []
  }
}

// 避免未使用 props 警告（props 在模板中使用，此处确保类型检查通过）
void props
</script>

<style scoped>
.service-add-panel {
  padding: 4px 0;
}

.panel-title {
  font-size: 13px;
}

.panel-list {
  padding: 4px 0;
}
</style>
```

- [ ] **Step 2: 类型检查**

Run: `cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx vue-tsc --noEmit 2>&1 | grep -i "ServiceAddButton" | head -20`
Expected: 无输出（无错误）。如果有错误，修复后重新检查。

- [ ] **Step 3: 由用户执行 commit**

---

### Task 3: 重写 `index.vue` 页面

**Files:**
- Rewrite: `src/views/system/role-api/index.vue`

**Interfaces:**
- Consumes: `useRoleApiPermission` from Task 1，`ServiceAddButton` from Task 2

- [ ] **Step 1: 用新实现替换 index.vue 全部内容**

将 `src/views/system/role-api/index.vue` 全部内容替换为：

```vue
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
          <NButton
            type="primary"
            :loading="saveLoading"
            :disabled="!hasChanges"
            @click="handleSave"
          >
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
            :disabled="currentTabPermissions.length === 0"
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
          <div v-if="serviceTabs.length > 0" class="tabs-wrapper">
            <NTabs
              v-model:value="activeServiceCode"
              type="card"
              closable
              @update:value="handleTabChange"
              @close="handleTabClose"
            >
              <NTabPane
                v-for="tab in serviceTabs"
                :key="tab.serviceCode"
                :name="tab.serviceCode"
                :tab="renderServiceTab(tab)"
              >
                <NSpin :show="tabLoading">
                  <div class="permission-list">
                    <template v-if="getTabPermissions(tab.serviceCode).length > 0">
                      <div
                        v-for="perm in getTabPermissions(tab.serviceCode)"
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
                    <NEmpty v-else-if="tab.loaded" description="该服务暂无API权限" />
                  </div>
                </NSpin>
              </NTabPane>
            </NTabs>

            <!-- ➕新增服务按钮 -->
            <ServiceAddButton
              class="add-service-btn"
              :unbind-services="unbindServices"
              :loading="addLoading"
              @add="handleAddServices"
            />
          </div>

          <NEmpty v-else description="暂未绑定任何服务，点击 ➕ 新增服务" />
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
 * 1. 加载角色已绑定应用 → 展开为服务 Tabs
 * 2. 每个 Tab 懒加载该服务权限列表，回显已绑定的权限勾选
 * 3. 切 Tab 时自动保存，保留手动保存按钮
 * 4. ➕新增服务（绑定其所属应用）、Tab 关闭解绑服务
 */
import { h, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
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
import { useRoleApiPermission } from '@/hooks/role/useRoleApiPermission'
import ServiceAddButton from './ServiceAddButton.vue'
import type { Permission } from '/#/type/system/permission'

const route = useRoute()

/** 从路由参数获取角色ID */
const roleId = computed(() => Number(route.query.roleId))

// 使用 composable 获取全部状态和方法
const {
  roleInfo,
  serviceTabs,
  activeServiceCode,
  boundPermissionIds,
  loading,
  tabLoading,
  saveLoading,
  addLoading,
  tabPermissions,
  currentTabPermissions,
  currentTabCheckAll,
  currentTabIndeterminate,
  hasChanges,
  unbindServices,
  loadData,
  handleTabChange,
  handlePermissionCheck,
  handleTabCheckAll,
  handleSave,
  handleAddServices,
  handleRemoveService,
  handleBack,
} = useRoleApiPermission(roleId)

/**
 * 获取某 Tab 的权限列表（从缓存读取）
 */
function getTabPermissions(serviceCode: string): Permission[] {
  return tabPermissions.value.get(serviceCode) || []
}

/**
 * 渲染 Tab 标签（带图标和权限计数徽标）
 */
function renderServiceTab(tab: { serviceCode: string; serviceName: string }) {
  const perms = getTabPermissions(tab.serviceCode)
  const checkedCount = perms.filter(p => p.id != null && boundPermissionIds.value.has(p.id)).length
  const totalCount = perms.length

  return h('div', { class: 'service-tab-label' }, [
    h(NIcon, { size: 16, style: { marginRight: '4px' } }, () => h(CloudServerOutlined)),
    h('span', tab.serviceName),
    perms.length > 0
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
 * Tab 关闭按钮 → 弹确认对话框 → 解绑服务
 */
function handleTabClose(serviceCode: string) {
  window.$dialog?.warning({
    title: '解绑服务',
    content: '解绑该服务将同时移除同应用下的其他服务，确定继续吗？',
    positiveText: '确定解绑',
    negativeText: '取消',
    onPositiveClick: () => handleRemoveService(serviceCode),
  })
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

/* Tab + ➕按钮 水平排列 */
.tabs-wrapper {
  display: flex;
  align-items: flex-start;
}

.tabs-wrapper :deep(.n-tabs) {
  flex: 1;
  min-width: 0;
}

.add-service-btn {
  margin-top: 4px;
  margin-left: 8px;
  flex-shrink: 0;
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
```

- [ ] **Step 2: 类型检查**

Run: `cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx vue-tsc --noEmit 2>&1 | grep -E "role-api|useRoleApiPermission|ServiceAddButton" | head -30`
Expected: 无输出。如果有错误，根据错误信息修复（常见：未使用变量、类型不匹配）。

- [ ] **Step 3: 开发服务器验证**

Run: `cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npm run dev`

手动验证：
1. 从角色列表页点「API权限配置」进入 role-api 页面
2. 确认 Tabs 只展示角色已绑定应用的服务（不是全部微服务）
3. 点 Tab 切换，确认懒加载权限列表
4. 勾选/取消权限，确认「保存」按钮 enabled
5. 切 Tab 时自动保存
6. 点 ➕ 按钮，下拉展示未绑定服务
7. 勾选服务确认，新 Tab 出现
8. 点 Tab 关闭按钮，弹确认，确认后 Tab 消失

- [ ] **Step 4: 由用户执行 commit**

---

### Task 4: 标记重复 API 废弃 + 最终构建验证

**Files:**
- Modify: `src/api/system/permission.ts:81-87`

- [ ] **Step 1: 给 permission.ts 中的重复函数加 @deprecated 注释**

在 `src/api/system/permission.ts` 第 81 行的 `getRolePermissionIds` 函数前添加 JSDoc `@deprecated` 注释。

将：
```ts
export function getRolePermissionIds(roleId: number) {
  return http.request<number[]>({
    url: `${PREFIX}/roleIds`,
    method: 'GET',
    params: { roleId },
  })
}
```

替换为：
```ts
/**
 * @deprecated 此函数与 role-api.ts 中的 getRolePermissionIds 重复，
 * URL 不同（/permission/roleIds vs /role/permissionIds/{roleId}）。
 * 新代码请使用 `@/api/system/role-api` 中的 getRolePermissionIds。
 * 保留此函数仅为兼容现有引用，后续应迁移统一。
 */
export function getRolePermissionIds(roleId: number) {
  return http.request<number[]>({
    url: `${PREFIX}/roleIds`,
    method: 'GET',
    params: { roleId },
  })
}
```

- [ ] **Step 2: 全量类型检查**

Run: `cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx vue-tsc --noEmit 2>&1 | tail -20`
Expected: 无与 role-api 相关的新增错误。

- [ ] **Step 3: 构建验证**

Run: `cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npm run build 2>&1 | tail -20`
Expected: 构建成功（BUILD 完成）。如果失败，根据报错修复。

- [ ] **Step 4: 由用户执行 commit**

提示用户所有文件已修改完成，请执行 git commit。
