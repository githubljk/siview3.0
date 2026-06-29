---
name: 应用分支进入按钮设计
description: 在应用分支页面操作列增加进入按钮，点击后动态加载子应用
type: project
---

# 应用分支进入按钮设计

## 背景

应用分支页面（`/siview-base/system/app-branch`）展示了所有应用的分支信息，每个分支都有自己的入口地址（url）。用户需要一个便捷的方式从分支页面直接进入对应的子应用。

## 需求

1. 在应用分支页面的操作列增加"进入"按钮
2. 所有分支（主分支和普通分支）都显示进入按钮
3. 点击进入按钮后：
   - 跳转到统一路由 `/siview-base/:appKey`
   - 使用当前分支的 url 作为子应用入口地址
4. 切换不同分支时，卸载现有子应用并重新注册
5. 不限制权限，所有用户都可以点击进入（包括私有分支）

## 技术方案

采用动态重注册方式：

### 核心流程

```
点击进入按钮
    ↓
检查子应用是否已注册
    ↓ (已注册且不同url)
卸载现有子应用
    ↓
使用当前分支 url 构建配置
    ↓
注册子应用到 qiankun
    ↓
跳转到 /siview-base/:appKey
```

### 实现细节

#### 1. 界面修改

**文件**: `src/views/app/app-branch/index.vue`

操作列按钮顺序：
```
| 进入 | 编辑 | 禁用/启用 | 删除 |
```

进入按钮：
- 位置：在编辑按钮之前
- 样式：`type="primary"`, `size="small"`, `quaternary`
- 点击处理函数：`handleEnterBranch(row)`

#### 2. 新增卸载重注册函数

**文件**: `src/plugins/micro-frontend/registerApps.ts`

新增函数 `unloadAndRegisterMicroApp`:
```typescript
interface EnterBranchParams {
  appKey: string;
  branchUrl: string;
  branchId?: string;
  branchName?: string;
}

async function unloadAndRegisterMicroApp(
  params: EnterBranchParams,
  vueApp: VueApp
): Promise<boolean>
```

实现逻辑：
1. 从 microAppStore 获取已注册的子应用列表
2. 如果该 appKey 已注册：
   - 检查当前使用的 entry 是否与新 url 相同
   - 如果不同，调用 qiankun 的 unload 应用 API
3. 构建子应用配置（使用分支的 url 作为 entry）
4. 调用 registerMicroApps 注册子应用
5. 更新 microAppStore 状态

#### 3. 与路由守卫配合

现有路由守卫 `router-guards.ts` 已处理子应用加载：
- 进入按钮先完成注册，再跳转路由
- 路由守卫检测到子应用已注册，直接放行

不需要修改路由守卫逻辑。

#### 4. 加载状态处理

进入按钮点击后：
- 按钮显示 loading 状态（使用 NButton 的 loading 属性）
- 设置 microAppStore 的加载状态为 LOADING
- 子应用挂载完成后状态变为 LOADED

### 涉及文件

| 文件 | 修改内容 |
|------|----------|
| `src/views/app/app-branch/index.vue` | 添加进入按钮和点击处理函数 |
| `src/plugins/micro-frontend/registerApps.ts` | 新增卸载重注册函数 |
| `src/store/modules/microApp.ts` | 可能需要添加 entry 记录（可选） |

### 注意事项

1. qiankun 子应用卸载需要正确处理，避免内存泄漏
2. 分支 url 可能是无效地址，需要错误处理
3. 与现有路由守卫逻辑协调，避免重复注册

## 验收标准

1. 应用分支页面操作列显示"进入"按钮
2. 点击进入按钮后能正确跳转到子应用路由
3. 不同分支使用不同的入口地址加载子应用
4. 切换同一应用的不同分支时，子应用能正确卸载重载
5. 进入按钮显示加载状态，加载失败有错误提示