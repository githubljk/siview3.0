# 分支预览图功能实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在基座分支管理页支持预览图上传/编辑，并在应用卡片页以预览图作整卡背景（无图保持原样式）。

**Architecture:** 复用已有 `app-branch.ts` API；新增 `useBranchPreview` hook 封装 blob→objectURL/缓存/校验/上传；表单弹窗加编辑入口；卡片页加背景层与渐变遮罩。常量集中到枚举文件，避免硬编码。

**Tech Stack:** Vue 3 `<script setup>` + Pinia + naive-ui + TypeScript + Vite。

## Global Constraints

- 后端 URL 固定：`/siview/platform/app/{appKey}/branch/{branchId}/preview`，`branchId` 传数据库 `id`（`String(row.id)`）。
- 预览图接口已有：`getBranchPreview(appKey, branchId)`、`uploadBranchPreview(appKey, branchId, file)`，位于 `src/api/system/app-branch.ts`。
- 不硬编码：限制值、MIME、文案均放 `src/enums/app/app-branch.ts`。
- 遵循现有 hooks 分块导出风格（`hooks/<domain>/index.ts` + `hooks/index.ts`）。
- 仓库无测试框架；每个任务以 `npm run build` 通过作为验证门。
- 不做删除预览图接口；不改卡片轮播逻辑。
- 文件改动后由用户自行 git commit，计划中的 commit 步骤仅提示用户提交。

---

## File Structure

- `src/enums/app/app-branch.ts` — 修改：追加 `BRANCH_PREVIEW` 常量、`BRANCH_PREVIEW_MESSAGE` 文案、`validateBranchPreviewFile` 校验函数。
- `src/api/system/app-branch.ts` — 修改：`getBranchPreview` 增加请求选项 `{ showErrorMessage: false }`；`branchId` 类型放宽 `string | number`。
- `src/hooks/app/useBranchPreview.ts` — 新建：blob→objectURL、缓存、revoke、校验、上传封装。
- `src/hooks/app/index.ts` — 新建：`export * from './useBranchPreview'`。
- `src/hooks/index.ts` — 修改：新增 `export * from './app'`。
- `src/views/app/app-branch/AppBranchFormModal.vue` — 修改：编辑模式加预览图项。
- `src/views/app-card/index.vue` — 修改：`CardItem` 加 `branchDbId`，加载预览，背景层 + 遮罩。

---

### Task 1: 预览图常量与校验函数

**Files:**
- Modify: `src/enums/app/app-branch.ts`

**Interfaces:**
- Produces: `BRANCH_PREVIEW`（含 `ACCEPT`/`MAX_SIZE`）、`BRANCH_PREVIEW_MESSAGE`、`validateBranchPreviewFile(file: File): string | null`（返回 `null` 表示通过，否则返回文案）。

- [ ] **Step 1: 在 `src/enums/app/app-branch.ts` 末尾追加常量与校验函数**

```ts
/** 分支预览图限制与允许类型 */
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

/** 校验预览图文件，通过返回 null，否则返回错误文案 */
export function validateBranchPreviewFile(file: File): string | null {
  const allowed = BRANCH_PREVIEW.ACCEPT.split(',')
  if (!allowed.includes(file.type)) {
    return BRANCH_PREVIEW_MESSAGE.INVALID_TYPE
  }
  if (file.size > BRANCH_PREVIEW.MAX_SIZE) {
    return BRANCH_PREVIEW_MESSAGE.OVER_SIZE
  }
  return null
}
```

- [ ] **Step 2: 运行构建验证类型正确**

Run: `npm run build`
Expected: `✓ built in ...`，无类型错误。

- [ ] **Step 3: 提示用户提交**

提示：`git add src/enums/app/app-branch.ts`，commit 信息如 `feat(branch): 新增预览图常量与校验`。

---

### Task 2: API 调整（getBranchPreview 静默 + branchId 类型放宽）

**Files:**
- Modify: `src/api/system/app-branch.ts`

**Interfaces:**
- Produces: `getBranchPreview(appKey: string, branchId: string | number)` 返回 `http.request<Blob>`，无图时静默；`uploadBranchPreview` 同样放宽 `branchId` 类型。

- [ ] **Step 1: 修改 `getBranchPreview` 与 `uploadBranchPreview` 签名**

将 `getBranchPreview` 改为：

```ts
/**
 * @description: 获取分支预览图（无图时静默，不弹错误）
 */
export function getBranchPreview(appKey: string, branchId: string | number) {
  return http.request<Blob>(
    {
      url: `${PREFIX}/${appKey}/branch/${branchId}/preview`,
      method: 'GET',
      responseType: 'blob',
    },
    {
      showErrorMessage: false,
    }
  )
}
```

将 `uploadBranchPreview` 形参 `branchId: string` 改为 `branchId: string | number`，函数体不变。

- [ ] **Step 2: 运行构建验证**

Run: `npm run build`
Expected: `✓ built in ...`。

- [ ] **Step 3: 提示用户提交**

提示：`git add src/api/system/app-branch.ts`，commit 信息如 `feat(branch): 预览图接口静默并放宽 id 类型`。

---

### Task 3: useBranchPreview Hook

**Files:**
- Create: `src/hooks/app/useBranchPreview.ts`
- Create: `src/hooks/app/index.ts`
- Modify: `src/hooks/index.ts`

**Interfaces:**
- Consumes: `getBranchPreview`、`uploadBranchPreview`（Task 2）、`validateBranchPreviewFile`、`BRANCH_PREVIEW_MESSAGE`（Task 1）。
- Produces: `useBranchPreview()` → `{ previewUrlMap, loadPreview, uploadPreview, revokePreview, disposeAll }`。
  - `previewUrlMap: Ref<Record<string, string>>`，key = `${appKey}-${branchId}`。
  - `loadPreview(appKey, branchId): Promise<string | undefined>` — 无图静默返回 `undefined`。
  - `uploadPreview(appKey, branchId, file): Promise<boolean>` — 校验 → 上传 → 刷新缓存，成功返回 `true`。
  - `revokePreview(key): void`。
  - `disposeAll(): void` — 释放所有 objectURL。

- [ ] **Step 1: 新建 `src/hooks/app/useBranchPreview.ts`**

```ts
import { ref, onScopeDispose, type Ref } from 'vue'
import { getBranchPreview, uploadBranchPreview } from '@/api/system/app-branch'
import { validateBranchPreviewFile, BRANCH_PREVIEW_MESSAGE } from '@/enums'

/** 分支预览图缓存 key */
function buildKey(appKey: string, branchId: string | number): string {
  return `${appKey}-${branchId}`
}

/**
 * 分支预览图 Hook
 * 封装 blob→objectURL、缓存、卸载释放、上传校验，供表单弹窗与卡片页共用
 */
export function useBranchPreview() {
  /** 预览图 objectURL 缓存，key = `${appKey}-${branchId}` */
  const previewUrlMap: Ref<Record<string, string>> = ref({})

  /** 释放指定 key 的 objectURL */
  function revokePreview(key: string): void {
    const url = previewUrlMap.value[key]
    if (url) {
      URL.revokeObjectURL(url)
      delete previewUrlMap.value[key]
    }
  }

  /** 释放全部缓存 */
  function disposeAll(): void {
    Object.keys(previewUrlMap.value).forEach(revokePreview)
  }

  /**
   * 加载预览图，返回 objectURL；无图或失败时返回 undefined
   */
  async function loadPreview(
    appKey: string,
    branchId: string | number
  ): Promise<string | undefined> {
    if (!appKey || !branchId) return undefined
    const key = buildKey(appKey, branchId)
    try {
      const blob = await getBranchPreview(appKey, branchId)
      if (blob instanceof Blob && blob.size > 0) {
        revokePreview(key)
        const url = URL.createObjectURL(blob)
        previewUrlMap.value = { ...previewUrlMap.value, [key]: url }
        return url
      }
    } catch (e) {
      console.warn(BRANCH_PREVIEW_MESSAGE.LOAD_FAIL, e)
    }
    return undefined
  }

  /**
   * 上传预览图：校验 → 上传 → 刷新缓存
   * @returns 是否上传成功
   */
  async function uploadPreview(
    appKey: string,
    branchId: string | number,
    file: File
  ): Promise<boolean> {
    const err = validateBranchPreviewFile(file)
    if (err) {
      window.$message?.error(err)
      return false
    }
    try {
      await uploadBranchPreview(appKey, branchId, file)
      window.$message?.success(BRANCH_PREVIEW_MESSAGE.UPLOAD_SUCCESS)
      await loadPreview(appKey, branchId)
      return true
    } catch (e) {
      console.error(BRANCH_PREVIEW_MESSAGE.UPLOAD_FAIL, e)
      window.$message?.error(BRANCH_PREVIEW_MESSAGE.UPLOAD_FAIL)
      return false
    }
  }

  // 组件作用域内自动释放
  onScopeDispose(disposeAll)

  return { previewUrlMap, loadPreview, uploadPreview, revokePreview, disposeAll }
}
```

- [ ] **Step 2: 新建 `src/hooks/app/index.ts`**

```ts
export * from './useBranchPreview'
```

- [ ] **Step 3: 修改 `src/hooks/index.ts`，在末尾追加导出**

在文件末尾追加：

```ts

// app
export * from './app'
```

- [ ] **Step 4: 运行构建验证**

Run: `npm run build`
Expected: `✓ built in ...`，无类型错误。

- [ ] **Step 5: 提示用户提交**

提示：`git add src/hooks/app src/hooks/index.ts`，commit 信息如 `feat(branch): 新增 useBranchPreview hook`。

---

### Task 4: 表单弹窗加预览图编辑入口

**Files:**
- Modify: `src/views/app/app-branch/AppBranchFormModal.vue`

**Interfaces:**
- Consumes: `useBranchPreview`（Task 3）。
- 依赖 `props.initialData.id`（编辑模式有值）。

- [ ] **Step 1: 在 `<script setup>` 导入 useBranchPreview**

在 `import` 区追加：

```ts
import { useBranchPreview } from '@/hooks'
import { BRANCH_PREVIEW } from '@/enums'
```

在 `const props = defineProps<Props>()` 后追加：

```ts
/** 预览图 hook（仅编辑模式使用） */
const { previewUrlMap, loadPreview, uploadPreview } = useBranchPreview()
const previewUploading = ref(false)
const previewInputRef = ref<HTMLInputElement | null>(null)

/** 当前编辑分支的预览图缓存 key */
const previewKey = computed(() =>
  props.initialData?.id ? `${props.appKey}-${props.initialData.id}` : ''
)
/** 当前预览图 URL */
const previewUrl = computed(() =>
  previewKey.value ? previewUrlMap.value[previewKey.value] : undefined
)

/** 触发文件选择 */
function handlePreviewClick() {
  previewInputRef.value?.click()
}

/** 文件选择回调 */
async function handlePreviewChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || !props.initialData?.id) {
    input.value = ''
    return
  }
  previewUploading.value = true
  try {
    await uploadPreview(props.appKey, props.initialData.id, file)
  } finally {
    previewUploading.value = false
    input.value = ''
  }
}
```

- [ ] **Step 2: 在 `watch(() => props.visible)` 的 `if (newVal)` 分支内，编辑模式下加载预览图**

将 `initFormData()` 调用所在分支改为：

```ts
if (newVal) {
  loadUserList()
  initFormData()
  // 编辑模式：加载已有预览图
  if (props.mode === 'edit' && props.initialData?.id) {
    loadPreview(props.appKey, props.initialData.id)
  }
}
```

- [ ] **Step 3: 在模板「备注」项后追加预览图表单项（仅编辑模式）**

在 `<NGridItem :span="2">` 备注项之后、`</NGrid>` 之前追加：

```html
        <NGridItem :span="2" v-if="isEdit && initialData?.id">
          <NFormItem label="预览图">
            <div class="preview-wrap">
              <div class="preview-box" @click="handlePreviewClick">
                <img v-if="previewUrl" :src="previewUrl" alt="分支预览图" class="preview-img" />
                <span v-else class="preview-placeholder">点击上传预览图</span>
              </div>
              <NButton
                size="small"
                :loading="previewUploading"
                @click="handlePreviewClick"
              >
                {{ previewUrl ? '更换预览图' : '上传预览图' }}
              </NButton>
              <input
                ref="previewInputRef"
                type="file"
                :accept="BRANCH_PREVIEW.ACCEPT"
                class="preview-input"
                @change="handlePreviewChange"
              />
            </div>
          </NFormItem>
        </NGridItem>
```

- [ ] **Step 4: 在 `<style scoped>` 末尾追加预览图样式**

```css
.preview-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}
.preview-box {
  width: 160px;
  height: 90px;
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: #fafafa;
}
.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.preview-placeholder {
  font-size: 12px;
  color: #999;
}
.preview-input {
  display: none;
}
```

- [ ] **Step 5: 运行构建验证**

Run: `npm run build`
Expected: `✓ built in ...`。

- [ ] **Step 6: 提示用户提交**

提示：`git add src/views/app/app-branch/AppBranchFormModal.vue`，commit 信息如 `feat(branch): 表单弹窗加预览图编辑入口`。

---

### Task 5: 应用卡片页预览图背景

**Files:**
- Modify: `src/views/app-card/index.vue`

**Interfaces:**
- Consumes: `useBranchPreview`（Task 3）、`AppBranchVO.id`（数据库 id）。
- `CardItem` 增加 `branchDbId: string`。

- [ ] **Step 1: 导入 useBranchPreview 并初始化**

在 `<script setup>` 导入区追加：

```ts
import { useBranchPreview } from '@/hooks'
```

在 `const userStore = useUserStore()` 后追加：

```ts
const { previewUrlMap, loadPreview, disposeAll } = useBranchPreview()
```

- [ ] **Step 2: `CardItem` 接口加 `branchDbId`**

```ts
interface CardItem {
  appKey: string
  appName: string
  branchId: string
  branchDbId: string
  branchName: string
  isMain: number
  url: string
  framework?: string
  language?: string
  description?: string
  updateTime?: string
  createTime?: string
}
```

- [ ] **Step 3: `cardList` 构建时填入 `branchDbId`**

在 `cardList` 的 `list.push({...})` 中，`branchId: branch.branchKey` 下一行加：

```ts
        branchDbId: String(branch.id ?? ''),
```

- [ ] **Step 4: 加载应用后拉取各分支预览图**

修改 `loadApps`，在 `await userStore.requestUserApps()` 后追加预览图加载：

```ts
async function loadApps(): Promise<void> {
  loading.value = true
  try {
    await userStore.requestUserApps()
    // 拉取各分支预览图（无图静默）
    await Promise.all(
      cardList.value
        .filter(item => item.appKey && item.branchDbId)
        .map(item => loadPreview(item.appKey, item.branchDbId))
    )
  } catch (error) {
    console.error('[应用卡片] 加载应用列表失败:', error)
    window.$message?.error('加载应用列表失败')
  } finally {
    loading.value = false
  }
}
```

- [ ] **Step 5: 增加 `cardPreviewUrl` 计算属性**

在 `cardList` 计算属性后追加：

```ts
/** 当前卡片预览图 URL */
function cardPreviewUrl(item: CardItem): string | undefined {
  if (!item.appKey || !item.branchDbId) return undefined
  return previewUrlMap.value[`${item.appKey}-${item.branchDbId}`]
}
```

- [ ] **Step 6: 模板加背景层与遮罩**

在 `.card-inner` 内部最前（`<!-- 图标 -->` 之前）追加：

```html
              <!-- 预览图背景层 -->
              <div
                v-if="cardPreviewUrl(item)"
                class="card-preview-bg"
                :style="{ backgroundImage: `url(${cardPreviewUrl(item)})` }"
              >
                <div class="card-preview-mask" />
              </div>
```

- [ ] **Step 7: 在 `<style scoped>` 的 `.card-inner` 块后追加背景层与遮罩样式**

```css
/* 预览图背景层 */
.card-preview-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  border-radius: 16px;
  z-index: 0;
}

.card-preview-mask {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  /* 明色主题渐变遮罩，保证文字可读 */
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.55) 0%,
    rgba(255, 255, 255, 0.85) 100%
  );
}

:root:not(.light) .card-preview-mask {
  /* 暗色主题渐变遮罩 */
  background: linear-gradient(
    180deg,
    rgba(30, 30, 46, 0.55) 0%,
    rgba(30, 30, 46, 0.88) 100%
  );
}

/* 有预览图时，卡片内容上浮到遮罩之上 */
.card-inner:has(.card-preview-bg) > *:not(.card-preview-bg) {
  position: relative;
  z-index: 1;
}
```

- [ ] **Step 8: 组件卸载时释放预览图**

在 `onUnmounted` 回调内追加 `disposeAll()`：

```ts
onUnmounted(() => {
  stopAutoPlay()
  disposeAll()
  document.removeEventListener('keydown', onKeyDown)
  document.removeEventListener('touchstart', onTouchStart)
  document.removeEventListener('touchend', onTouchEnd)
})
```

- [ ] **Step 9: 运行构建验证**

Run: `npm run build`
Expected: `✓ built in ...`。

- [ ] **Step 10: 提示用户提交**

提示：`git add src/views/app-card/index.vue`，commit 信息如 `feat(app-card): 卡片以分支预览图作背景`。

---

## Self-Review

- **Spec coverage**: 常量(Task1)、API静默(Task2)、Hook(Task3)、表单弹窗(Task4)、卡片背景(Task5) — 全覆盖。
- **Placeholder scan**: 每步含完整代码，无 TBD。
- **Type consistency**: `branchDbId: string`（Task5）与 `loadPreview(appKey, branchId)` 的 `string|number`（Task3）一致；`previewUrlMap` key 格式 `${appKey}-${branchId}` 在 Task3/Task4/Task5 一致。
