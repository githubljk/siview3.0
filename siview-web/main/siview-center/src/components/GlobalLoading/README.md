# GlobalLoading 全局加载组件

## 简介

`GlobalLoading` 是一个全局的加载状态组件，用于在页面需要显示加载状态时展示全屏的转圈加载动画。该组件已自动挂载到 `window.$loading`，可以在项目的任何地方方便地调用。

## ⚠️ 重要说明

项目中有两种不同的加载组件，请注意区分使用：

| API                  | 组件                  | 用途         | 适用场景                             |
| -------------------- | --------------------- | ------------ | ------------------------------------ |
| `window.$loading`    | GlobalLoading         | 全屏转圈加载 | 耗时较长的操作（登录、上传、导出等） |
| `window.$loadingBar` | LoadingBar (Naive UI) | 顶部进度条   | 路由切换、轻量级加载                 |

**示例：**

```typescript
// 全屏加载 - 用于耗时操作
window.$loading.start('正在导出数据...')
await exportData()
window.$loading.stop()

// 顶部进度条 - 用于路由切换
window.$loadingBar.start()
await loadPageData()
window.$loadingBar.finish()
```

## 功能特性

- ✅ 全屏加载遮罩
- ✅ 可自定义加载提示文字
- ✅ 平滑的淡入淡出动画效果
- ✅ 高层级显示，不会被其他元素遮挡
- ✅ TypeScript 类型支持
- ✅ 简单易用的 API

## 快速开始

### 基本使用

```typescript
// 开始加载（使用默认提示文字）
window.$loading.start()

// 开始加载（自定义提示文字）
window.$loading.start('正在加载数据...')

// 停止加载
window.$loading.stop()
```

### 在异步操作中使用

```typescript
async function fetchData() {
  // 开始加载
  window.$loading.start('正在获取数据...')

  try {
    const data = await api.getData()
    console.log('数据获取成功', data)
    window.$message.success('数据加载完成')
  } catch (error) {
    console.error('数据获取失败', error)
    window.$message.error('数据加载失败')
  } finally {
    // 无论成功还是失败，都要停止加载
    window.$loading.stop()
  }
}
```

### 在 Vue 组件中使用

```typescript
<script setup lang="ts">
  const handleSubmit = async () => {
    window.$loading.start('正在提交表单...');
    try {
      await submitForm();
      window.$message.success('提交成功');
    } catch (error) {
      window.$message.error('提交失败');
    } finally {
      window.$loading.stop();
    }
  };
</script>
```

## API 说明

### window.$loading.start(message?)

开始显示加载状态。

**参数：**

- `message` (string, 可选): 加载提示文字，默认值为 `'加载中...'`

**返回值：**

- `void`

**示例：**

```typescript
window.$loading.start()
window.$loading.start('请稍候...')
```

### window.$loading.stop()

停止显示加载状态。

**参数：**

- 无

**返回值：**

- `void`

**示例：**

```typescript
window.$loading.stop()
```

## TypeScript 类型定义

组件已内置 TypeScript 类型支持，定义如下：

```typescript
declare interface GlobalLoadingApi {
  start: (message?: string) => void
  stop: () => void
}
```

## 组件配置

### 样式自定义

如需自定义样式，可以修改 `src/components/GlobalLoading/index.vue` 文件：

```vue
<style scoped>
.sv-global-loading {
  /* 自定义遮罩背景颜色 */
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9999;
}

.loading-spinner {
  /* 自定义加载圈大小 */
  width: 40px;
  height: 40px;
  /* 自定义边框颜色 */
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  /* 自定义动画速度 */
  animation: spin 0.8s linear infinite;
}

.loading-text {
  /* 自定义文字颜色 */
  color: #fff;
  /* 自定义文字大小 */
  font-size: 16px;
}
</style>
```

## 实际应用场景

### 1. 用户登录/退出

```typescript
async logout() {
  window.$loading.start('正在退出登录...');
  try {
    await doLogout();
    this.clear();
    toLoginPage();
  } finally {
    window.$loading.stop();
  }
}
```

### 2. 文件上传

```typescript
const handleUpload = async (file: File) => {
  window.$loading.start(`正在上传: ${file.name}`)
  try {
    await uploadFile(file)
    window.$message.success('上传成功')
  } catch (error) {
    window.$message.error('上传失败')
  } finally {
    window.$loading.stop()
  }
}
```

### 3. 批量操作

```typescript
const handleBatchDelete = async (ids: number[]) => {
  window.$loading.start(`正在删除 ${ids.length} 条数据...`)
  try {
    await batchDelete(ids)
    window.$message.success(`成功删除 ${ids.length} 条数据`)
  } catch (error) {
    window.$message.error('删除失败')
  } finally {
    window.$loading.stop()
  }
}
```

### 4. 数据导出

```typescript
const handleExport = async () => {
  window.$loading.start('正在生成导出文件...')
  try {
    const file = await exportData()
    downloadFile(file)
    window.$message.success('导出成功')
  } catch (error) {
    window.$message.error('导出失败')
  } finally {
    window.$loading.stop()
  }
}
```

## 注意事项

1. **配对使用**: `start()` 和 `stop()` 必须配对使用，否则加载状态会一直显示
2. **异常处理**: 建议在 `finally` 块中调用 `stop()`，确保加载状态一定会被清除
3. **层级问题**: 组件的 `z-index` 设置为 9999，通常不会被遮挡，如有特殊需求可调整
4. **性能考虑**: 避免在循环中频繁调用 `start()` 和 `stop()`
5. **用户体验**: 加载提示文字应简洁明了，帮助用户理解当前操作

## 常见问题

### Q: 为什么 loading 不显示？

A: 请检查以下几点：

1. 确保 `GlobalLoading` 组件已在 `App.vue` 中正确引入
2. 确认调用了 `start()` 方法
3. 检查浏览器控制台是否有错误

### Q: 如何修改加载动画的颜色？

A: 修改 `src/components/GlobalLoading/index.vue` 中的 CSS 样式：

```css
.loading-spinner {
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff; /* 修改这里改变颜色 */
}
```

### Q: 可以同时显示多个 loading 吗？

A: 不建议。`window.$loading` 是全局单例，同时调用多次 `start()` 只会显示一个。如果需要多个加载状态，建议使用其他方式。

### Q: loading 显示在其他元素下面怎么办？

A: 可以修改 `z-index` 值，确保它是最高的：

```css
.sv-global-loading {
  z-index: 10000; /* 增加层级 */
}
```

## 文件结构

```
src/
├── components/
│   └── GlobalLoading/
│       ├── index.vue       # 组件实现
│       └── index.ts        # 导出文件
├── App.vue                 # 应用入口（已引入组件）
└── typings/
    └── global.d.ts        # 全局类型定义
```

## 版本历史

- **v1.0.0** (2025-01-10)
  - 初始版本发布
  - 支持基础加载功能
  - 支持自定义提示文字
  - 添加 TypeScript 类型支持

## 技术栈

- Vue 3
- TypeScript
- CSS3 Animation

## 贡献

如有问题或建议，请提交 Issue 或 Pull Request。

## 许可证

MIT License
