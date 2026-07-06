# 项目详情页（project-core）设计

## 概述

将 `project-core/index.vue` 从当前的骨架页改造为完整的项目详情页。页面分上下两部分：上部是 400px 高的项目预览图 Hero Banner，下部是左侧菜单栏 + 右侧路由内容区。上下部分通过有界视差滚动交互：向下滚动淡出 Hero，Hero 完全消失后锁定下边界；向上滚动淡入 Hero，Hero 完全显示后锁定上边界。

## 页面布局

```
┌──────────────────────────────────────────┐
│  [Logo] SiView 数据平台    [nav] [⚙] [👤] │  ← 浮动 Header（透明背景）
│                                          │
│          (全屏项目预览图)                 │
│              400px 高                     │
│                                          │
├───────────┬──────────────────────────────┤
│  SIDEBAR  │  router-view 内容             │
│  (菜单)    │  (菜单对应路由页面)            │
│           │                              │
└───────────┴──────────────────────────────┘
```

- **Hero Banner**：仅展示预览图，浮动 Header 叠加在上方。无预览图时显示渐变兜底背景。
- **Header**：从当前 `index.vue` 提取，改为透明浮动样式，包含 SiView Logo、项目管理跳转按钮、主题切换、用户下拉。
- **下半部分**：左侧 `ProjectCoreSidebar`（NMenu），右侧 `<router-view>` 渲染菜单对应路由。

## 文件结构

```
src/views/project-core/
├── index.vue                       # 编排：滚动容器 + Hero + 侧栏/内容分割
├── components/
│   ├── ProjectHero.vue             # Hero Banner（预览图 + 浮动 Header）
│   └── ProjectCoreSidebar.vue      # 侧栏菜单（从 asyncRouteStore 获取 project-core 菜单）
├── role/index.vue                  # 已存在，菜单路由页
└── node/index.vue                  # 已存在，菜单路由页

src/hooks/project/
└── useProjectCore.ts               # 拉取项目详情 + Hero 预览图 Blob

src/hooks/
└── useBoundedParallax.ts           # 有界视差滚动逻辑（可复用）

src/store/modules/
└── project-core.ts                 # 当前项目详情状态（sign、detail、heroUrl）

src/enums/project/
└── project-core-enums.ts           # project-core 常量（HERO_HEIGHT 等）
```

## 组件与数据流

### `index.vue`（编排器）

- 读取 `route.query.sign`，调用 `useProjectCore().loadDetail(sign)`
- 渲染 `ProjectHero`（传入 heroUrl、loading）
- 渲染 `ProjectCoreSidebar` + `<router-view>` 的左右分割布局
- 挂载滚动容器，用 `useBoundedParallax` 管理滚动状态
- 监听 `route.query.sign` 变化时重新加载

### `ProjectHero.vue`

- Props：`heroUrl: string`、`opacity: number`（0–1）、`loading: boolean`
- 全屏预览图（`background-size: cover`，400px 高），透明度绑定 `opacity`
- 浮动 Header：SiView Logo、项目管理跳转按钮（`router.push({ name: PROJECT_ADMIN_ROOT_ROUTE_NAME })`）、基座主页按钮、主题切换、UserDropdown
- 无 heroUrl 时：渐变兜底背景（与 project-card 页光球风格一致）
- Header 内容从当前 `index.vue` 迁移，改为 `position: absolute` 浮动

### `ProjectCoreSidebar.vue`

- 从 `asyncRouteStore.getMenuTree` 读取，过滤 `path.startsWith('project-core')`
- 递归转换为 `NMenu` 的 `MenuOption[]`（复用 `BaseLayout` 的 `transformMenusToOptions` 逻辑，提取为共享函数或本地复制）
- `stripPathPrefix` 剥离应用前缀得到本地路径
- 点击菜单项 `router.push(localPath)`
- `activeKey` 绑定 `route.path`，`expandedKeys` 跟随当前路由父级展开

### `useProjectCore.ts`

- `loadDetail(sign)`：调用 `getProjectInfoDetail(sign)`，结果写入 store
- `loadHeroImage(sign)`：调用 `getProjectPreviewImage(sign)` 转 objectURL，写入 store
- 返回响应式 `projectDetail`、`heroUrl`、`loading`、`error`
- `onBeforeUnmount` 或页面离开时清理 objectURL 并 `store.reset()`

### `project-core` store

```ts
interface ProjectCoreState {
  sign: string                  // 当前项目标识
  detail: ProjectInfo | null    // 项目详情
  heroUrl: string               // Hero 预览图 objectURL
  loading: boolean
  error: string
}
```

- Actions：`setDetail`、`setHeroUrl`、`setLoading`、`reset`（清理 objectURL + 清空状态）
- `persist: false`（与 asyncRouteStore 一致，避免子应用切换残留）

### `useBoundedParallax.ts`

- 参数：`heroHeight: number = 400`
- 返回：
  - `scrollProgress`：`Ref<number>`（0–1，0 = Hero 完全可见，1 = Hero 完全隐藏）
  - `heroOpacity`：`ComputedRef<number>`（= `1 - scrollProgress`）
  - `onWheel(e: WheelEvent)`：向下滚动增加 progress（封顶 1），向上减少（封底 0）；到达边界时 `e.preventDefault()` 阻止穿透
  - `onTouchMove(e: TouchEvent)`：触摸版同等逻辑
  - `contentScrollLocked`：`ComputedRef<boolean>`（progress < 1 时锁定内容区滚动）
- 逻辑：
  - progress < 1 且滚轮向下 → increase progress，`preventDefault`
  - progress === 1 且滚轮向下 → 放行，内容区内部滚动
  - progress > 0 且滚轮向上 → decrease progress，`preventDefault`
  - progress === 0 且滚轮向上 → `preventDefault`（上边界锁定）

## 滚动交互详解

### 初始状态（State A）
- `scrollProgress = 0`，Hero 完全可见（opacity 1），内容区填满剩余视口
- 内容区 `overflow: hidden`（不可滚动）

### 向下滚动
- Hero 透明度随 progress 递减，Hero 通过 `translateY(-progress * heroHeight)` 向上位移
- progress 到达 1 时 Hero 完全消失（opacity 0），触发下边界锁定
- 此时内容区 `overflow-y: auto`，可内部滚动
- 下边界锁定后继续向下滚动 → 内容区正常滚动，不穿透到 Hero

### 向上滚动
- 内容区在顶部时（`scrollTop === 0`）继续向上 → decrease progress，Hero 淡入
- progress 到达 0 时 Hero 完全显示，触发上边界锁定
- 上边界锁定后继续向上 → `preventDefault`，不允许继续上滑

### 实现要点
- 根容器 `overflow: hidden`，不用原生滚动
- 用 `wheel` / `touchmove` 事件 + `preventDefault` 控制
- 内容区独立 `overflow-y: auto`，仅在 `progress === 1` 时启用
- `transform` + `opacity` 走 GPU 合成，避免重排

## 路由与菜单

- `ProjectCoreRoute` 已在 `router/index.ts` 的 `preloadDynamicRoutes` 中动态填充 children（过滤 `project-core` 前缀菜单）— 无需改动路由
- 侧栏过滤逻辑与 `BaseLayout` 的 `project-admin` 过滤对称

## 数据加载

- 页面 `onMounted` 从 `route.query.sign` 获取项目标识
- 调用 `getProjectInfoDetail(sign)` 获取详情（API 已存在于 `src/api/project/project-info.ts`）
- 调用 `getProjectPreviewImage(sign)` 获取预览图 Blob（API 已存在）

## 错误处理

- `getProjectInfoDetail` 失败 → Hero 区域显示错误提示 + "返回项目卡片" 按钮
- `getProjectPreviewImage` 失败或无图 → Hero 显示渐变兜底背景，不阻塞页面
- `sign` 缺失（直接访问无 query）→ 重定向回 `/project-card`

## 枚举与常量

新增 `src/enums/project/project-core-enums.ts`：
- `PROJECT_CORE_HERO_HEIGHT = 400`：Hero 高度
- `PROJECT_CORE_HERO_FADE_DURATION = 300`：淡入淡出过渡时长（ms）

## 注意事项

- 不硬编码路径：菜单过滤用 `project-core` 前缀常量（与 `BaseLayout` 的 `project-admin` 模式对称）
- store / hook / 组件分层清晰，不重复定义
- objectURL 在页面离开时 `revokeObjectURL` 清理，避免内存泄漏
- 保留现有 `ProjectCardItem.vue`、`role/index.vue`、`node/index.vue` 不动
