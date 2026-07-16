/**
 * 角色 API 权限配置 composable
 *
 * 三层关系：
 * 1. 角色 -> 应用(appKey)：assignRoleApps / getRoleAppKeys
 * 2. 应用 -> 服务(serviceCode)：setAppServices（配置应用依赖的服务）
 * 3. 角色 -> API 权限(permissionId)：assignRolePermissions / getRolePermissionIds
 *
 * 页面结构：
 * - Tab 级 = 角色绑定的应用
 * - Tab 内左侧 = 该应用的服务列表（可增删）
 * - Tab 内右侧 = 选中服务的 API 列表，按 module 分组，可勾选
 */
import { ref, reactive, computed, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { getRoleDetail } from '@/api/system/role'
import { getRoleAppKeys, assignRoleApps } from '@/api/system/role-app'
import { getRolePermissionIds, assignRolePermissions } from '@/api/system/role-api'
import { getAppList, setAppServices } from '@/api/system/app'
import { getServiceList } from '@/api/system/service'
import { getPermissionsByServiceCode } from '@/api/system/permission'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { Role } from '/#/type/system/role'
import type { AppVO } from '/#/type/system/app'
import type { Service } from '/#/type/system/service'
import type { Permission } from '/#/type/system/permission'

/** 应用 Tab 数据项 */
export interface AppTabItem {
  appKey: string
  appName: string
  /** 该应用已绑定的服务编码列表 */
  serviceCodes: string[]
}

/** 按 module 分组的权限 */
export interface PermissionModuleGroup {
  module: string
  permissions: Permission[]
}

/**
 * 角色 API 权限配置 composable
 * @param roleId - 角色ID的响应式引用
 */
export function useRoleApiPermission(roleId: Ref<number>) {
  const router = useRouter()

  // === 角色信息 ===
  const roleInfo = reactive<Partial<Role>>({ roleName: '', roleKey: '' })

  // === 全量数据 ===
  const allApps = ref<AppVO[]>([])
  const allServices = ref<Service[]>([])

  // === 应用 Tab ===
  const appTabs = ref<AppTabItem[]>([])
  const activeAppKey = ref('')

  // === 服务选中 ===
  /** 当前应用内选中的服务编码 */
  const activeServiceCode = ref('')

  // === 权限数据 ===
  /** 角色已绑定的权限ID集合（用户可修改） */
  const boundPermissionIds = ref<Set<number>>(new Set())
  /** 原始快照（检测变更用） */
  const originalBoundIds = ref<Set<number>>(new Set())
  /** serviceCode -> 权限列表缓存（懒加载） */
  const servicePermissions = ref<Map<string, Permission[]>>(new Map())
  /** serviceCode -> 是否已加载 */
  const servicePermLoaded = ref<Set<string>>(new Set())

  // === 加载状态 ===
  const loading = ref(false)
  const permLoading = ref(false)
  const saveLoading = ref(false)
  const addAppLoading = ref(false)
  const addServiceLoading = ref(false)

  // === 计算属性 ===

  /** 当前应用 Tab */
  const currentAppTab = computed(() =>
    appTabs.value.find(t => t.appKey === activeAppKey.value)
  )

  /** 当前应用的服务列表（带名称） */
  const currentAppServices = computed<Service[]>(() => {
    const tab = currentAppTab.value
    if (!tab) return []
    return tab.serviceCodes
      .map(code => allServices.value.find(s => s.serviceCode === code))
      .filter((s): s is Service => s != null)
  })

  /** 当前选中服务的权限列表 */
  const currentServicePermissions = computed<Permission[]>(() =>
    servicePermissions.value.get(activeServiceCode.value) || []
  )

  /** 当前选中服务的权限按 module 分组 */
  const currentPermGroups = computed<PermissionModuleGroup[]>(() => {
    const perms = currentServicePermissions.value
    const groupMap = new Map<string, Permission[]>()
    for (const p of perms) {
      const mod = p.module || '默认'
      if (!groupMap.has(mod)) groupMap.set(mod, [])
      groupMap.get(mod)!.push(p)
    }
    return [...groupMap.entries()].map(([module, permissions]) => ({ module, permissions }))
  })

  /** 是否有未保存的 API 变更 */
  const hasChanges = computed(() => {
    if (boundPermissionIds.value.size !== originalBoundIds.value.size) return true
    for (const id of boundPermissionIds.value) {
      if (!originalBoundIds.value.has(id)) return true
    }
    return false
  })

  /** 未绑定的应用列表（➕新增应用用） */
  const unbindApps = computed<AppVO[]>(() => {
    const bound = new Set(appTabs.value.map(t => t.appKey))
    return allApps.value.filter(a => !bound.has(a.appKey))
  })

  /** 当前应用可新增的服务（不在该应用已绑定列表中的服务） */
  const unbindServicesForApp = computed<Service[]>(() => {
    const tab = currentAppTab.value
    if (!tab) return []
    const bound = new Set(tab.serviceCodes)
    return allServices.value.filter(s => !bound.has(s.serviceCode))
  })

  // === 方法 ===

  /**
   * 初始化加载
   * 并行请求5个接口，构建应用 Tabs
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

      if (roleRes.data) {
        roleInfo.roleName = roleRes.data.roleName
        roleInfo.roleKey = roleRes.data.roleKey
      }

      const ids = permIdsRes.data || []
      boundPermissionIds.value = new Set(ids)
      originalBoundIds.value = new Set(ids)

      allApps.value = appsRes.data || []
      allServices.value = (servicesRes.data || []).sort((a, b) =>
        (a.serviceName || '').localeCompare(b.serviceName || '')
      )

      // 从已绑定 appKeys 构建 Tabs
      const boundKeys: string[] = appKeysRes.data || []
      appTabs.value = boundKeys
        .map(appKey => {
          const app = allApps.value.find(a => a.appKey === appKey)
          if (!app) return null
          return {
            appKey,
            appName: app.appName || appKey,
            serviceCodes: [...(app.serviceCodes || [])],
          }
        })
        .filter((t): t is AppTabItem => t != null)
        .sort((a, b) => a.appName.localeCompare(b.appName))

      // 默认选中第一个应用 + 第一个服务
      if (appTabs.value.length > 0) {
        activeAppKey.value = appTabs.value[0].appKey
        await selectFirstService()
      }
    } catch (error) {
      console.error('加载数据失败:', error)
      window.$message?.error('加载数据失败')
    } finally {
      loading.value = false
    }
  }

  /**
   * 选中当前应用的第一个服务（并懒加载其权限）
   */
  async function selectFirstService() {
    const tab = currentAppTab.value
    if (!tab || tab.serviceCodes.length === 0) {
      activeServiceCode.value = ''
      return
    }
    activeServiceCode.value = tab.serviceCodes[0]
    await loadServicePermissions(activeServiceCode.value)
  }

  /**
   * 懒加载某服务的权限列表
   */
  async function loadServicePermissions(serviceCode: string) {
    if (!serviceCode || servicePermLoaded.value.has(serviceCode)) return

    permLoading.value = true
    try {
      const { data } = await getPermissionsByServiceCode(serviceCode)
      const perms = (data || []).sort((a, b) => (a.sort || 0) - (b.sort || 0))
      servicePermissions.value.set(serviceCode, perms)
      servicePermLoaded.value.add(serviceCode)
    } catch (error) {
      console.error(`获取服务 ${serviceCode} 的权限列表失败:`, error)
      window.$message?.error('获取权限列表失败')
    } finally {
      permLoading.value = false
    }
  }

  /**
   * 切换应用 Tab：先保存 API 变更，再选中第一个服务
   */
  async function handleAppChange(appKey: string) {
    if (hasChanges.value) {
      const ok = await handleSave()
      if (!ok) return
    }
    activeAppKey.value = appKey
    await selectFirstService()
  }

  /**
   * 切换服务：先保存 API 变更，再加载目标服务权限
   */
  async function handleServiceChange(serviceCode: string) {
    if (hasChanges.value) {
      const ok = await handleSave()
      if (!ok) return
    }
    activeServiceCode.value = serviceCode
    await loadServicePermissions(serviceCode)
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
    boundPermissionIds.value = new Set(boundPermissionIds.value)
  }

  /**
   * 某 module 分组全选/取消全选
   */
  function handleGroupCheckAll(group: PermissionModuleGroup, checked: boolean) {
    const ids = group.permissions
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
   * 保存 API 权限（全量替换）
   * @returns 是否保存成功
   */
  async function handleSave(): Promise<boolean> {
    if (!roleId.value) {
      window.$message?.warning('缺少角色ID参数')
      return false
    }

    saveLoading.value = true
    try {
      await assignRolePermissions({
        roleId: roleId.value,
        permissionIds: [...boundPermissionIds.value],
      })
      originalBoundIds.value = new Set(boundPermissionIds.value)
      window.$message?.success('API权限保存成功')
      return true
    } catch (error) {
      console.error('保存失败:', error)
      window.$message?.error('保存失败')
      return false
    } finally {
      saveLoading.value = false
    }
  }

  /**
   * 新增应用绑定
   */
  async function handleAddApps(appKeys: string[]) {
    if (!roleId.value || appKeys.length === 0) return

    addAppLoading.value = true
    try {
      const current = appTabs.value.map(t => t.appKey)
      const merged = [...new Set([...current, ...appKeys])]
      await assignRoleApps({ roleId: roleId.value, appKeys: merged })

      // 构建新 Tab
      const newTabs: AppTabItem[] = appKeys
        .map(appKey => {
          const app = allApps.value.find(a => a.appKey === appKey)
          if (!app) return null
          return {
            appKey,
            appName: app.appName || appKey,
            serviceCodes: [...(app.serviceCodes || [])],
          }
        })
        .filter((t): t is AppTabItem => t != null)

      appTabs.value = [...appTabs.value, ...newTabs].sort((a, b) =>
        a.appName.localeCompare(b.appName)
      )

      // 自动选中新应用的第一个
      if (newTabs.length > 0) {
        activeAppKey.value = newTabs[0].appKey
        await selectFirstService()
      }

      window.$message?.success('应用绑定成功')
    } catch (error) {
      console.error('新增应用失败:', error)
      window.$message?.error('新增应用失败')
    } finally {
      addAppLoading.value = false
    }
  }

  /**
   * 解绑应用
   */
  async function handleRemoveApp(appKey: string) {
    if (!roleId.value) return

    const tab = appTabs.value.find(t => t.appKey === appKey)
    if (!tab) return

    try {
      // 从角色绑定中移除该应用
      const remaining = appTabs.value
        .filter(t => t.appKey !== appKey)
        .map(t => t.appKey)
      await assignRoleApps({ roleId: roleId.value, appKeys: remaining })

      // 清理该应用下所有服务的权限绑定（避免脏数据）
      for (const code of tab.serviceCodes) {
        const perms = servicePermissions.value.get(code)
        if (perms) {
          perms.forEach(p => {
            if (p.id != null) boundPermissionIds.value.delete(p.id)
          })
        }
      }
      boundPermissionIds.value = new Set(boundPermissionIds.value)

      // 刷新 Tabs
      appTabs.value = appTabs.value.filter(t => t.appKey !== appKey)

      // 调整选中
      if (activeAppKey.value === appKey) {
        if (appTabs.value.length > 0) {
          activeAppKey.value = appTabs.value[0].appKey
          await selectFirstService()
        } else {
          activeAppKey.value = ''
          activeServiceCode.value = ''
        }
      }

      window.$message?.success('应用解绑成功')
    } catch (error) {
      console.error('解绑应用失败:', error)
      window.$message?.error('解绑应用失败')
    }
  }

  /**
   * 给当前应用新增服务（调用 setAppServices）
   */
  async function handleAddServices(serviceCodes: string[]) {
    const tab = currentAppTab.value
    if (!tab || serviceCodes.length === 0) return

    addServiceLoading.value = true
    try {
      // 合并已有 + 新增，全量提交
      const merged = [...new Set([...tab.serviceCodes, ...serviceCodes])]
      await setAppServices(tab.appKey, merged)

      // 更新本地 Tab 数据
      tab.serviceCodes = merged

      // 自动选中第一个新增的服务
      activeServiceCode.value = serviceCodes[0]
      await loadServicePermissions(activeServiceCode.value)

      window.$message?.success('服务新增成功')
    } catch (error) {
      console.error('新增服务失败:', error)
      window.$message?.error('新增服务失败')
    } finally {
      addServiceLoading.value = false
    }
  }

  /**
   * 从当前应用移除服务（调用 setAppServices）
   */
  async function handleRemoveService(serviceCode: string) {
    const tab = currentAppTab.value
    if (!tab) return

    try {
      // 移除该服务
      const remaining = tab.serviceCodes.filter(c => c !== serviceCode)
      await setAppServices(tab.appKey, remaining)

      // 清理该服务的权限绑定（避免脏数据）
      const perms = servicePermissions.value.get(serviceCode)
      if (perms) {
        perms.forEach(p => {
          if (p.id != null) boundPermissionIds.value.delete(p.id)
        })
        boundPermissionIds.value = new Set(boundPermissionIds.value)
      }

      // 更新本地 Tab 数据
      tab.serviceCodes = remaining

      // 调整选中服务
      if (activeServiceCode.value === serviceCode) {
        if (remaining.length > 0) {
          activeServiceCode.value = remaining[0]
          await loadServicePermissions(activeServiceCode.value)
        } else {
          activeServiceCode.value = ''
        }
      }

      window.$message?.success('服务移除成功')
    } catch (error) {
      console.error('移除服务失败:', error)
      window.$message?.error('移除服务失败')
    }
  }

  /**
   * 返回：有未保存变更先保存，保存失败则阻止跳转
   */
  async function handleBack() {
    if (hasChanges.value) {
      const ok = await handleSave()
      if (!ok) {
        window.$message?.warning('保存失败，请重试后再离开')
        return
      }
    }
    router.push(buildBaseAppPath('/system/role'))
  }

  return {
    // 状态
    roleInfo,
    appTabs,
    activeAppKey,
    activeServiceCode,
    boundPermissionIds,
    loading,
    permLoading,
    saveLoading,
    addAppLoading,
    addServiceLoading,
    servicePermissions,
    // 计算属性
    currentAppTab,
    currentAppServices,
    currentServicePermissions,
    currentPermGroups,
    hasChanges,
    unbindApps,
    unbindServicesForApp,
    // 方法
    loadData,
    loadServicePermissions,
    handleAppChange,
    handleServiceChange,
    handlePermissionCheck,
    handleGroupCheckAll,
    handleSave,
    handleAddApps,
    handleRemoveApp,
    handleAddServices,
    handleRemoveService,
    handleBack,
  }
}
