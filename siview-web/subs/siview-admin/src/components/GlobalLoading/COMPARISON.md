# Loading 组件对比指南

## 📌 概述

项目中有两种全局加载组件，各有不同的用途和适用场景。本文档详细介绍它们的区别和使用方法。

---

## 🔍 两个组件对比

### 1. $loading (GlobalLoading)

**类型：** 全屏加载（转圈圈）

**位置：** `src/components/GlobalLoading/index.vue`

**特点：**

- ✅ 全屏遮罩 + 转圈动画
- ✅ 阻止用户操作
- ✅ 可自定义提示文字
- ✅ 适合耗时较长的操作

**API：**

```typescript
window.$loading.start(message?: string)  // 开始加载
window.$loading.stop()                     // 停止加载
```

**使用示例：**

```typescript
// 开始加载
window.$loading.start('正在导出数据...')

// 执行操作
await exportData()

// 停止加载
window.$loading.stop()
```

---

### 2. $loadingBar (LoadingBar)

**类型：** 顶部进度条

**位置：** `src/components/LoadingContent/index.vue`

**特点：**

- ✅ 顶部进度条
- ✅ 不阻止用户操作
- ✅ 轻量级，视觉友好
- ✅ 适合快速切换和轻量级操作

**API：**

```typescript
window.$loadingBar.start() // 开始进度条
window.$loadingBar.finish() // 完成进度条
window.$loadingBar.error() // 显示错误状态
window.$loadingBar.loadingBar.errorContent = '错误信息' // 设置错误信息
```

**使用示例：**

```typescript
// 开始进度条
window.$loadingBar.start()

// 执行操作
await loadData()

// 完成进度条
window.$loadingBar.finish()
```

---

## 📊 详细对比表

| 特性         | $loading        | $loadingBar        |
| ------------ | --------------- | ------------------ |
| **视觉效果** | 全屏转圈 + 遮罩 | 顶部进度条         |
| **用户交互** | 阻止所有操作    | 不阻止操作         |
| **适用场景** | 耗时较长的操作  | 路由切换、快速加载 |
| **提示文字** | 可自定义        | 无提示文字         |
| **错误状态** | 无专门方法      | 有 `error()` 方法  |
| **加载时间** | 1秒以上         | 1秒以内            |
| **实现库**   | 自定义组件      | Naive UI           |

---

## 🎯 使用场景建议

### 使用 $loading (GlobalLoading) 的场景

#### ✅ 推荐

1. **用户登录/退出**

   ```typescript
   window.$loading.start('正在登录...')
   await api.login()
   window.$loading.stop()
   ```

2. **文件上传/下载**

   ```typescript
   window.$loading.start(`正在上传: ${file.name}`)
   await uploadFile(file)
   window.$loading.stop()
   ```

3. **数据导出**

   ```typescript
   window.$loading.start('正在生成导出文件...')
   await exportData()
   window.$loading.stop()
   ```

4. **批量操作**

   ```typescript
   window.$loading.start(`正在删除 ${ids.length} 条数据...`)
   await batchDelete(ids)
   window.$loading.stop()
   ```

5. **耗时超过 1 秒的操作**
   ```typescript
   window.$loading.start('处理中...')
   await timeConsumingOperation()
   window.$loading.stop()
   ```

#### ❌ 不推荐

- 路由切换（使用 $loadingBar）
- 轻量级数据加载（使用 $loadingBar 或不显示加载）
- 快速表单提交（使用 $loadingBar）

---

### 使用 $loadingBar (LoadingBar) 的场景

#### ✅ 推荐

1. **路由切换**

   ```typescript
   router.beforeEach(() => {
     window.$loadingBar.start()
   })

   router.afterEach(() => {
     window.$loadingBar.finish()
   })
   ```

2. **轻量级数据加载**

   ```typescript
   window.$loadingBar.start()
   const data = await fetchData()
   window.$loadingBar.finish()
   ```

3. **页面初始化**

   ```typescript
   window.$loadingBar.start()
   await initPage()
   window.$loadingBar.finish()
   ```

4. **耗时少于 1 秒的操作**
   ```typescript
   window.$loadingBar.start()
   await quickOperation()
   window.$loadingBar.finish()
   ```

#### ❌ 不推荐

- 耗时较长的操作（使用 $loading）
- 需要阻止用户操作的场景（使用 $loading）
- 需要提示文字的场景（使用 $loading）

---

## 💡 实际应用示例

### 示例 1: 用户注册流程

```typescript
async function registerUser(userInfo: any) {
  // 1. 表单验证（不显示加载）
  if (!validateForm(userInfo)) {
    return
  }

  // 2. 提交表单（使用 loadingBar，轻量级）
  window.$loadingBar.start()
  try {
    await checkUsername(userInfo.username)
  } catch (error) {
    window.$loadingBar.error()
    return
  }

  // 3. 创建账户（使用 loading，耗时操作）
  window.$loading.start('正在创建账户...')
  try {
    await api.register(userInfo)
    window.$message.success('注册成功')
  } catch (error) {
    window.$message.error('注册失败')
  } finally {
    window.$loading.stop()
    window.$loadingBar.finish()
  }
}
```

### 示例 2: 数据列表操作

```typescript
// 加载列表 - 使用 loadingBar
async function loadList() {
  window.$loadingBar.start()
  try {
    const data = await api.getList()
    return data
  } finally {
    window.$loadingBar.finish()
  }
}

// 删除单项 - 不显示加载（快速操作）
async function deleteItem(id: number) {
  try {
    await api.deleteItem(id)
    window.$message.success('删除成功')
  } catch (error) {
    window.$message.error('删除失败')
  }
}

// 批量删除 - 使用 loading（耗时操作）
async function batchDelete(ids: number[]) {
  window.$loading.start(`正在删除 ${ids.length} 条数据...`)
  try {
    await api.batchDelete(ids)
    window.$message.success('删除成功')
  } catch (error) {
    window.$message.error('删除失败')
  } finally {
    window.$loading.stop()
  }
}

// 导出数据 - 使用 loading（耗时操作）
async function exportData() {
  window.$loading.start('正在生成导出文件...')
  try {
    await api.exportData()
    window.$message.success('导出成功')
  } catch (error) {
    window.$message.error('导出失败')
  } finally {
    window.$loading.stop()
  }
}
```

### 示例 3: 文件上传流程

```typescript
async function uploadFiles(files: File[]) {
  for (const file of files) {
    // 1. 验证文件（不显示加载）
    if (!validateFile(file)) {
      continue
    }

    // 2. 上传文件（使用 loading，耗时操作）
    window.$loading.start(`正在上传: ${file.name}`)
    try {
      await uploadFile(file)
      window.$message.success(`${file.name} 上传成功`)
    } catch (error) {
      window.$message.error(`${file.name} 上传失败`)
    } finally {
      window.$loading.stop()
    }
  }
}
```

---

## 🔧 最佳实践

### 1. 根据操作耗时选择合适的组件

```typescript
// ✅ 正确：快速操作使用 loadingBar
async function quickUpdate() {
  window.$loadingBar.start()
  await updateData()
  window.$loadingBar.finish()
}

// ✅ 正确：耗时操作使用 loading
async function heavyProcess() {
  window.$loading.start('正在处理...')
  await process()
  window.$loading.stop()
}
```

### 2. 避免频繁切换加载状态

```typescript
// ❌ 不推荐：循环中频繁调用
for (const item of items) {
  window.$loading.start()
  await process(item)
  window.$loading.stop()
}

// ✅ 推荐：循环外调用一次
window.$loading.start('正在批量处理...')
try {
  for (const item of items) {
    await process(item)
  }
} finally {
  window.$loading.stop()
}
```

### 3. 确保加载状态一定会停止

```typescript
// ✅ 正确：使用 finally
window.$loading.start()
try {
  await operation()
} finally {
  window.$loading.stop() // 一定会执行
}
```

### 4. 配合消息提示使用

```typescript
// ✅ 推荐：loading + message
window.$loading.start('操作中...')
try {
  await operation()
  window.$message.success('操作成功')
} catch (error) {
  window.$message.error('操作失败')
} finally {
  window.$loading.stop()
}
```

---

## 📚 相关文档

- [GlobalLoading 完整文档](./README.md)
- [GlobalLoading 快速开始](./QUICK_START.md)
- [GlobalLoading 使用示例](./examples.ts)

---

## ❓ 常见问题

### Q: 什么时候使用 $loading，什么时候使用 $loadingBar？

A: 简单判断：

- 操作耗时 **超过 1 秒** → 使用 `$loading`
- 操作耗时 **少于 1 秒** → 使用 `$loadingBar`
- 需要 **阻止用户操作** → 使用 `$loading`
- 需要 **流畅的视觉反馈** → 使用 `$loadingBar`

### Q: 可以同时使用两个组件吗？

A: 可以，但不推荐。同时使用会造成视觉混乱。

### Q: $loadingBar 的错误状态如何设置？

A:

```typescript
window.$loadingBar.error()
window.$loadingBar.loadingBar.errorContent = '操作失败'
```

### Q: $loading 可以显示进度百分比吗？

A: 当前版本不支持。如果需要显示进度，建议使用 $loadingBar 或自定义进度条组件。

---

**最后更新：** 2025-01-10
