# 项目预览图显示功能设计

**日期**: 2026-07-01
**状态**: 已确认

## 背景与问题

项目列表页已有预览图上传功能（`uploadProjectPreviewImage`），但显示功能存在阻断性缺陷：

1. **编译错误**：`getProjectPreviewImageUrl` 在 `src/api/project/project-info.ts` 中已被注释掉（第 114-120 行），但 `index.vue` 和 `ProjectFormModal.vue` 仍 import 并使用它。
2. **鉴权缺陷**：即使取消注释，该函数返回的是 URL 字符串（如 `/siview/project/info/{sign}/preview`），直接用作 `<img src>` 无法携带 `Authorization: Bearer` 请求头，会导致 401。

后端接口 `GET /siview/project/info/{sign}/preview` 需要鉴权访问（参见 `backend-api.md`）。

## 已有可行模式

用户头像功能（`getUserAvatar` + `useUserInfo.loadAvatar`）已跑通鉴权图片的完整链路：

- API 层用 `http.request<Blob>({ responseType: 'blob' })` 拉取（拦截器自动注入 token）
- 用 `URL.createObjectURL(blob)` 转为可绑定地址
- 卸载时 `URL.revokeObjectURL()` 清理

本方案直接复用该模式。

## 设计

### API 层改动

**文件**: `src/api/project/project-info.ts`

删除注释掉的 `getProjectPreviewImageUrl`，新增 `getProjectPreviewImage`：

```ts
/**
 * 获取项目预览图（Blob）
 * @param sign 项目标识
 */
export async function getProjectPreviewImage(sign: string): Promise<Blob | null> {
  try {
    const blob = await http.request<Blob>({
      url: `${PREFIX}/${sign}/preview`,
      method: 'GET',
      responseType: 'blob',
    }, { showErrorMessage: false })
    return blob instanceof Blob ? blob : null
  } catch {
    return null
  }
}
```

- 对齐 `getUserAvatar`（`src/api/system/user.ts:12-28`）的签名与错误处理
- `showErrorMessage: false`：预览图加载失败不弹全局错误提示（静默回退到占位图）

### 新建 `ProjectPreviewImage.vue` 组件

**文件**: `src/views/project/project/components/ProjectPreviewImage.vue`

**Props**:

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `sign` | `string` | `''` | 项目标识；为空时显示"请先填写项目标识"提示 |
| `hasPreview` | `boolean` | `false` | 是否已有预览图（依据 `previewImage` 字段）；为 false 时不发请求，显示占位图 |
| `refreshKey` | `number` | `0` | 刷新键；值变化时强制重新拉取（上传成功后触发） |
| `width` | `number` | `48` | 图片显示宽度（px） |
| `height` | `number` | `48` | 图片显示高度（px） |
| `previewable` | `boolean` | `true` | 是否支持点击预览大图（NImage preview） |

**内部状态**:
- `objectUrl: ref<string>('')` — 当前 object URL
- `loading: ref<boolean>(false)` — 拉取中状态

**拉取逻辑**:
- watch `[() => props.sign, () => props.hasPreview, () => props.refreshKey]`
- 触发条件：`sign` 有值，且 (`hasPreview` 为 true 或 `refreshKey > 0`)
- 流程：
  1. 若 `objectUrl` 有值，先 `URL.revokeObjectURL()` 清理旧的
  2. 设 `loading = true`
  3. 调 `getProjectPreviewImage(sign)`
  4. 成功且 `blob.size > 0`：`objectUrl = URL.createObjectURL(blob)`
  5. 失败或空 blob：`objectUrl = ''`（回退到占位图）
  6. `loading = false`

**清理逻辑**:
- `onBeforeUnmount`：若 `objectUrl` 有值，`URL.revokeObjectURL()` 清理
- 每次重新拉取前也清理旧的

**渲染**:
- `sign` 为空：显示"请先填写项目标识"文字（仅表单弹窗新增模式会出现）
- `hasPreview` 为 false 且 `refreshKey === 0`：显示占位图（灰色方块 + 图标 + "暂无预览图"）
- `loading` 为 true：显示 NSpin
- `objectUrl` 有值：显示 NImage（`preview-disabled` 取反于 `previewable`，`object-fit: cover`）
- `objectUrl` 为空且非上述情况：显示占位图

### 表格页改动

**文件**: `src/views/project/project/index.vue`

- 删除 `getProjectPreviewImageUrl` 的 import
- 删除 `NImage`、`NTooltip` 的 import（不再直接用）
- 预览图列 render 改为：

```ts
{
  title: '预览图',
  key: 'previewImage',
  width: 100,
  render: row => h(ProjectPreviewImage, {
    sign: row.sign,
    hasPreview: !!row.previewImage,
    width: 48,
    height: 48,
  }),
}
```

### 表单弹窗改动

**文件**: `src/views/project/project/ProjectFormModal.vue`

- 删除 `getProjectPreviewImageUrl` 的 import
- 删除 `previewImageUrl` ref
- 新增 `refreshKey: ref(0)` — 上传成功后 bump
- 模板替换为：

```html
<ProjectPreviewImage
  :sign="formValue.sign"
  :has-preview="!!formValue.previewImage"
  :refresh-key="refreshKey"
  :width="200"
  :height="120"
  previewable
/>
```

- `loadData()` 中：删除 `previewImageUrl.value = ...` 赋值（组件会自动根据 sign + hasPreview 拉取）
- `handleUpload()` 成功后：

```ts
refreshKey.value = Date.now()
```

- `resetForm()` 中：`refreshKey.value = 0`（重置状态）

### 常量管理

预览图相关参数（默认尺寸 48x48 / 200x120）作为组件 props 的默认值，不单独建枚举文件 — 仅此组件使用，避免过度抽象。表格列宽（100）沿用现有定义。

## 影响范围

| 文件 | 改动类型 |
|------|----------|
| `src/api/project/project-info.ts` | 删除注释函数，新增 `getProjectPreviewImage` |
| `src/views/project/project/components/ProjectPreviewImage.vue` | 新建 |
| `src/views/project/project/index.vue` | 修复预览图列 |
| `src/views/project/project/ProjectFormModal.vue` | 修复预览图显示与上传后刷新 |

## 不做的事

- 不修改卡片视图（`project-card`）：当前未使用预览图，不在本次范围
- 不新增单独的 hook：组件已封装全部逻辑，无其他复用场景
- 不新增枚举文件：预览图相关参数作为 props 默认值即可
