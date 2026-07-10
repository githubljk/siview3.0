# 切换分支卡片按钮 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在 `AppCardLayout` 顶部栏右侧新增「切换分支卡片」按钮,默认显示全部主分支(含基座 `siview-base`),点击切换为普通分支,再点切回。

**Architecture:** 新增 Pinia store `appCard` 持有 `branchFilterMode` 状态,顶部栏按钮组件调用 `toggleBranchFilter()`,`app-card/index.vue` 的 `cardList` computed 读 store 按分支类型过滤。基座应用不再被跳过,与子应用分支一同参与过滤展示;点击行为不变(子应用 `loadOnClick`,基座应用 `loadOnClick` 仍 return)。

**Tech Stack:** Vue 3 (setup script) + Pinia + Naive UI (`NButton`/`NIcon`/`NTooltip`) + `@vicons/ionicons5`

## Global Constraints

- 不硬编码:分支过滤模式用枚举 `BranchFilterModeEnum`,基座 appKey 用 `AppKeyEnum.SIVIEW_BASE`
- 枚举统一放 `src/enums/`,store 统一放 `src/store/modules/`,布局组件放 `src/layout/components/`
- 已有模块可修改完善;不重复定义(若已有 store/hooks 能用则复用)
- 代码注释中文,删除多余注释
- 不主动执行 `git commit`(用户偏好)
- 按项目已有 store 模式定义(参考 `microApp.ts`、`lockscreen.ts`):`defineStore` + `useXxxStoreWithOut` 外部入口

---

## File Structure

| 文件 | 操作 | 职责 |
|------|------|------|
| `src/enums/app/app-branch.ts` | 修改(追加) | 新增 `BranchFilterModeEnum` |
| `src/store/modules/appCard.ts` | 新建 | appCard store,持有分支过滤模式 |
| `src/store/index.ts` | 修改 | 导出新 store |
| `src/layout/components/BranchSwitchButton/index.vue` | 新建 | 切换按钮组件 |
| `src/layout/AppCardLayout.vue` | 修改 | 顶部栏接入按钮 |
| `src/views/app-card/index.vue` | 修改 | 读 store 过滤分支;去掉基座跳过 |

---

### Task 1: 新增 BranchFilterModeEnum 枚举

**Files:**
- Modify: `src/enums/app/app-branch.ts`(末尾追加)

**Interfaces:**
- Produces: `BranchFilterModeEnum` 枚举值 `'main'` / `'normal'`,后续 store 与卡片视图使用

- [ ] **Step 1: 追加枚举定义**

在 `src/enums/app/app-branch.ts` 末尾追加:

```ts
/** 应用卡片分支过滤模式 */
export enum BranchFilterModeEnum {
  /** 主分支 */
  MAIN = 'main',
  /** 普通分支 */
  NORMAL = 'normal',
}
```

- [ ] **Step 2: 验证枚举导出**

运行:
```bash
cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx tsc --noEmit src/enums/app/app-branch.ts 2>&1 | head -20
```
预期: 无错误输出(或仅与本次改动无关的类型错误)。同时 `BranchFilterModeEnum` 经 `src/enums/index.ts` 的 `export * from './app/app-branch'` 已对外暴露。

- [ ] **Step 3: 提交**

```bash
git add src/enums/app/app-branch.ts
git commit -m "feat: 新增 BranchFilterModeEnum 枚举用于应用卡片分支过滤"
```

(注:用户偏好自己执行 commit;此处仅为提示,实际由用户操作)

---

### Task 2: 新建 appCard store

**Files:**
- Create: `src/store/modules/appCard.ts`
- Modify: `src/store/index.ts`

**Interfaces:**
- Consumes: `BranchFilterModeEnum` from Task 1
- Produces:
  - `useAppCardStore()` / `useAppCardStoreWithOut()`
  - state: `branchFilterMode: BranchFilterModeEnum`(默认 `MAIN`)
  - getters: `getBranchFilterMode`, `isMainMode: boolean`
  - actions: `setBranchFilterMode(mode)`, `toggleBranchFilter()`

- [ ] **Step 1: 创建 store 文件**

新建 `src/store/modules/appCard.ts`,完整内容:

```ts
import { defineStore } from 'pinia'
import { store } from '@/store'
import { BranchFilterModeEnum } from '@/enums'

/** 应用卡片展示状态 */
export interface IAppCardState {
  /** 分支过滤模式:主分支 / 普通分支 */
  branchFilterMode: BranchFilterModeEnum
}

export const useAppCardStore = defineStore({
  id: 'app-card',
  state: (): IAppCardState => ({
    branchFilterMode: BranchFilterModeEnum.MAIN,
  }),
  getters: {
    getBranchFilterMode(): BranchFilterModeEnum {
      return this.branchFilterMode
    },
    /** 当前是否主分支模式 */
    isMainMode(): boolean {
      return this.branchFilterMode === BranchFilterModeEnum.MAIN
    },
  },
  actions: {
    setBranchFilterMode(mode: BranchFilterModeEnum) {
      this.branchFilterMode = mode
    },
    /** 主分支 ↔ 普通分支 切换 */
    toggleBranchFilter() {
      this.branchFilterMode =
        this.branchFilterMode === BranchFilterModeEnum.MAIN
          ? BranchFilterModeEnum.NORMAL
          : BranchFilterModeEnum.MAIN
    },
  },
})

/** 组合式外部入口(store 还未注入 app 时使用) */
export function useAppCardStoreWithOut() {
  return useAppCardStore(store)
}
```

- [ ] **Step 2: 在 store/index.ts 导出**

在 `src/store/index.ts` 找到现有导出块(第 15-21 行附近),在 `export * from './modules/lockscreen'` 之后新增一行:

```ts
export * from './modules/appCard'
```

- [ ] **Step 3: 类型检查**

运行:
```bash
cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx tsc --noEmit 2>&1 | grep -i "appCard" | head -20
```
预期: 无与 `appCard` 相关的错误。

---

### Task 3: 新建 BranchSwitchButton 组件

**Files:**
- Create: `src/layout/components/BranchSwitchButton/index.vue`

**Interfaces:**
- Consumes: `useAppCardStore` from Task 2
- Produces: 默认导出的 Vue 组件 `<BranchSwitchButton />`,无 props/slots

- [ ] **Step 1: 创建组件文件**

新建 `src/layout/components/BranchSwitchButton/index.vue`,完整内容:

```vue
<template>
  <NTooltip placement="bottom">
    <template #trigger>
      <NButton
        quaternary
        circle
        :type="isMainMode ? 'default' : 'primary'"
        @click="handleClick"
      >
        <template #icon>
          <NIcon size="20">
            <GitBranchOutline />
          </NIcon>
        </template>
      </NButton>
    </template>
    {{ tooltipText }}
  </NTooltip>
</template>

<script setup lang="ts">
/**
 * 切换分支卡片按钮
 *
 * 功能说明:
 * 1. 在应用卡片页顶部栏提供分支视图切换入口
 * 2. 主分支模式(默认)→ 点击切到普通分支;普通分支模式 → 点击切回主分支
 * 3. 普通分支模式时按钮高亮(primary),提示当前为非默认视图
 *
 * @component BranchSwitchButton
 */
import { computed } from 'vue'
import { NButton, NIcon, NTooltip } from 'naive-ui'
import { GitBranchOutline } from '@vicons/ionicons5'
import { useAppCardStore } from '@/store/modules/appCard'
import { BranchFilterModeEnum } from '@/enums'

const appCardStore = useAppCardStore()

/** 当前是否主分支模式 */
const isMainMode = computed(() => appCardStore.isMainMode)

/** tooltip 文案随模式变化 */
const tooltipText = computed(() =>
  isMainMode.value ? '切换到普通分支' : '切换到主分支'
)

/** 点击切换 */
function handleClick() {
  appCardStore.toggleBranchFilter()
}
</script>

<style scoped>
/* 按钮样式继承自 Naive UI,无需额外样式 */
</style>
```

- [ ] **Step 2: 类型检查**

运行:
```bash
cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx tsc --noEmit 2>&1 | grep -i "BranchSwitchButton" | head -20
```
预期: 无错误。

---

### Task 4: AppCardLayout 接入按钮

**Files:**
- Modify: `src/layout/AppCardLayout.vue`(模板 + script)

**Interfaces:**
- Consumes: `BranchSwitchButton` from Task 3

- [ ] **Step 1: 在顶部栏右侧插入按钮**

修改 `src/layout/AppCardLayout.vue` 模板中 `.sv-app-card-header-right` 块(约第 21-24 行)。

修改前:
```vue
      <!-- 系统管理入口 -->
      <div class="sv-app-card-header-right">
        <UserDropdown />
        <SystemManageButton v-if="asyncRouteStore.hasRawMenus" />
      </div>
```

修改后:
```vue
      <!-- 系统管理入口 -->
      <div class="sv-app-card-header-right">
        <BranchSwitchButton />
        <UserDropdown />
        <SystemManageButton v-if="asyncRouteStore.hasRawMenus" />
      </div>
```

- [ ] **Step 2: 在 script 中导入组件**

修改 `src/layout/AppCardLayout.vue` 的 `<script setup lang="ts">` 块,在现有 `import UserDropdown ...` 之后新增一行。

找到现有导入:
```ts
import SystemManageButton from './components/SystemManageButton/index.vue'
import UserDropdown from './components/UserDropdown/index.vue'
```

新增(保持字母序或按现有风格排列):
```ts
import BranchSwitchButton from './components/BranchSwitchButton/index.vue'
import SystemManageButton from './components/SystemManageButton/index.vue'
import UserDropdown from './components/UserDropdown/index.vue'
```

- [ ] **Step 3: 验证**

启动/刷新开发服务器,进入应用卡片页(`/siview-base/app-card`),确认:
1. 顶部栏右侧出现圆形分支图标按钮(在 UserDropdown 左侧)
2. 默认按钮不高亮(主分支模式)
3. hover 显示 tooltip "切换到普通分支"

---

### Task 5: 修改 app-card 视图过滤逻辑

**Files:**
- Modify: `src/views/app-card/index.vue`(`script setup` 中 `cardList` computed 及相关 import / `isBaseApp` 函数)

**Interfaces:**
- Consumes:
  - `useAppCardStore` from Task 2
  - `AppBranchTypeEnum` from `@/enums`(已导入 `AppBranchTypeEnum`,需确认)
- Produces: `cardList` 根据 `appCardStore.isMainMode` 过滤分支(含基座应用)

- [ ] **Step 1: 修改 imports**

在 `src/views/app-card/index.vue` 的 `<script setup lang="ts">` 块中:

1. 找到现有导入(约第 79-84 行):
```ts
import { useUserStore } from '@/store/modules/user'
import { useBranchPreview } from '@/hooks'
import { loadOnClick } from '@/plugins/micro-frontend/microAppService'
import { AppBranchTypeEnum } from '@/enums'
import { AppKeyEnum } from '@/enums'
```

2. 在 `import { useUserStore }` 后新增一行导入 store:
```ts
import { useUserStore } from '@/store/modules/user'
import { useAppCardStore } from '@/store/modules/appCard'
import { useBranchPreview } from '@/hooks'
import { loadOnClick } from '@/plugins/micro-frontend/microAppService'
import { AppBranchTypeEnum } from '@/enums'
import { AppKeyEnum } from '@/enums'
```

- [ ] **Step 2: 移除 isBaseApp 函数**

在 `src/views/app-card/index.vue` 中找到 `isBaseApp` 函数(约第 70-72 行):

```ts
/** 根据 appKey 判断是否为基座应用 */
function isBaseApp(appKey: string): boolean {
  return appKey === AppKeyEnum.SIVIEW_BASE
}
```

**删除整个函数**(包括注释和空行)。

- [ ] **Step 3: 移除未使用的 AppKeyEnum 导入**

Step 2 删除 `isBaseApp` 后,`AppKeyEnum` 在本文件不再被使用。

找到导入:
```ts
import { AppKeyEnum } from '@/enums'
```

检查:用 grep 确认 `AppKeyEnum` 在本文件无其他使用:

```bash
cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && grep -n "AppKeyEnum" src/views/app-card/index.vue
```

预期输出: 仅剩 `import { AppKeyEnum } from '@/enums'` 这一行。

将原本的 `import { AppBranchTypeEnum } from '@/enums'` 和 `import { AppKeyEnum } from '@/enums'` 两行合并为一行:

修改前:
```ts
import { AppBranchTypeEnum } from '@/enums'
import { AppKeyEnum } from '@/enums'
```

修改后:
```ts
import { AppBranchTypeEnum } from '@/enums'
```

- [ ] **Step 4: 修改 cardList computed**

在 `src/views/app-card/index.vue` 找到 `cardList` computed(约第 109-135 行)。

修改前:
```ts
const cardList = computed<CardItem[]>(() => {
  const apps = userStore.getUserApps || []
  const list: CardItem[] = []
  for (const app of apps) {
    // 过滤掉基座应用，不在卡片列表中展示
    if (isBaseApp(app.appKey)) continue
    const branches = (app.branches || []).filter(b => b.url)
    for (const branch of branches) {
      list.push({
        appKey: app.appKey,
        appName: app.appName,
        branchId: branch.branchKey,
        branchDbId: String(branch.id ?? ''),
        branchName: branch.branchName || branch.branchKey,
        isMain: branch.isMain ?? 0,
        url: branch.url!,
        framework: app.framework,
        language: app.language,
        description: app.description,
        updateTime: branch.updateTime || app.updateTime,
        createTime: branch.createTime || app.createTime,
      })
    }
  }
  return list
})
```

修改后:
```ts
const cardList = computed<CardItem[]>(() => {
  const apps = userStore.getUserApps || []
  // 主分支模式过滤 isMain===1,普通分支模式过滤 isMain===0;基座应用也参与过滤展示
  const targetIsMain = appCardStore.isMainMode
    ? AppBranchTypeEnum.MAIN
    : AppBranchTypeEnum.NORMAL
  const list: CardItem[] = []
  for (const app of apps) {
    const branches = (app.branches || []).filter(
      b => b.url && (b.isMain ?? 0) === targetIsMain
    )
    for (const branch of branches) {
      list.push({
        appKey: app.appKey,
        appName: app.appName,
        branchId: branch.branchKey,
        branchDbId: String(branch.id ?? ''),
        branchName: branch.branchName || branch.branchKey,
        isMain: branch.isMain ?? 0,
        url: branch.url!,
        framework: app.framework,
        language: app.language,
        description: app.description,
        updateTime: branch.updateTime || app.updateTime,
        createTime: branch.createTime || app.createTime,
      })
    }
  }
  return list
})
```

- [ ] **Step 5: 初始化 appCardStore 实例**

在 `src/views/app-card/index.vue` 找到 store/hook 初始化块(约第 96-98 行):

```ts
const userStore = useUserStore()
const { previewUrlMap, loadPreview, disposeAll } = useBranchPreview()
```

在 `const userStore = useUserStore()` 之后新增一行:

```ts
const userStore = useUserStore()
const appCardStore = useAppCardStore()
const { previewUrlMap, loadPreview, disposeAll } = useBranchPreview()
```

- [ ] **Step 6: 切换模式时加载新增卡片预览图**

在 `src/views/app-card/index.vue` 找到生命周期块(约 `onMounted` 之前)。新增 `watch` 监听 `appCardStore.isMainMode`,模式切换后对新增卡片加载预览图。

找到:
```ts
// ============================================
// 数据加载
// ============================================

async function loadApps(): Promise<void> {
```

在 `// 数据加载` 注释块**之前**新增:

```ts
// ============================================
// 模式切换:加载新增卡片预览图
// ============================================

watch(
  () => appCardStore.isMainMode,
  async () => {
    // 切换后新增的卡片(未在 loadApps 首次加载时缓存)需补拉预览图
    await Promise.all(
      cardList.value
        .filter(item => item.appKey && item.branchDbId)
        .map(item => loadPreview(item.appKey, item.branchDbId))
    )
  }
)
```

- [ ] **Step 7: 类型检查**

运行:
```bash
cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx tsc --noEmit 2>&1 | grep -i "app-card\|appCard" | head -20
```
预期: 无错误。

- [ ] **Step 8: 端到端验证**

启动开发服务器,进入应用卡片页,验证:

1. **默认主分支模式**:卡片列表仅显示 `isMain === 1` 的分支(含基座应用 `siview-base` 的主分支,若有)
2. **点击按钮**:卡片列表切换为 `isMain === 0` 的普通分支;按钮变为 primary 高亮;tooltip 变为 "切换到主分支"
3. **再次点击**:切回主分支模式,按钮恢复默认色
4. **基座应用卡片**:在两种模式下都按分支类型正确显示(若有分支)
5. **点击子应用卡片**:`loadOnClick` 正常加载(行为不变)
6. **点击基座应用卡片**:`loadOnClick` return,无响应(行为不变)
7. **轮播/自动播放/键盘导航**:切换模式后正常
8. **预览图**:切换后新出现的卡片预览图正常加载

---

## Self-Review

**Spec coverage:**
- ✅ 顶部栏右侧新增按钮 — Task 4
- ✅ 默认显示全部主分支 — Task 2 (默认 MAIN) + Task 5 (过滤 `isMain===1`)
- ✅ 点击切换显示普通分支 — Task 3 (按钮) + Task 2 (toggle) + Task 5 (过滤 `isMain===0`)
- ✅ 含基座应用 `siview-base` — Task 5 (删除 `isBaseApp` 跳过)
- ✅ 不硬编码,枚举与全局变量 — Task 1 (`BranchFilterModeEnum`) + 复用 `AppKeyEnum`/`AppBranchTypeEnum`
- ✅ store/hooks 分块定义 — Task 2 (新 store) + 复用现有 `useBranchPreview`
- ✅ 衔接模块引用关系 — Task 2 store 导出,Task 3/5 正确导入
- ✅ 切换模式后预览图加载 — Task 5 Step 6
- ✅ 卡片点击行为不变 — Task 5 未改动 `enterBranch`/`loadOnClick` 调用

**Placeholder scan:** 无 TBD/TODO,所有步骤含完整代码。

**Type consistency:**
- `BranchFilterModeEnum.MAIN/NORMAL` — Task 1 定义,Task 2 使用 ✓
- `useAppCardStore` / `useAppCardStoreWithOut` — Task 2 定义,Task 3/5 使用 `useAppCardStore` ✓
- `isMainMode` getter — Task 2 定义,Task 3/5 使用 ✓
- `toggleBranchFilter()` action — Task 2 定义,Task 3 使用 ✓
- `AppBranchTypeEnum.MAIN/NORMAL` — 已存在,Task 5 使用 ✓
