# 子应用退出登录通知基座 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现子应用退出登录时清除子应用状态并通知基座清除基座状态，最后跳转到基座登录页

**Architecture:** 基座通过 props 下发 logout 钩子函数，子应用先清除自己状态再调用基座钩子，由基座统一处理后续清除和跳转

**Tech Stack:** Vue 3, Pinia, qiankun, TypeScript

---

## Task 1: 基座应用添加 logout 钩子函数

**Files:**
- Modify: `main/siview-center/src/plugins/micro-frontend/config.ts:207-220`

**Context:** 基座应用需要在下发给子应用的 props 中添加 logout 钩子函数，让子应用可以调用基座的退出登录逻辑。

- [ ] **Step 1: 在 config.ts 中导入 useUserStore**

打开文件 `main/siview-center/src/plugins/micro-frontend/config.ts`，在顶部导入区域添加：

```typescript
import { useUserStore } from '@/store/modules/user'
```

添加位置：在现有的 import 语句之后，大约第 5-6 行。

- [ ] **Step 2: 在 buildMicroAppConfig 函数的 props 中添加 logout 钩子**

找到 `buildMicroAppConfig` 函数中的 props 对象（约第 207-220 行），在 `goToHomePage` 之后添加 logout 钩子：

```typescript
props: {
  ...DEFAULT_MICRO_APP_CONFIG,
  appInfo: app,
  appName: appName,
  menus: menus,
  // 跳转到基座主页的钩子函数
  goToHomePage: () => {
    const targetPath = DEFAULT_ROUTE_AFTER_LOGIN
    console.log('[基座钩子] goToHomePage 导航到:', targetPath)
    window.$baseRouter?.push(targetPath)
  },
  // 新增：退出登录钩子函数
  logout: async () => {
    const userStore = useUserStore()
    console.log('[基座钩子] logout 被子应用调用')
    await userStore.logout()
  },
},
```

- [ ] **Step 3: 验证修改**

运行基座应用开发服务器，检查是否有编译错误：

```bash
cd main/siview-center && npm run dev
```

Expected: 无编译错误，应用正常启动

- [ ] **Step 4: 提交基座应用修改**

```bash
git add main/siview-center/src/plugins/micro-frontend/config.ts
git commit -m "feat(基座): 下发 logout 钩子函数给子应用

- 在 buildMicroAppConfig props 中添加 logout 钩子
- 子应用可调用该钩子通知基座退出登录

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 2: 子应用接收并保存 logout 钩子

**Files:**
- Modify: `subs/siview-iot/src/store/modules/subAppInfo.ts`

**Context:** 子应用需要在 subAppInfo store 中保存基座下发的 logout 钩子，并提供 getter 方法访问。

- [ ] **Step 1: 在 initFromBaseApp 方法中保存 logout 钩子**

打开文件 `subs/siview-iot/src/store/modules/subAppInfo.ts`，找到 `initFromBaseApp` 方法中保存 `goToHomePage` 的代码块（约第 192-194 行），在其后添加保存 logout 钩子的逻辑：

```typescript
// 保存跳转到基座主页的钩子函数
if (props?.goToHomePage && typeof props.goToHomePage === 'function') {
  this.baseMethods['goToHomePage'] = props.goToHomePage
}

// 新增：保存基座下发的 logout 钩子函数
if (props?.logout && typeof props.logout === 'function') {
  this.baseMethods['logout'] = props.logout
}
```

- [ ] **Step 2: 在 getters 中添加 getLogout 和 hasLogout**

找到 getters 对象（约第 78-162 行），在 `hasGoToHomePage` getter 之后添加：

```typescript
/** 是否有跳转到基座主页的钩子函数 */
hasGoToHomePage(): boolean {
  return !!this.baseMethods['goToHomePage']
},

/** 获取基座下发的 logout 钩子函数 */
getLogout(): Function | undefined {
  return this.baseMethods['logout']
},

/** 是否有基座下发的 logout 钩子函数 */
hasLogout(): boolean {
  return !!this.baseMethods['logout']
},
```

- [ ] **Step 3: 验证修改**

运行子应用开发服务器，检查是否有编译错误：

```bash
cd subs/siview-iot && npm run dev
```

Expected: 无编译错误，应用正常启动

- [ ] **Step 4: 提交子应用接收钩子的修改**

```bash
git add subs/siview-iot/src/store/modules/subAppInfo.ts
git commit -m "feat(子应用): 接收并保存基座下发的 logout 钩子

- 在 initFromBaseApp 中保存 logout 钩子
- 添加 getLogout 和 hasLogout getters

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 3: 子应用重构 logout 方法

**Files:**
- Modify: `subs/siview-iot/src/store/modules/user.ts:149-160`

**Context:** 重构子应用的 logout 方法，先清除子应用状态，然后调用基座的 logout 钩子（如果存在），独立运行时保持原有逻辑。

- [ ] **Step 1: 在 user.ts 中导入 useSubAppInfoStoreWithOut**

打开文件 `subs/siview-iot/src/store/modules/user.ts`，在顶部导入区域添加：

```typescript
import { useSubAppInfoStoreWithOut } from './subAppInfo'
```

添加位置：在现有的 import 语句之后，大约第 10-15 行。

- [ ] **Step 2: 重构 logout 方法**

找到 `logout` 方法（约第 149-160 行），将其替换为以下实现：

```typescript
/**
 * 登出
 */
async logout() {
  window.$loading.start('正在退出登录...')
  try {
    // 1. 清除子应用自己的状态（不调用后端 API，基座会调用）
    this.clear()
    window.$message.destroyAll()

    // 2. 调用基座下发的 logout 钩子（清除基座状态 + 跳转登录页）
    const subAppInfoStore = useSubAppInfoStoreWithOut()
    const baseLogout = subAppInfoStore.getLogout

    if (baseLogout) {
      // 在 qiankun 环境下，调用基座的 logout
      await baseLogout()
    } else {
      // 独立运行时，自己处理跳转
      window.$message.success('成功退出登录')
      toLoginPage()
    }
  } finally {
    window.$loading.stop()
  }
}
```

**关键变化说明：**
- 移除 `await doLogout()` 调用（不再调用子应用的后端 logout API）
- 移除成功提示（基座会显示）
- 添加判断逻辑：有基座钩子时调用基座，独立运行时自己处理

- [ ] **Step 3: 验证修改**

运行子应用开发服务器，检查是否有编译错误：

```bash
cd subs/siview-iot && npm run dev
```

Expected: 无编译错误，应用正常启动

- [ ] **Step 4: 提交子应用 logout 方法重构**

```bash
git add subs/siview-iot/src/store/modules/user.ts
git commit -m "refactor(子应用): 重构 logout 方法支持微前端架构

- 先清除子应用状态再调用基座 logout 钩子
- 移除子应用独立调用后端 logout API
- 独立运行时保持原有退出逻辑

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 4: 功能测试验证

**Files:**
- Test: 手动测试（无自动化测试文件）

**Context:** 在微前端环境和独立运行环境下测试退出登录功能。

- [ ] **Step 1: 启动基座和子应用开发服务器**

启动两个开发服务器：

```bash
# 终端 1 - 基座应用
cd main/siview-center && npm run dev

# 终端 2 - 子应用
cd subs/siview-iot && npm run dev
```

Expected: 两个应用都正常启动，无编译错误

- [ ] **Step 2: 在微前端环境下测试退出登录**

测试步骤：
1. 打开基座应用登录页，输入用户名密码登录
2. 点击应用卡片进入子应用
3. 在子应用中点击头像，点击"退出登录"
4. 点击确认对话框的"确定"按钮

Expected 结果：
- Loading 提示出现："正在退出登录..."
- 子应用状态被清除
- 基座状态被清除
- 显示提示："成功退出登录"
- 自动跳转到基座应用登录页

- [ ] **Step 3: 在独立运行环境下测试退出登录**

测试步骤：
1. 直接访问子应用开发服务器（不通过基座）
2. 登录子应用（如有登录页）
3. 点击头像，点击"退出登录"
4. 点击确认对话框的"确定"按钮

Expected 结果：
- Loading 提示出现："正在退出登录..."
- 子应用状态被清除
- 显示提示："成功退出登录"
- 跳转到子应用登录页

- [ ] **Step 4: 检查控制台日志**

查看浏览器控制台，确认日志输出正确：

Expected 日志：
- `[基座钩子] logout 被子应用调用`（微前端环境）
- `[SubAppInfo] 子应用信息初始化完成`（包含 baseMethods 有 logout）

---

## 完成标准

- [ ] 基座应用下发了 logout 钩子函数
- [ ] 子应用接收并保存了 logout 钩子
- [ ] 子应用 logout 方法正确调用基座钩子
- [ ] 微前端环境下退出登录功能正常
- [ ] 独立运行环境下退出登录功能正常
- [ ] 所有代码已提交到 git