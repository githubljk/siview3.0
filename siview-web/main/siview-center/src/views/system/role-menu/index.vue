<template>
  <div class="role-menu-container">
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
            {{ roleInfo.roleName }} - 菜单权限（已绑定应用）
          </NText>
          <NTag v-if="roleInfo.roleKey" type="info" size="small">
            {{ roleInfo.roleKey }}
          </NTag>
        </NSpace>
        <NSpace :size="16">
          <NButton type="primary" :loading="saveLoading" @click="handleSave">
            保存
          </NButton>
        </NSpace>
      </NSpace>
    </NCard>

    <!-- 搜索区域 -->
    <NCard class="toolbar-card">
      <NSpace align="center" justify="space-between">
        <NSpace :size="16">
          <NCheckbox
            :checked="checkAll"
            :indeterminate="indeterminate"
            @update:checked="handleCheckAll"
          >
            全选当前应用菜单
          </NCheckbox>
          <NDivider vertical />
          <NButton text size="small" @click="expandAll">展开全部</NButton>
          <NButton text size="small" @click="collapseAll">折叠全部</NButton>
        </NSpace>
        <NSpace>
          <NText depth="3">
            已选择 {{ checkedAppKeys.length }} 个应用，{{ checkedMenuIds.length }} 个菜单
          </NText>
        </NSpace>
      </NSpace>
    </NCard>

    <!-- 应用-菜单树 -->
    <NCard class="tree-card">
      <NSpin :show="loading">
        <div class="tree-content">
          <!-- 使用 Tabs 平铺应用列表 -->
          <NTabs
            v-if="appMenuTree.length > 0"
            v-model:value="activeAppKey"
            type="card"
            @update:value="handleTabChange"
          >
            <NTabPane
              v-for="app in appMenuTree"
              :key="app.appKey"
              :name="app.appKey"
              :tab="renderAppTab(app)"
            >
              <!-- 应用操作栏 -->
              <div class="app-toolbar">
                <NCheckbox
                  :checked="checkedAppKeys.includes(app.appKey)"
                  :indeterminate="isAppIndeterminate(app.appKey)"
                  @update:checked="(checked: boolean) => handleAppCheckboxChange(app.appKey, checked)"
                >
                  全选 {{ app.appName }} 的所有菜单
                </NCheckbox>
              </div>

              <!-- 菜单树 -->
              <NSpin :show="appLoading" class="menu-tree-wrapper">
                <NTree
                  :data="app.menuTree"
                  :checked-keys="getAppCheckedMenuIds(app.appKey)"
                  :expanded-keys="getAppExpandedKeys(app.appKey)"
                  checkable
                  block-line
                  key-field="id"
                  label-field="menuName"
                  children-field="children"
                  @update:checked-keys="(keys: number[]) => handleMenuCheckChange(app.appKey, keys)"
                  @update:expanded-keys="(keys: number[]) => handleMenuExpandChange(app.appKey, keys)"
                  class="menu-tree"
                />
              </NSpin>
            </NTabPane>
          </NTabs>

          <NEmpty v-if="appMenuTree.length === 0 && !loading" description="该角色尚未绑定任何应用，请先在角色管理页面分配应用权限" />
        </div>
      </NSpin>
    </NCard>
  </div>
</template>

<script setup lang="ts">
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
  NTree,
  NSpin,
  NTabs,
  NTabPane,
} from 'naive-ui'
import { ArrowLeftOutlined, AppstoreOutlined } from '@vicons/antd'
import { computed, ref, reactive, onMounted, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getAppList } from '@/api/system/app'
import { getMenusByAppKey } from '@/api/system/menu'
import { getRoleMenuIds, assignRoleMenus } from '@/api/system/role-menu'
import { buildBaseAppPath } from '@/utils/router-helper'
import { getRoleAppKeys } from '@/api/system/role-app'
import { getRoleDetail } from '@/api/system/role'
import type { AppVO } from '/#/type/system/app'
import type { MenuTree } from '/#/type/system/menu'
import type { Role } from '/#/type/system/role'

interface AppMenuTreeNode {
  appKey: string
  appName: string
  menuTree: MenuTree[]
}

const router = useRouter()
const route = useRoute()

const roleId = computed(() => Number(route.query.roleId))
const roleInfo = reactive<Partial<Role>>({
  roleName: '',
  roleKey: '',
})

const loading = ref(false)
const saveLoading = ref(false)
const appLoading = ref(false)
const appMenuTree = ref<AppMenuTreeNode[]>([])
const allAppKeys = ref<string[]>([])
const allMenuIds = ref<number[]>([])

// 当前激活的 tab
const activeAppKey = ref<string>('')

// 选中状态
const checkedAppKeys = ref<string[]>([])
const checkedMenuIds = ref<number[]>([])
const expandedMenuKeys = ref<Map<string, number[]>>(new Map())

// 应用菜单ID映射
const appMenuIdMap = ref<Map<string, number[]>>(new Map())

// 已加载的应用菜单缓存（懒加载）
const loadedAppMenuCache = ref<Map<string, { menuTree: MenuTree[], menuIds: number[] }>>(new Map())

const checkAll = computed(() => {
  return allMenuIds.value.length > 0 && checkedMenuIds.value.length === allMenuIds.value.length
})

const indeterminate = computed(() => {
  return checkedMenuIds.value.length > 0 && checkedMenuIds.value.length < allMenuIds.value.length
})

// 渲染 Tab 标签（显示应用名称）
function renderAppTab(app: AppMenuTreeNode) {
  return h('div', { class: 'app-tab-label' }, [
    h(NIcon, { size: 16, style: { marginRight: '4px' } }, () => h(AppstoreOutlined)),
    h('span', app.appName),
  ])
}

// 判断应用是否处于半选状态
function isAppIndeterminate(appKey: string): boolean {
  const appMenuIds = appMenuIdMap.value.get(appKey) || []
  const checkedAppMenuIds = checkedMenuIds.value.filter(id => appMenuIds.includes(id))
  return checkedAppMenuIds.length > 0 && checkedAppMenuIds.length < appMenuIds.length
}

// 获取应用下已选中的菜单ID
function getAppCheckedMenuIds(appKey: string): number[] {
  const appMenuIds = appMenuIdMap.value.get(appKey) || []
  return checkedMenuIds.value.filter(id => appMenuIds.includes(id))
}

// 获取应用下展开的菜单ID
function getAppExpandedKeys(appKey: string): number[] {
  return expandedMenuKeys.value.get(appKey) || []
}

// 获取菜单树中所有菜单ID
function getAllMenuIdsFromTree(menus: MenuTree[]): number[] {
  const ids: number[] = []
  menus.forEach(menu => {
    if (menu.id) ids.push(menu.id)
    if (menu.children && menu.children.length > 0) {
      ids.push(...getAllMenuIdsFromTree(menu.children))
    }
  })
  return ids
}

// 获取菜单树中需要展开的节点ID（有子节点的）
function getExpandIdsFromTree(menus: MenuTree[]): number[] {
  const ids: number[] = []
  menus.forEach(menu => {
    if (menu.children && menu.children.length > 0) {
      ids.push(menu.id!)
      ids.push(...getExpandIdsFromTree(menu.children))
    }
  })
  return ids
}

/**
 * 懒加载单个应用的菜单列表
 * @param appKey 应用标识
 * @returns 菜单树和菜单ID列表，失败返回 null
 */
async function loadAppMenus(appKey: string): Promise<{ menuTree: MenuTree[], menuIds: number[] } | null> {
  // 检查缓存，已加载直接返回缓存数据
  const cached = loadedAppMenuCache.value.get(appKey)
  if (cached) {
    return cached
  }

  appLoading.value = true
  try {
    const { data: menus } = await getMenusByAppKey(appKey as any)
    const menuList = menus || []
    const menuTree = buildMenuTree(menuList)
    const menuIds = getAllMenuIdsFromTree(menuTree)

    // 缓存加载结果
    const result = { menuTree, menuIds }
    loadedAppMenuCache.value.set(appKey, result)

    // 更新 appMenuIdMap
    appMenuIdMap.value.set(appKey, menuIds)

    // 更新 allMenuIds
    allMenuIds.value = [...allMenuIds.value, ...menuIds]

    return result
  } catch (error) {
    console.error(`获取应用 ${appKey} 的菜单失败:`, error)
    window.$message?.error(`获取应用 ${appKey} 的菜单失败`)
    return null
  } finally {
    appLoading.value = false
  }
}

// 构建菜单树结构
function buildMenuTree(menus: any[]): MenuTree[] {
  const menuMap = new Map<number, MenuTree>()
  const rootMenus: MenuTree[] = []

  // 先创建所有节点
  menus.forEach(menu => {
    menuMap.set(menu.id, {
      id: menu.id,
      menuName: menu.menuName,
      parentId: menu.parentId,
      path: menu.path,
      component: menu.component,
      menuType: menu.menuType,
      visible: menu.visible,
      perms: menu.perms,
      icon: menu.icon,
      appKey: menu.appKey,
      sort: menu.sort,
      status: menu.status ?? 0,
      children: [],
    })
  })

  // 建立父子关系
  menus.forEach(menu => {
    const node = menuMap.get(menu.id)
    if (node) {
      if (menu.parentId === 0 || !menuMap.has(menu.parentId)) {
        rootMenus.push(node)
      } else {
        const parent = menuMap.get(menu.parentId)
        if (parent) {
          parent.children = parent.children || []
          parent.children.push(node)
        }
      }
    }
  })

  // 按sort排序
  const sortMenus = (menus: MenuTree[]) => {
    menus.sort((a, b) => (a.sort || 0) - (b.sort || 0))
    menus.forEach(menu => {
      if (menu.children && menu.children.length > 0) {
        sortMenus(menu.children)
      }
    })
  }
  sortMenus(rootMenus)

  return rootMenus
}

// 处理 Tab 切换（懒加载菜单）
async function handleTabChange(appKey: string) {
  // 检查是否已加载菜单
  if (!loadedAppMenuCache.value.has(appKey)) {
    const result = await loadAppMenus(appKey)
    if (!result) return

    // 更新应用树的菜单数据
    const appNode = appMenuTree.value.find(app => app.appKey === appKey)
    if (appNode) {
      appNode.menuTree = result.menuTree

      // 自动展开菜单树
      const expandIds = getExpandIdsFromTree(result.menuTree)
      expandedMenuKeys.value.set(appKey, expandIds)
    }
  }
}

async function loadData() {
  if (!roleId.value) {
    window.$message?.warning('缺少角色ID参数')
    handleBack()
    return
  }

  loading.value = true
  try {
    // 加载角色信息
    const { data: role } = await getRoleDetail(roleId.value)
    if (role) {
      roleInfo.roleName = role.roleName
      roleInfo.roleKey = role.roleKey
    }

    // 1. 获取角色已绑定的应用列表
    const { data: assignedAppKeys } = await getRoleAppKeys(roleId.value)
    const roleAppKeys: string[] = assignedAppKeys || []

    // 2. 获取角色已绑定的菜单（用于回显勾选状态）
    const { data: assignedMenuIds } = await getRoleMenuIds(roleId.value)
    checkedMenuIds.value = assignedMenuIds || []

    // 3. 如果角色没有绑定任何应用，显示空状态
    if (roleAppKeys.length === 0) {
      appMenuTree.value = []
      allAppKeys.value = []
      checkedAppKeys.value = []
      return
    }

    // 4. 获取应用详情列表（用于显示应用名称）
    const { data: apps } = await getAppList()
    const appList: AppVO[] = apps || []

    // 5. 只构建已绑定应用的树结构（菜单树初始为空，懒加载）
    const treeData: AppMenuTreeNode[] = []
    const allKeys: string[] = []

    for (const appKey of roleAppKeys) {
      // 查找对应的应用详情
      const appInfo = appList.find(app => app.appKey === appKey)
      if (!appInfo) continue

      allKeys.push(appKey)

      // 菜单树初始为空，用户点击 tab 时懒加载
      treeData.push({
        appKey: appKey,
        appName: appInfo.appName || appKey,
        menuTree: [], // 懒加载，初始为空
      })

      // 初始化空菜单ID映射
      appMenuIdMap.value.set(appKey, [])
    }

    // 按应用名称排序
    treeData.sort((a, b) => a.appName.localeCompare(b.appName))

    appMenuTree.value = treeData
    allAppKeys.value = allKeys

    // 角色已绑定的应用，默认全部勾选
    checkedAppKeys.value = roleAppKeys

    // 设置第一个应用为默认激活 tab，并加载其菜单
    if (treeData.length > 0) {
      activeAppKey.value = treeData[0].appKey
      // 自动加载第一个应用的菜单
      const result = await loadAppMenus(treeData[0].appKey)
      if (result) {
        treeData[0].menuTree = result.menuTree
        const expandIds = getExpandIdsFromTree(result.menuTree)
        expandedMenuKeys.value.set(treeData[0].appKey, expandIds)
      }
    }
  } catch (error) {
    console.error('加载数据失败:', error)
    window.$message?.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

// 处理应用复选框点击（全选/取消全选该应用菜单）
async function handleAppCheckboxChange(appKey: string, checked: boolean) {
  if (checked) {
    // 勾选：全选该应用下所有菜单
    // 先确保菜单已加载
    if (!loadedAppMenuCache.value.has(appKey)) {
      const result = await loadAppMenus(appKey)
      if (!result) {
        // 加载失败，不勾选
        return
      }
      // 更新应用树的菜单数据
      const appNode = appMenuTree.value.find(app => app.appKey === appKey)
      if (appNode) {
        appNode.menuTree = result.menuTree
      }
    }

    // 添加应用到选中列表
    if (!checkedAppKeys.value.includes(appKey)) {
      checkedAppKeys.value.push(appKey)
    }

    // 全选该应用下所有菜单
    const appMenuIds = appMenuIdMap.value.get(appKey) || []
    checkedMenuIds.value = [...checkedMenuIds.value, ...appMenuIds]
  } else {
    // 取消勾选：移除该应用下所有菜单的选中
    const index = checkedAppKeys.value.indexOf(appKey)
    if (index > -1) {
      checkedAppKeys.value.splice(index, 1)
    }
    const appMenuIds = appMenuIdMap.value.get(appKey) || []
    checkedMenuIds.value = checkedMenuIds.value.filter(id => !appMenuIds.includes(id))
  }
}

// 递归获取节点所有子节点ID
function getAllChildIds(nodes: MenuTree[], targetId: number): number[] {
  for (const node of nodes) {
    if (node.id === targetId) {
      const ids: number[] = []
      const collect = (list: MenuTree[]) => {
        list.forEach(child => {
          if (child.id) ids.push(child.id)
          if (child.children?.length) collect(child.children)
        })
      }
      if (node.children?.length) collect(node.children)
      return ids
    }
    if (node.children?.length) {
      const found = getAllChildIds(node.children, targetId)
      if (found.length) return found
    }
  }
  return []
}

// 处理菜单选中变化
function handleMenuCheckChange(appKey: string, keys: number[]) {
  const appMenuIds = appMenuIdMap.value.get(appKey) || []
  const appNode = appMenuTree.value.find(app => app.appKey === appKey)

  // 手动处理级联：对比新旧选中，补全子节点
  const oldAppChecked = checkedMenuIds.value.filter(id => appMenuIds.includes(id))
  const newSet = new Set(keys)
  const oldSet = new Set(oldAppChecked)

  // 新勾选的节点：需要补全其所有子节点
  const checkedKeys = new Set(keys)
  for (const key of newSet) {
    if (!oldSet.has(key) && appNode) {
      const childIds = getAllChildIds(appNode.menuTree, key)
      childIds.forEach(id => checkedKeys.add(id))
    }
  }
  // 取消勾选的节点：需要移除其本身和所有子节点
  for (const key of oldSet) {
    if (!newSet.has(key) && appNode) {
      checkedKeys.delete(key)
      const childIds = getAllChildIds(appNode.menuTree, key)
      childIds.forEach(id => checkedKeys.delete(id))
    }
  }

  const finalKeys = [...checkedKeys]

  // 先移除该应用下所有菜单的选中
  checkedMenuIds.value = checkedMenuIds.value.filter(id => !appMenuIds.includes(id))

  // 再添加新选中的菜单
  checkedMenuIds.value = [...checkedMenuIds.value, ...finalKeys]

  // 更新应用选中状态
  const allChecked = finalKeys.length === appMenuIds.length && appMenuIds.length > 0
  const someChecked = finalKeys.length > 0

  const appIndex = checkedAppKeys.value.indexOf(appKey)
  if (allChecked) {
    // 全部选中，添加应用到选中列表
    if (appIndex === -1) {
      checkedAppKeys.value.push(appKey)
    }
  } else if (!someChecked) {
    // 全部取消，移除应用从选中列表
    if (appIndex > -1) {
      checkedAppKeys.value.splice(appIndex, 1)
    }
  } else {
    // 部分选中，应用保持半选状态（不在选中列表）
    if (appIndex > -1) {
      checkedAppKeys.value.splice(appIndex, 1)
    }
  }
}

// 处理菜单展开变化
function handleMenuExpandChange(appKey: string, keys: number[]) {
  expandedMenuKeys.value.set(appKey, keys)
}

function handleCheckAll(checked: boolean) {
  if (checked) {
    checkedAppKeys.value = [...allAppKeys.value]
    checkedMenuIds.value = [...allMenuIds.value]
  } else {
    checkedAppKeys.value = []
    checkedMenuIds.value = []
  }
}

async function expandAll() {
  // 确保所有应用的菜单都已加载
  for (const app of appMenuTree.value) {
    if (!loadedAppMenuCache.value.has(app.appKey)) {
      const result = await loadAppMenus(app.appKey)
      if (result) {
        app.menuTree = result.menuTree
      }
    }
  }

  // 展开所有应用的菜单树
  const expandedMap = new Map<string, number[]>()
  appMenuTree.value.forEach(app => {
    const expandIds = getExpandIdsFromTree(app.menuTree)
    expandedMap.set(app.appKey, expandIds)
  })
  expandedMenuKeys.value = expandedMap
}

function collapseAll() {
  expandedMenuKeys.value = new Map()
}

// 保存（只绑定菜单，不绑定应用）
async function handleSave() {
  if (!roleId.value) {
    window.$message?.warning('缺少角色ID参数')
    return
  }

  saveLoading.value = true
  try {
    // 只绑定角色与菜单的关系
    await assignRoleMenus({
      roleId: roleId.value,
      menuIds: checkedMenuIds.value,
    })

    window.$message?.success('菜单权限分配成功')
    handleBack()
  } catch (error) {
    console.error('保存失败:', error)
    window.$message?.error('菜单权限分配失败')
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
.role-menu-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.header-card,
.toolbar-card,
.tree-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.tree-content {
  padding: 16px;
  max-height: calc(100vh - 280px);
  overflow: auto;
}

.app-tab-label {
  display: flex;
  align-items: center;
  padding: 4px 0;
}

.app-toolbar {
  padding: 12px 16px;
  background: rgba(var(--primary-color-rgb), 0.05);
  border-radius: 6px;
  margin-bottom: 12px;
}

.menu-tree-wrapper {
  padding: 12px 16px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  min-height: 200px;
}

.menu-tree {
  background: transparent;
}
</style>