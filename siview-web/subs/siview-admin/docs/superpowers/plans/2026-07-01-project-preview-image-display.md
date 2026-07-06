# 项目预览图显示功能 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 修复项目列表页与编辑弹窗的预览图显示，使鉴权 GET 接口的图片能正确渲染。

**Architecture:** 用 `http.request<Blob>({ responseType: 'blob' })` 拉取预览图（拦截器自动注入 Bearer token），`URL.createObjectURL()` 转为可绑定地址，封装为独立 `ProjectPreviewImage` 组件统一供表格和弹窗使用。复用项目已有的用户头像（`getUserAvatar`）模式。

**Tech Stack:** Vue 3 + TypeScript + Naive UI + Vite + vue-tsc

## Global Constraints

- 不硬编码：项目标识前缀统一用 `PREFIX = '/siview/project/info'`（已有）
- 鉴权：依赖 `http` 单例的请求拦截器自动注入 `Authorization: Bearer <token>`，不可手动拼接 URL 给 `<img src>`
- 类型：所有新增代码需通过 `vue-tsc` 类型检查
- 注释：中文注释，删除冗余注释
- 不要主动 git commit（用户偏好：写完文件由用户自己 commit）
- 项目无单元测试框架（无 vitest/jest），验证方式 = `vue-tsc` 类型检查 + `vite build` 构建 + 浏览器手动验证

---

## File Structure

| 文件 | 责任 | 改动类型 |
|------|------|----------|
| `src/api/project/project-info.ts` | API 层：删除注释函数，新增 `getProjectPreviewImage` | 修改 |
| `src/views/project/project/components/ProjectPreviewImage.vue` | 预览图展示组件（blob 拉取/占位图/清理） | 新建 |
| `src/views/project/project/index.vue` | 表格页：预览图列改用组件 | 修改 |
| `src/views/project/project/ProjectFormModal.vue` | 编辑弹窗：预览图显示与上传后刷新 | 修改 |

---

### Task 1: API 层 — 新增 `getProjectPreviewImage`，删除注释函数

**Files:**
- Modify: `src/api/project/project-info.ts:114-120`（注释块）及文件末尾

**Interfaces:**
- Produces: `getProjectPreviewImage(sign: string): Promise<Blob | null>` — 后续组件消费

- [ ] **Step 1: 查看当前 API 文件末尾状态**

确认第 114-120 行是注释掉的 `getProjectPreviewImageUrl`，文件在第 122 行附近结束（含末尾空行）。

- [ ] **Step 2: 删除注释块并新增 `getProjectPreviewImage`**

用 Edit 工具，将这段（含上方注释和函数体）：

```ts
// /**
//  * 获取项目预览图地址（直接用于 img src）
//  * @param sign 项目标识
//  */
// export function getProjectPreviewImageUrl(sign: string): string {
//   return `${PREFIX}/${sign}/preview`
// }
```

替换为：

```ts
/**
 * 获取项目预览图（Blob）
 * 用于需要鉴权的图片展示场景：通过 http.request 拉取 Blob，
 * 再用 URL.createObjectURL() 转为可绑定到 <img src> 的地址。
 * @param sign 项目标识
 * @returns 预览图 Blob 数据；失败或无图时返回 null（静默处理，不弹错误提示）
 */
export async function getProjectPreviewImage(sign: string): Promise<Blob | null> {
  try {
    const blob = await http.request<Blob>({
      url: `${PREFIX}/${sign}/preview`,
      method: 'GET',
      responseType: 'blob',
    }, {
      showErrorMessage: false,
    })
    return blob instanceof Blob ? blob : null
  } catch {
    return null
  }
}
```

- [ ] **Step 3: 类型检查**

Run: `npx vue-tsc --noEmit -p tsconfig.json 2>&1 | head -40`
Expected: 不应有与 `project-info.ts` 相关的报错（可能仍有其他文件已有的报错，关注是否新增报错）。

- [ ] **（此任务不单独 commit，与后续任务一起提交或由用户决定）**

---

### Task 2: 新建 `ProjectPreviewImage.vue` 组件

**Files:**
- Create: `src/views/project/project/components/ProjectPreviewImage.vue`

**Interfaces:**
- Consumes: `getProjectPreviewImage(sign: string): Promise<Blob | null>`（Task 1 产出）
- Produces: 默认导出 `ProjectPreviewImage` Vue 组件，props 见下

**Props:**

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `sign` | `string` | `''` | 项目标识 |
| `hasPreview` | `boolean` | `false` | 是否已有预览图（依据 `previewImage` 字段） |
| `refreshKey` | `number` | `0` | 刷新键，变化时强制重新拉取 |
| `width` | `number` | `48` | 图片宽度 px |
| `height` | `number` | `48` | 图片高度 px |
| `previewable` | `boolean` | `true` | 是否支持点击预览大图 |

- [ ] **Step 1: 创建 components 目录**

Run: `mkdir -p src/views/project/project/components`
验证目录存在。

- [ ] **Step 2: 写入组件文件**

创建 `src/views/project/project/components/ProjectPreviewImage.vue`：

```vue
<template>
  <div class="project-preview-image" :style="wrapperStyle">
    <!-- 无 sign：提示先填写标识（新增项目未填标识时） -->
    <span v-if="!sign" class="preview-tip">请先填写项目标识</span>

    <!-- 占位图：无预览图且非刷新状态 -->
    <div v-else-if="!shouldFetch" class="preview-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      </svg>
    </div>

    <!-- 加载中 -->
    <NSpin v-else-if="loading" size="small" />

    <!-- 有图：展示 NImage -->
    <NImage
      v-else-if="objectUrl"
      :src="objectUrl"
      :width="width"
      :height="height"
      object-fit="cover"
      :preview-disabled="!previewable"
      :style="imageStyle"
    />

    <!-- 拉取失败回退占位图 -->
    <div v-else class="preview-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NImage, NSpin } from 'naive-ui'
import { getProjectPreviewImage } from '@/api/project/project-info'

interface Props {
  /** 项目标识 */
  sign?: string
  /** 是否已有预览图（依据 previewImage 字段），为 false 时不发请求 */
  hasPreview?: boolean
  /** 刷新键，值变化时强制重新拉取（上传成功后用） */
  refreshKey?: number
  /** 图片显示宽度 px */
  width?: number
  /** 图片显示高度 px */
  height?: number
  /** 是否支持点击预览大图 */
  previewable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  sign: '',
  hasPreview: false,
  refreshKey: 0,
  width: 48,
  height: 48,
  previewable: true,
})

const objectUrl = ref('')
const loading = ref(false)

/** 容器样式：固定尺寸，居中内容 */
const wrapperStyle = computed(() => ({
  width: `${props.width}px`,
  height: `${props.height}px`,
}))

/** 图片样式：圆角 */
const imageStyle = computed(() => ({
  borderRadius: '6px',
}))

/** 是否应该发起拉取：sign 有值，且（已有预览图 或 触发过刷新） */
const shouldFetch = computed(
  () => !!props.sign && (props.hasPreview || props.refreshKey > 0)
)

/** 拉取预览图并转为 objectURL */
async function fetchPreview() {
  if (!shouldFetch.value) {
    clearObjectUrl()
    return
  }
  loading.value = true
  try {
    const blob = await getProjectPreviewImage(props.sign)
    clearObjectUrl()
    if (blob && blob.size > 0) {
      objectUrl.value = URL.createObjectURL(blob)
    } else {
      objectUrl.value = ''
    }
  } catch {
    clearObjectUrl()
    objectUrl.value = ''
  } finally {
    loading.value = false
  }
}

/** 清理旧的 objectURL，避免内存泄漏 */
function clearObjectUrl() {
  if (objectUrl.value) {
    URL.revokeObjectURL(objectUrl.value)
    objectUrl.value = ''
  }
}

/** 监听 sign / hasPreview / refreshKey 变化，重新拉取 */
watch(
  () => [props.sign, props.hasPreview, props.refreshKey] as const,
  () => {
    fetchPreview()
  },
  { immediate: true }
)

/** 组件卸载前清理 objectURL */
onBeforeUnmount(() => {
  clearObjectUrl()
})
</script>

<style scoped>
.project-preview-image {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.preview-tip {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
}

.preview-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: #f5f5f5;
  border-radius: 6px;
  color: #d1d5db;
}

.preview-placeholder svg {
  width: 60%;
  height: 60%;
}
</style>
```

- [ ] **Step 3: 类型检查**

Run: `npx vue-tsc --noEmit -p tsconfig.json 2>&1 | grep -i "ProjectPreviewImage" | head -20`
Expected: 无输出（无与新组件相关的报错）。

- [ ] **（不单独 commit）**

---

### Task 3: 修复表格页 `index.vue` 预览图列

**Files:**
- Modify: `src/views/project/project/index.vue`

**Interfaces:**
- Consumes: `ProjectPreviewImage` 组件（Task 2 产出）

- [ ] **Step 1: 修改 import — 移除 `getProjectPreviewImageUrl`，新增 `ProjectPreviewImage`，删除不再用的 `NImage`/`NTooltip`**

找到 import 块（第 63-87 行附近），将：

```ts
import {
  NCard,
  NButton,
  NSpace,
  NDataTable,
  NTag,
  NSpin,
  NInput,
  NSelect,
  NPagination,
  NPopconfirm,
  NImage,
  NTooltip,
} from 'naive-ui'
import { h } from 'vue'
import { debounce } from 'lodash-es'
import ProjectFormModal from './ProjectFormModal.vue'
import {
  getProjectInfoPage,
  deleteProjectInfo,
  getProjectPreviewImageUrl,
} from '@/api/project/project-info'
```

替换为：

```ts
import {
  NCard,
  NButton,
  NSpace,
  NDataTable,
  NTag,
  NSpin,
  NInput,
  NSelect,
  NPagination,
  NPopconfirm,
} from 'naive-ui'
import { h } from 'vue'
import { debounce } from 'lodash-es'
import ProjectFormModal from './ProjectFormModal.vue'
import ProjectPreviewImage from './components/ProjectPreviewImage.vue'
import {
  getProjectInfoPage,
  deleteProjectInfo,
} from '@/api/project/project-info'
```

- [ ] **Step 2: 修改预览图列 render**

找到预览图列定义（第 117-144 行附近），将整段：

```ts
  {
    title: '预览图',
    key: 'previewImage',
    width: 100,
    render: row => {
      const src = row.sign ? getProjectPreviewImageUrl(row.sign) : ''
      if (!src) return h('span', {}, { default: () => '-' })
      return h(
        NTooltip,
        {},
        {
          trigger: () =>
            h(NImage, {
              src,
              width: 48,
              height: 48,
              objectFit: 'cover',
              lazy: true,
              previewDisabled: false,
              style: 'border-radius: 6px; cursor: pointer;',
              fallbackSrc: '',
              onError: () => {},
            }),
          default: () => '点击预览大图',
        }
      )
    },
  },
```

替换为：

```ts
  {
    title: '预览图',
    key: 'previewImage',
    width: 100,
    render: row =>
      h(ProjectPreviewImage, {
        sign: row.sign,
        hasPreview: !!row.previewImage,
        width: 48,
        height: 48,
      }),
  },
```

- [ ] **Step 3: 类型检查**

Run: `npx vue-tsc --noEmit -p tsconfig.json 2>&1 | grep -i "project/index" | head -20`
Expected: 无输出（无与 index.vue 相关的新报错）。

- [ ] **（不单独 commit）**

---

### Task 4: 修复编辑弹窗 `ProjectFormModal.vue` 预览图显示与上传后刷新

**Files:**
- Modify: `src/views/project/project/ProjectFormModal.vue`

**Interfaces:**
- Consumes: `ProjectPreviewImage` 组件（Task 2 产出）

- [ ] **Step 1: 修改 script 的 import — 移除 `getProjectPreviewImageUrl`，新增 `ProjectPreviewImage`**

找到 import 块（第 114-136 行附近），将：

```ts
import {
  NForm,
  NFormItem,
  NInput,
  NInputNumber,
  NGrid,
  NGridItem,
  NDatePicker,
  NUpload,
  NImage,
} from 'naive-ui'
import type { UploadFileInfo, FormInst, FormRules } from 'naive-ui'
import { CommonModal } from '@/components/common'
import {
  createProjectInfo,
  updateProjectInfo,
  getProjectInfoDetail,
  checkProjectSignUnique,
  uploadProjectPreviewImage,
  getProjectPreviewImageUrl,
} from '@/api/project/project-info'
import type { ProjectInfo } from '/#/type/project'
```

替换为：

```ts
import {
  NForm,
  NFormItem,
  NInput,
  NInputNumber,
  NGrid,
  NGridItem,
  NDatePicker,
  NUpload,
} from 'naive-ui'
import type { UploadFileInfo, FormInst, FormRules } from 'naive-ui'
import { CommonModal } from '@/components/common'
import ProjectPreviewImage from './components/ProjectPreviewImage.vue'
import {
  createProjectInfo,
  updateProjectInfo,
  getProjectInfoDetail,
  checkProjectSignUnique,
  uploadProjectPreviewImage,
} from '@/api/project/project-info'
import type { ProjectInfo } from '/#/type/project'
```

- [ ] **Step 2: 替换 `previewImageUrl` 为 `refreshKey`**

找到（第 157-158 行附近）：

```ts
/** 预览图上传状态 */
const uploadLoading = ref(false)
const previewImageUrl = ref('')
```

替换为：

```ts
/** 预览图上传状态 */
const uploadLoading = ref(false)
/** 预览图刷新键：上传成功后 bump，触发组件重新拉取 */
const refreshKey = ref(0)
```

- [ ] **Step 3: 修改 `resetForm` — 移除 `previewImageUrl` 赋值**

找到（第 195-207 行附近）：

```ts
function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    name: '',
    sign: '',
    startTime: undefined,
    endTime: undefined,
    sort: 0,
    remark: '',
    previewImage: undefined,
  })
  previewImageUrl.value = ''
}
```

替换为：

```ts
function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    name: '',
    sign: '',
    startTime: undefined,
    endTime: undefined,
    sort: 0,
    remark: '',
    previewImage: undefined,
  })
  refreshKey.value = 0
}
```

- [ ] **Step 4: 修改 `loadData` — 移除 `previewImageUrl` 赋值**

找到（第 210-230 行附近）：

```ts
async function loadData() {
  if (isEdit.value && props.initialData?.sign) {
    loading.value = true
    try {
      const { data } = await getProjectInfoDetail(props.initialData.sign)
      if (data) {
        Object.assign(formValue, data)
        // 设置预览图地址
        previewImageUrl.value = data.sign ? getProjectPreviewImageUrl(data.sign) : ''
      }
    } catch (error) {
      console.error('加载项目详情失败:', error)
      window.$message?.error('加载项目详情失败', { duration: 5000 })
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
  } else {
    resetForm()
  }
}
```

替换为：

```ts
async function loadData() {
  if (isEdit.value && props.initialData?.sign) {
    loading.value = true
    try {
      const { data } = await getProjectInfoDetail(props.initialData.sign)
      if (data) {
        Object.assign(formValue, data)
        // 预览图由 ProjectPreviewImage 组件根据 sign + hasPreview 自动拉取
      }
    } catch (error) {
      console.error('加载项目详情失败:', error)
      window.$message?.error('加载项目详情失败', { duration: 5000 })
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
  } else {
    resetForm()
  }
}
```

- [ ] **Step 5: 修改 `handleUpload` — 上传成功后 bump `refreshKey`**

找到（第 274-293 行附近）：

```ts
async function handleUpload({ file }: { file: UploadFileInfo }) {
  if (!formValue.sign) {
    window.$message?.warning('请先填写项目标识')
    return
  }
  if (!file.file) return

  uploadLoading.value = true
  try {
    await uploadProjectPreviewImage(formValue.sign, file.file)
    window.$message?.success('预览图上传成功')
    // 刷新预览图地址（添加时间戳避免缓存）
    previewImageUrl.value = `${getProjectPreviewImageUrl(formValue.sign)}?t=${Date.now()}`
  } catch (error) {
    console.error('预览图上传失败:', error)
    window.$message?.error('预览图上传失败')
  } finally {
    uploadLoading.value = false
  }
}
```

替换为：

```ts
async function handleUpload({ file }: { file: UploadFileInfo }) {
  if (!formValue.sign) {
    window.$message?.warning('请先填写项目标识')
    return
  }
  if (!file.file) return

  uploadLoading.value = true
  try {
    await uploadProjectPreviewImage(formValue.sign, file.file)
    window.$message?.success('预览图上传成功')
    // bump 刷新键，触发 ProjectPreviewImage 组件重新拉取
    refreshKey.value = Date.now()
  } catch (error) {
    console.error('预览图上传失败:', error)
    window.$message?.error('预览图上传失败')
  } finally {
    uploadLoading.value = false
  }
}
```

- [ ] **Step 6: 修改 template — 用 `ProjectPreviewImage` 替换 `NImage`**

找到 template 中的预览图区块（第 71-97 行附近）：

```html
        <NGridItem :span="2">
          <NFormItem label="预览图">
            <div class="preview-upload">
              <NUpload
                :max="1"
                accept="image/*"
                :show-file-list="false"
                :custom-request="handleUpload"
                :disabled="!formValue.sign || uploadLoading"
              >
                <NButton :loading="uploadLoading" :disabled="!formValue.sign">
                  {{ previewImageUrl ? '重新上传' : '上传图片' }}
                </NButton>
              </NUpload>
              <div v-if="!formValue.sign" class="upload-tip">请先填写项目标识后再上传</div>
              <div v-if="previewImageUrl" class="preview-wrapper">
                <NImage
                  :src="previewImageUrl"
                  width="200"
                  object-fit="contain"
                  fallback-src=""
                  style="border-radius: 8px; margin-top: 8px"
                />
              </div>
            </div>
          </NFormItem>
        </NGridItem>
```

替换为：

```html
        <NGridItem :span="2">
          <NFormItem label="预览图">
            <div class="preview-upload">
              <NUpload
                :max="1"
                accept="image/*"
                :show-file-list="false"
                :custom-request="handleUpload"
                :disabled="!formValue.sign || uploadLoading"
              >
                <NButton :loading="uploadLoading" :disabled="!formValue.sign">
                  {{ formValue.previewImage ? '重新上传' : '上传图片' }}
                </NButton>
              </NUpload>
              <div v-if="!formValue.sign" class="upload-tip">请先填写项目标识后再上传</div>
              <div class="preview-wrapper">
                <ProjectPreviewImage
                  :sign="formValue.sign"
                  :has-preview="!!formValue.previewImage"
                  :refresh-key="refreshKey"
                  :width="200"
                  :height="120"
                  previewable
                />
              </div>
            </div>
          </NFormItem>
        </NGridItem>
```

- [ ] **Step 7: 类型检查**

Run: `npx vue-tsc --noEmit -p tsconfig.json 2>&1 | grep -iE "ProjectFormModal|project/index" | head -20`
Expected: 无输出（无与这两个文件相关的新报错）。

---

### Task 5: 全局类型检查与构建验证

**Files:** 无文件改动，仅验证

- [ ] **Step 1: 全量类型检查**

Run: `npx vue-tsc --noEmit -p tsconfig.json 2>&1 | tail -30`
Expected: 不应有与本次改动相关的报错（`project-info.ts`、`ProjectPreviewImage.vue`、`index.vue`、`ProjectFormModal.vue`）。项目里既有的其他报错可忽略，但需确认未引入新报错。

- [ ] **Step 2: 构建验证**

Run: `npx vite build 2>&1 | tail -20`
Expected: 构建成功，无 `getProjectPreviewImageUrl` 未定义之类的报错。

- [ ] **Step 3: 手动验证清单（启动 dev server 后）**

Run: `npm run dev`（后台运行，由用户在浏览器验证）

验证点：
1. 项目列表页加载，预览图列对有图的项目显示缩略图，无图项目显示占位图
2. 点击有预览图的项目行的"编辑"，弹窗内预览图正确显示
3. 在弹窗内上传新预览图，上传成功后预览图立即刷新
4. 新增项目时，未填标识前预览区显示"请先填写项目标识"
5. 填完标识后点上传，上传成功后预览图显示
6. 浏览器控制台无 `getProjectPreviewImageUrl is not defined` 之类报错

- [ ] **Step 4: 告知用户验证结果，由用户决定是否 commit**

向用户报告所有验证步骤的结果。根据用户偏好，不主动执行 git commit，让用户自己提交。

---

## Self-Review

**1. Spec coverage:**
- API 层删除注释函数 + 新增 `getProjectPreviewImage` → Task 1 ✓
- 新建 `ProjectPreviewImage.vue` 组件（props/拉取/清理/占位图）→ Task 2 ✓
- 表格页 `index.vue` 修复预览图列 → Task 3 ✓
- 表单弹窗 `ProjectFormModal.vue` 修复显示 + 上传后刷新 → Task 4 ✓
- 全局类型检查与构建验证 → Task 5 ✓

**2. Placeholder scan:** 无 TBD/TODO，所有步骤含完整代码。

**3. Type consistency:**
- `getProjectPreviewImage(sign: string): Promise<Blob | null>` — Task 1 定义，Task 2 消费 ✓
- `ProjectPreviewImage` 组件 props（`sign`/`hasPreview`/`refreshKey`/`width`/`height`/`previewable`）— Task 2 定义，Task 3/4 消费 ✓
- `refreshKey: ref<number>` — Task 4 定义并 bump ✓
- `formValue.previewImage` 字段 — 来自 `ProjectInfo` 类型（已有），用作 `hasPreview` 判断 ✓
