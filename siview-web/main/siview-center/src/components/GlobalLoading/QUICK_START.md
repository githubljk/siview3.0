# GlobalLoading 快速开始指南

## 📋 目录

1. [简介](#简介)
2. [安装与配置](#安装与配置)
3. [基本用法](#基本用法)
4. [常见场景](#常见场景)
5. [最佳实践](#最佳实践)
6. [故障排除](#故障排除)

## 简介

GlobalLoading 是一个全局加载状态组件，用于在页面需要显示加载状态时展示全屏的转圈加载动画。

**主要特点：**

- 🎯 简单易用，全局可用
- 🎨 可自定义提示文字
- ✨ 平滑的淡入淡出动画
- 🔒 TypeScript 类型支持
- 📱 响应式设计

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

## 安装与配置

组件已集成到项目中，无需额外安装。只需确保以下文件存在：

```
src/
├── components/
│   └── GlobalLoading/
│       ├── index.vue
│       └── index.ts
├── App.vue
└── typings/
    └── global.d.ts
```

## 基本用法

### 最简单的使用

```typescript
// 开始加载
window.$loading.start()

// 停止加载
window.$loading.stop()
```

### 自定义提示文字

```typescript
// 开始加载并显示提示
window.$loading.start('正在加载数据...')

// 停止加载
window.$loading.stop()
```

### 在异步操作中使用（推荐）

```typescript
async function fetchData() {
  window.$loading.start('正在获取数据...')
  try {
    const data = await api.getData()
    window.$message?.success('加载成功')
    return data
  } catch (error) {
    window.$message?.error('加载失败')
    throw error
  } finally {
    window.$loading.stop() // 确保一定会停止加载
  }
}
```

## 常见场景

### 1. 用户登录

```typescript
async function handleLogin(username, password) {
  window.$loading.start('正在登录...')
  try {
    await api.login({ username, password })
    window.$message?.success('登录成功')
    router.push('/dashboard')
  } catch (error) {
    window.$message?.error('登录失败')
  } finally {
    window.$loading.stop()
  }
}
```

### 2. 文件上传

```typescript
async function uploadFile(file) {
  window.$loading.start(`正在上传: ${file.name}`)
  try {
    await api.uploadFile(file)
    window.$message?.success('上传成功')
  } catch (error) {
    window.$message?.error('上传失败')
  } finally {
    window.$loading.stop()
  }
}
```

### 3. 批量操作

```typescript
async function batchDelete(ids) {
  window.$loading.start(`正在删除 ${ids.length} 条数据...`)
  try {
    await api.batchDelete(ids)
    window.$message?.success('删除成功')
  } catch (error) {
    window.$message?.error('删除失败')
  } finally {
    window.$loading.stop()
  }
}
```

### 4. 数据导出

```typescript
async function exportData(params) {
  window.$loading.start('正在生成导出文件...')
  try {
    const file = await api.exportData(params)
    downloadFile(file)
    window.$message?.success('导出成功')
  } catch (error) {
    window.$message?.error('导出失败')
  } finally {
    window.$loading.stop()
  }
}
```

### 5. 在 Vue 组件中使用

```vue
<script setup lang="ts">
const handleSubmit = async () => {
  window.$loading.start('正在提交表单...')
  try {
    await submitForm(formData)
    window.$message?.success('提交成功')
  } catch (error) {
    window.$message?.error('提交失败')
  } finally {
    window.$loading.stop()
  }
}
</script>

<template>
  <button @click="handleSubmit">提交</button>
</template>
```

## 最佳实践

### ✅ 使用 finally 块确保停止加载

```typescript
async function loadData() {
  window.$loading.start('加载中...')
  try {
    const data = await fetchData()
    return data
  } finally {
    window.$loading.stop() // 无论如何都会执行
  }
}
```

### ✅ 提供清晰的提示文字

```typescript
// ❌ 不推荐
window.$loading.start()

// ✅ 推荐
window.$loading.start('正在获取用户信息...')
```

### ✅ 避免在循环中频繁调用

```typescript
// ❌ 不推荐
for (const item of items) {
  window.$loading.start()
  await process(item)
  window.$loading.stop()
}

// ✅ 推荐
window.$loading.start('正在处理...')
try {
  for (const item of items) {
    await process(item)
  }
} finally {
  window.$loading.stop()
}
```

### ✅ 配合消息提示使用

```typescript
async function operation() {
  window.$loading.start('处理中...')
  try {
    await doSomething()
    window.$message?.success('操作成功')
  } catch (error) {
    window.$message?.error('操作失败')
  } finally {
    window.$loading.stop()
  }
}
```

### ✅ 创建包装函数（高级）

```typescript
function withLoading<T>(asyncFn: () => Promise<T>, message = '加载中...'): Promise<T> {
  window.$loading.start(message)
  return asyncFn().finally(() => {
    window.$loading.stop()
  })
}

// 使用
const data = await withLoading(() => api.getData(), '获取数据中...')
```

## 故障排除

### 问题 1: Loading 不显示

**可能原因：**

- 组件未正确引入到 App.vue
- 调用时机过早，组件还未挂载

**解决方案：**

1. 检查 `App.vue` 中是否已引入 `GlobalLoading` 组件
2. 使用可选链操作符 `?.` 避免报错：
   ```typescript
   window.$loading?.start()
   ```

### 问题 2: Loading 一直不消失

**可能原因：**

- 忘记调用 `stop()` 方法
- 异步操作出错，跳过了 `finally` 块

**解决方案：**

```typescript
// 确保使用 finally 块
async function operation() {
  window.$loading.start()
  try {
    await doSomething()
  } finally {
    window.$loading.stop() // 一定会执行
  }
}
```

### 问题 3: Loading 被其他元素遮挡

**可能原因：**

- 其他元素的 `z-index` 更高

**解决方案：**
修改组件样式，提高 `z-index`：

```css
.sv-global-loading {
  z-index: 10000;
}
```

### 问题 4: 在路由守卫中使用报错

**原因：**
路由守卫执行时，组件可能还未完全挂载

**解决方案：**
使用可选链操作符：

```typescript
router.beforeEach(() => {
  window.$loading?.start()
})

router.afterEach(() => {
  window.$loading?.stop()
})
```

## API 参考

### start(message?)

开始显示加载状态

**参数：**

- `message` (string, 可选): 加载提示文字，默认为 `'加载中...'`

**返回值：** void

**示例：**

```typescript
window.$loading.start()
window.$loading.start('正在处理...')
```

### stop()

停止显示加载状态

**参数：** 无

**返回值：** void

**示例：**

```typescript
window.$loading.stop()
```

## 相关资源

- [完整文档](./README.md)
- [使用示例](./examples.ts)
- [组件源码](./index.vue)

## 获取帮助

如有问题，请：

1. 查看完整文档
2. 参考使用示例
3. 联系团队成员

---

**最后更新：** 2025-01-10
