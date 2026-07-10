# 切换分支卡片按钮 - 设计文档

## 背景与目标

在基座应用 `AppCardLayout.vue` 页面顶部栏右侧增加「切换分支卡片」按钮。
默认显示当前用户应用列表的**全部主分支**(含基座应用 `siview-base`);点击切换后显示**其余分支**(普通分支,含基座应用本身)。

### 当前状态

- `AppCardLayout.vue` 顶部栏右侧:`UserDropdown` + `SystemManageButton`
- `app-card/index.vue` 卡片列表构建逻辑:
  - **跳过**基座应用 `siview-base`(`isBaseApp(app.appKey)`)
  - 展示所有分支(主分支 + 普通分支)
- `loadOnClick()`(`microAppService.ts:500`)对 `appKey === AppKeyEnum.SIVIEW_BASE` 直接 return

### 目标

1. 顶部栏新增「切换分支卡片」按钮
2. 按钮状态共享给卡片视图,用于过滤显示的分支
3. 基座应用 `siview-base` 也要在卡片列表中显示(原先被跳过)
4. 卡片点击行为保持不变(子应用调 `loadOnClick`,基座应用 `loadOnClick` 仍 return,显示但不响应导航)

## 范围与非目标

**范围**:
- 新增枚举、store、按钮组件
- 修改卡片视图过滤逻辑
- 修改布局接入按钮

**非目标**:
- 不修改 `loadOnClick` 对基座应用的处理(保持现状)
- 不修改卡片样式、轮播逻辑
- 不修改后端接口

## 架构设计

### 状态共享

按钮位于 `AppCardLayout.vue` 顶部栏,卡片列表在 `router-view` 渲染的 `app-card/index.vue`。两者非父子组件关系,需要跨组件共享状态。

采用 Pinia store 共享,符合项目"store/hooks 分块定义"约定(与 `theme.ts`、`lockscreen.ts` 等小 store 风格一致)。

### 模块划分

```
src/
├── enums/app/app-branch.ts          # 新增 BranchFilterModeEnum
├── store/modules/appCard.ts          # 新增 appCard store
├── layout/
│   ├── AppCardLayout.vue              # 接入按钮
│   └── components/
│       └── BranchSwitchButton/
│           └── index.vue              # 新增按钮组件
└── views/app-card/index.vue           # 修改过滤逻辑
```

## 详细设计

### 1. 枚举定义

文件:`src/enums/app/app-branch.ts`(在现有 `AppBranchTypeEnum` 后追加)

```ts
/** 应用卡片分支过滤模式 */
export enum BranchFilterModeEnum {
  /** 主分支 */
  MAIN = 'main',
  /** 普通分支 */
  NORMAL = 'normal',
}
```

### 2. Pinia Store

文件:`src/store/modules/appCard.ts`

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

### 3. 按钮组件

文件:`src/layout/components/BranchSwitchButton/index.vue`

- 用 `NButton`(quaternary / circle)+ `NIcon`,风格参照 `SystemManageButton`
- 图标 `GitBranchOutline`(`@vicons/ionicons5`)
- tooltip 文案随模式变化:主分支模式 → "切换到普通分支";普通分支模式 → "切换到主分支"
- 按钮高亮态反映当前模式(普通分支模式时高亮,提示"非默认视图")
- 点击调 `appCardStore.toggleBranchFilter()`

### 4. 卡片过滤逻辑修改

文件:`src/views/app-card/index.vue`

修改 `cardList` computed:

```ts
const appCardStore = useAppCardStore()

const cardList = computed<CardItem[]>(() => {
  const apps = userStore.getUserApps || []
  const isMainMode = appCardStore.isMainMode
  const targetIsMain = isMainMode ? 1 : 0  // AppBranchTypeEnum.MAIN = 1
  const list: CardItem[] = []
  for (const app of apps) {
    // 不再跳过基座应用;基座应用也按分支类型过滤显示
    const branches = (app.branches || []).filter(
      b => b.url && (b.isMain ?? 0) === targetIsMain
    )
    for (const branch of branches) {
      list.push({ /* 字段映射不变 */ })
    }
  }
  return list
})
```

**注意**:删除原 `if (isBaseApp(app.appKey)) continue` 与 `isBaseApp` 函数(若不再使用)。基座应用分支也参与轮播展示。

### 5. 布局接入

文件:`src/layout/AppCardLayout.vue`

顶部栏右侧在 `UserDropdown` 前加 `<BranchSwitchButton />`:

```vue
<div class="sv-app-card-header-right">
  <BranchSwitchButton />
  <UserDropdown />
  <SystemManageButton v-if="asyncRouteStore.hasRawMenus" />
</div>
```

## 数据流

```
[BranchSwitchButton 点击]
      │
      ▼
[appCardStore.toggleBranchFilter()]
      │
      ▼
[branchFilterMode: MAIN ↔ NORMAL]
      │
      ▼ (Pinia 响应式)
[app-card/index.vue cardList computed 重算]
      │
      ▼
[按 isMain === 1 / 0 过滤分支(含基座应用)]
```

## 边界情况

1. **基座应用无分支**:若 `siview-base` 的 `branches` 为空,卡片列表为空,显示空状态(现有 `NEmpty` 逻辑处理)
2. **模式切换后激活索引**:切换模式后 `cardList` 长度变化,现有 `goTo`/`activeIndex` 逻辑会重置到合法范围(`((index % total) + total) % total`),无需额外处理
3. **自动播放**:模式切换后轮播继续,符合现有逻辑
4. **预览图加载**:`loadApps` 在 `onMounted` 调用一次;切换模式时预览图已缓存,无需重新加载。但切换后新增的卡片(之前未渲染)需要加载预览图 — 见待确认项

## 待确认项

切换模式后新出现的卡片是否需要加载预览图?

- **选项 A**(推荐):切换模式时对新增卡片调用 `loadPreview`。可在 `watch(branchFilterMode)` 中触发。
- **选项 B**:不处理,新卡片不显示预览图(仅在首次 `loadApps` 加载的那批有图)

**建议选 A**:用户体验更完整,且 `useBranchPreview` 已有缓存机制,重复调用安全。

## 错误处理

- 切换模式为纯前端状态变更,无接口调用,无新增错误路径
- 预览图加载失败现有逻辑已静默处理(`showErrorMessage: false`)

## 测试要点

1. 默认进入应用卡片页:显示主分支(含基座应用),按钮显示"切换到普通分支"
2. 点击按钮:卡片列表切换为普通分支,按钮文案变为"切换到主分支"
3. 再次点击:切回主分支
4. 基座应用卡片在两种模式下都按分支类型正确显示
5. 点击子应用卡片:正常 `loadOnClick`(行为不变)
6. 点击基座应用卡片:`loadOnClick` return,无响应(行为不变)
7. 切换模式后轮播、自动播放、键盘导航正常
8. 切换模式后新卡片预览图正常加载

## 影响范围

- 新增文件:`enums/app/app-branch.ts`(追加)、`store/modules/appCard.ts`、`layout/components/BranchSwitchButton/index.vue`
- 修改文件:`AppCardLayout.vue`、`views/app-card/index.vue`
- 不影响:`microAppService.ts`、`loadOnClick`、路由配置、后端接口
