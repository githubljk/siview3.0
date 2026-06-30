# 分支预览图功能设计

日期：2026-06-29
涉及：基座分支管理页预览图保存/编辑、应用卡片页背景预览图

## 1. 目标

1. 分支管理页支持分支预览图的上传与展示（编辑入口）。
2. 应用卡片页每张卡片以对应分支预览图作为整卡背景，无预览图时保持原有纯色卡片样式。

## 2. 现状

- API 已存在：`src/api/system/app-branch.ts`
  - `getBranchPreview(appKey, branchId)` GET，`responseType: blob`
  - `uploadBranchPreview(appKey, branchId, file)` POST `multipart/form-data`
  - 后端 URL：`/siview/platform/app/{appKey}/branch/{branchId}/preview`
- 分支管理页：`src/views/app/app-branch/AppBranchPage.vue`，表单弹窗 `AppBranchFormModal.vue`（编辑模式回填 `initialData`，含 `appKey`、`id`）。
- 应用卡片页：`src/views/app-card/index.vue`，`cardList` 由 `userStore.getUserApps` 展开分支生成；`CardItem.branchId` 当前填的是 `branch.branchKey`，但预览图接口需数据库 `branch.id`。
- 类型：`AppBranchVO`（含 `id`/`appKey`/`branchKey`/`branchName`/`isMain`/`url`/`status` 等）位于 `typings/type/system/app.ts`。
- 枚举：`AppBranchTypeEnum` 位于 `src/enums/app/app-branch.ts`，由 `src/enums/index.ts` 统一导出。
- Hooks 目录按域分块：`core`/`event`/`setting`/`micro-app`，无 `app` 域。

## 3. 设计

### 3.1 常量与枚举

在 `src/enums/app/app-branch.ts` 追加预览图相关常量（统一管理，避免硬编码）：

```ts
/** 分支预览图限制 */
export const BRANCH_PREVIEW = {
  /** 允许的 MIME 类型 */
  ACCEPT: 'image/png,image/jpeg,image/webp',
  /** 最大文件大小（字节）5MB */
  MAX_SIZE: 5 * 1024 * 1024,
} as const

/** 分支预览图校验/上传结果文案 */
export const BRANCH_PREVIEW_MESSAGE = {
  OVER_SIZE: '预览图大小不能超过 5MB',
  INVALID_TYPE: '仅支持 PNG/JPEG/WebP 格式',
  UPLOAD_SUCCESS: '预览图上传成功',
  UPLOAD_FAIL: '预览图上传失败',
  LOAD_FAIL: '预览图加载失败',
} as const
```

校验函数（同文件，纯函数便于复用）：

```ts
export function validateBranchPreviewFile(file: File): string | null
// 返回 null 表示通过，否则返回对应文案
```

### 3.2 Hook（新建 `src/hooks/app/useBranchPreview.ts`）

封装 blob→objectURL、缓存、revoke、上传校验，供表单弹窗与卡片页共用。

接口：
```ts
export function useBranchPreview() {
  // 预览图 objectURL 缓存，key = `${appKey}-${branchId}`
  const previewUrlMap: Ref<Record<string, string>>
  // 获取预览图 URL（无图静默返回 undefined）
  function loadPreview(appKey: string, branchId: string | number): Promise<string | undefined>
  // 上传预览图（内部完成校验、上传、刷新缓存）
  function uploadPreview(appKey: string, branchId: string | number, file: File): Promise<boolean>
  // 释放指定 key 的 objectURL
  function revokePreview(key: string): void
  // 组件卸载时统一释放
  function disposeAll(): void
  return { previewUrlMap, loadPreview, uploadPreview, revokePreview, disposeAll }
}
```

要点：
- `loadPreview` 调 `getBranchPreview` 时传 `{ showErrorMessage: false }`，无图（非 2xx 或空 blob）静默。
- `branchId` 统一 `String(...)`。
- 上传走 `validateBranchPreviewFile` 校验；成功后 `revoke` 旧 URL 并重新 `loadPreview`。
- `onScopeDispose(disposeAll)` 自动释放（组件内使用时）。

在 `src/hooks/app/index.ts` 与 `src/hooks/index.ts` 导出（沿用现有分块导出风格）。

### 3.3 API 调整（`src/api/system/app-branch.ts`）

- `getBranchPreview` 增加请求选项 `{ showErrorMessage: false }`，避免无图时全局报错。
- 其余签名不变，`branchId` 类型放宽为 `string | number` 调用处 `String(...)`（保持现状兼容）。

### 3.4 表单弹窗（`AppBranchFormModal.vue` 修改）

- 仅 `isEdit` 模式且 `initialData.id` 存在时显示「预览图」表单项：
  - 展示当前预览图（`useBranchPreview.loadPreview(appKey, id)`）。
  - 点击触发隐藏 `<input type=file>` 选择 → `uploadPreview` → 成功提示并刷新。
  - 上传中 `loading` 状态。
- 新增模式不显示（无分支 id）。
- 不改动现有表单字段与提交逻辑。

### 3.5 应用卡片页（`src/views/app-card/index.vue` 修改）

- `CardItem` 增加 `branchDbId: string`（取 `branch.id`），用于调预览图接口；`branchId` 字段保持现状（业务标识）。
- `loadApps` 成功后，对 `cardList` 逐项 `loadPreview(appKey, branchDbId)`，写入 `previewUrlMap`。
- 模板：`.card-inner` 上叠加背景层：
  - 有图：`background-image: url(previewUrl)` + 渐变遮罩（明/暗主题各一套，保证文字可读）。
  - 无图：保持现有 `--card-bg`/`--card-border` 纯色样式不变。
- 渐变遮罩用 CSS 变量 + scoped 样式，不硬编码颜色到内联（仅在样式块中定义）。
- 组件卸载 `disposeAll`。

## 4. 错误处理

- 无预览图（404/空 blob）：静默回退纯色样式。
- 上传超限/类型错误：`window.$message.error(对应文案)`。
- 上传失败：`window.$message.error`，保留旧图。
- 加载失败：`console.warn`，回退纯色。

## 5. 模块边界

- 常量/校验：`src/enums/app/app-branch.ts`
- API：`src/api/system/app-branch.ts`（已存在，仅补选项）
- Hook：`src/hooks/app/useBranchPreview.ts`（新建）+ `src/hooks/app/index.ts`（新建）+ `hooks/index.ts` 导出
- 视图：复用并修改 `AppBranchFormModal.vue`、`app-card/index.vue`
- 类型：复用 `AppBranchVO`，不新增类型

## 6. 不做

- 不做预览图删除接口（后端未提供）。
- 不做表格列内预览图缩略图（需求未要求）。
- 不重构现有卡片轮播逻辑。
