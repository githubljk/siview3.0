---
name: menu-management-by-app
description: 菜单管理按应用划分的设计方案
type: project
---

# 菜单管理按应用划分设计文档

**日期**: 2026-05-14

## 背景

当前菜单管理页面展示所有菜单，未按应用进行划分。需要改造为按应用分组管理，每个应用有独立的菜单树，实现应用级别的菜单增删改查。

## 需求

1. 菜单管理页面采用Tab标签页布局，按应用分组显示菜单
2. 每个应用拥有独立的菜单树结构
3. 所有菜单按appKey分组，无appKey的菜单显示在「未分类」Tab
4. 新增菜单时自动关联当前选中应用
5. 遵循项目规范：避免硬编码，使用枚举和全局常量

## 设计方案

### UI架构

```
┌─────────────────────────────────────────────────────────────────┐
│  工具栏: 搜索框 | 菜单类型筛选 | 状态筛选 | 新增菜单 | 展开/折叠    │
├─────────────────────────────────────────────────────────────────┤
│  [应用A] [应用B] [应用C] ... [未分类] ← Tab标签页                  │
├─────────────────────────────────────────────────────────────────┤
│  菜单树形表格 (当前选中应用的菜单)                                  │
│  ├── 目录                                                          │
│  │   ├── 菜单                                                      │
│  │   │   └── 按钮                                                  │
│  └── ...                                                           │
└─────────────────────────────────────────────────────────────────┘
```

### 数据流

1. 页面加载调用 `getAppList()` 获取应用列表生成Tab
2. 默认选中第一个应用Tab
3. Tab切换时调用 `getMenusByAppKey(appKey)` 获取菜单
4. 新增/编辑时表单携带当前应用的 `appKey`
5. 「未分类」Tab查询 `appKey === null` 的菜单

### 文件改动清单

| 文件 | 改动说明 |
|------|----------|
| `src/api/system/menu.ts` | 确认并完善 `getMenusByAppKey` 函数 |
| `src/views/system/menu/index.vue` | 重构为Tab布局，按应用筛选 |
| `src/views/system/menu/MenuFormModal.vue` | 自动填充appKey，上级菜单限制同应用 |
| `src/enums/system/menu-enums.ts` | 新增常量定义 |

## 详细实现

### 1. 常量定义

**文件**: `src/enums/system/menu-enums.ts`

```typescript
// 新增常量
/** 未分类菜单Tab名称 */
export const UNCLASSIFIED_MENU_LABEL = '未分类'

/** Tab数据结构类型 */
export interface MenuAppTab {
  /** appKey，null表示未分类 */
  key: string | null
  /** 显示名称 */
  label: string
}
```

### 2. API调整

**文件**: `src/api/system/menu.ts`

现有 `getMenusByAppKey` 函数已满足需求，确认其支持 `appKey: null` 查询未分类菜单。

```typescript
// 现有函数（确认无需修改）
export function getMenusByAppKey(appKey: AppKeyEnum | string | null) {
  return http.request<Partial<Menu>[]>({
    url: `/siview/platform/system/menu/list`,
    method: 'POST',
    data: { appKey },
  })
}
```

### 3. 菜单管理主页面重构

**文件**: `src/views/system/menu/index.vue`

**改动要点**:

1. 引入 `NTabs` 组件实现Tab布局
2. 新增 `loadAppList()` 加载应用列表
3. 新增 `currentAppKey` 状态记录当前选中应用
4. `loadData()` 函数根据 `currentAppKey` 筛选菜单
5. 新增菜单时传递当前 `appKey` 到 `MenuFormModal`
6. Tab切换触发菜单数据重新加载

**关键代码结构**:

```vue
<template>
  <div class="menu-list-container">
    <NCard class="toolbar-card">
      <!-- 工具栏 -->
    </NCard>

    <NCard class="tab-card">
      <NTabs v-model:value="currentAppKey" type="line" @update:value="handleTabChange">
        <NTabPane v-for="tab in appTabs" :key="tab.key" :name="tab.key" :tab="tab.label">
          <NDataTable ... />
        </NTabPane>
      </NTabs>
    </NCard>

    <MenuFormModal v-model:visible="showModal" :mode="..." :app-key="currentAppKey" ... />
  </div>
</template>
```

**状态定义**:

```typescript
const appTabs = ref<MenuAppTab[]>([])
const currentAppKey = ref<string | null>(null)
const loadingApps = ref(false)

// 构建Tab列表
async function loadAppList() {
  loadingApps.value = true
  try {
    const { data } = await getAppList()
    if (data) {
      appTabs.value = data.map(app => ({ key: app.appKey, label: app.appName }))
      // 添加未分类Tab
      appTabs.value.push({ key: null, label: UNCLASSIFIED_MENU_LABEL })
      // 默认选中第一个
      currentAppKey.value = appTabs.value[0]?.key
      loadData()
    }
  } catch (error) {
    // 错误处理
  } finally {
    loadingApps.value = false
  }
}

// Tab切换处理
function handleTabChange(appKey: string | null) {
  currentAppKey.value = appKey
  loadData()
}

// 加载菜单数据
async function loadData() {
  loading.value = true
  try {
    const { data } = await getMenusByAppKey(currentAppKey.value)
    tableData.value = data || []
  } catch (error) {
    // 错误处理
  } finally {
    loading.value = false
  }
}
```

### 4. 菜单表单弹窗修改

**文件**: `src/views/system/menu/MenuFormModal.vue`

**改动要点**:

1. 新增 `appKey` prop接收当前应用标识
2. 新增模式下自动填充 `appKey` 到表单
3. 上级菜单选择只显示同应用下的菜单
4. `appKey` 字段在新增模式下不可编辑（自动填充）

**关键改动**:

```vue
<script setup lang="ts">
interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: Menu
  appKey?: string | null  // 新增：当前应用标识
}

const props = defineProps<Props>()

// 新增时自动填充appKey
async function loadMenuData() {
  if (props.mode === 'edit' && props.initialData?.id) {
    // 编辑模式：加载菜单详情
  } else {
    resetForm()
    // 新增时自动填充appKey
    if (props.appKey) {
      formValue.appKey = props.appKey as AppKeyEnum
    }
    // ...处理parentId
  }
}

// 上级菜单只加载同应用下的菜单
async function loadParentMenus() {
  try {
    const { data } = await getMenusByAppKey(props.appKey)
    // 构建上级菜单选项...
  } catch (error) {
    // 错误处理
  }
}
</script>
```

### 5. 类型更新

**文件**: `typings/type/system/menu.ts`

确认 `Menu` 类型已包含 `appKey` 字段，无需修改。

## 错误处理

| 场景 | 处理方式 |
|------|----------|
| 应用列表加载失败 | 显示空Tab列表，弹出错误提示，表格显示空 |
| 菜单列表加载失败 | 显示空表格，弹出错误提示 |
| 删除有子菜单 | 阻止删除，提示"请先删除子菜单" |
| Tab切换加载中 | 显示loading状态，禁用操作按钮 |

## 验收标准

1. 页面显示Tab标签页，每个Tab对应一个应用
2. Tab切换后表格显示对应应用的菜单
3. 新增菜单自动关联当前应用
4. 上级菜单只显示同应用下的菜单
5. 无appKey的菜单显示在「未分类」Tab
6. 无硬编码，常量统一管理在枚举文件

## 实现优先级

1. 常量定义 → 2. 主页面Tab布局 → 3. 数据加载逻辑 → 4. 表单弹窗修改 → 5. 测试验证