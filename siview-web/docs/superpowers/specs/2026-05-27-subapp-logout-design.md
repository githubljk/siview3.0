# 子应用退出登录通知基座设计文档

**日期**: 2026-05-27
**项目**: SiView 微前端架构
**版本**: v1.0

---

## 一、需求概述

### 1.1 功能需求

当子应用点击头像退出登录时，需要：
1. 清除子应用用户信息（token、用户数据、store 状态）
2. 通知基座应用清除基座用户信息
3. 自动跳转到基座应用的登录页，重新登录

### 1.2 设计原则

- **职责分离**：子应用管理子应用状态，基座管理基座状态
- **清除顺序**：先清除子应用状态，再通知基座清除
- **统一跳转**：由基座统一跳转到基座登录页
- **兼容独立运行**：子应用独立运行时，自己处理退出逻辑

---

## 二、技术方案

### 2.1 方案选择

采用**基座下发 logout 方法 + 子应用调用**的方案：

- 基座应用在 props 中下发 `logout` 钩子函数
- 子应用保存并调用该钩子函数
- 符合现有架构模式（已使用 `goToHomePage` 钩子）

### 2.2 核心流程

```
用户点击子应用头像退出
    ↓
子应用 logout() 执行
    ↓
1. 清除子应用状态（token、用户信息、store）
2. 调用基座下发的 logout() 钩子
    ↓
基座 logout() 钩子执行
    ↓
1. 清除基座状态（token、用户信息、store）
2. 调用后端 logout API
3. 跳转到基座登录页
```

---

## 三、实现细节

### 3.1 基座应用修改

**文件位置**: `main/siview-center/src/plugins/micro-frontend/config.ts`

**修改内容**: 在 `buildMicroAppConfig` 函数的 props 中添加 `logout` 钩子函数

```typescript
props: {
  ...DEFAULT_MICRO_APP_CONFIG,
  appInfo: app,
  appName: appName,
  menus: menus,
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
}
```

**说明**:
- 直接调用基座 `userStore.logout()`
- 基座的 `logout` 方法已包含清除所有状态和跳转登录页的逻辑
- 无需额外处理，保持基座现有逻辑不变

### 3.2 子应用接收钩子

**文件位置**: `subs/siview-iot/src/store/modules/subAppInfo.ts`

**修改内容**:

1. 在 `initFromBaseApp` 方法中保存 logout 钩子：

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

2. 在 getters 中添加获取方法：

```typescript
/** 获取基座下发的 logout 钩子函数 */
getLogout(): Function | undefined {
  return this.baseMethods['logout']
},

/** 是否有基座下发的 logout 钩子函数 */
hasLogout(): boolean {
  return !!this.baseMethods['logout']
},
```

### 3.3 子应用修改 logout 方法

**文件位置**: `subs/siview-iot/src/store/modules/user.ts`

**修改内容**: 重构 `logout` 方法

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

**关键点**:
- 先调用 `this.clear()` 清除子应用状态
- 不调用子应用的后端 logout API（避免重复调用，基座会统一调用）
- 检查是否有基座 logout 钩子，决定后续处理方式
- 独立运行时保持原有逻辑不变

---

## 四、涉及文件清单

| 应用类型 | 文件路径 | 修改内容 |
|---------|---------|---------|
| 基座应用 | `main/siview-center/src/plugins/micro-frontend/config.ts` | 在 props 中添加 logout 钩子 |
| 子应用 | `subs/siview-iot/src/store/modules/subAppInfo.ts` | 保存 logout 钩子 + 添加 getters |
| 子应用 | `subs/siview-iot/src/store/modules/user.ts` | 重构 logout 方法 |

---

## 五、测试要点

### 5.1 功能测试

1. **qiankun 环境测试**：
   - 子应用点击退出登录
   - 检查子应用 token 是否清除
   - 检查基座 token 是否清除
   - 检查是否跳转到基座登录页
   - 检查是否显示退出成功提示

2. **独立运行测试**：
   - 子应用独立运行点击退出登录
   - 检查子应用 token 是否清除
   - 检查是否跳转到子应用登录页
   - 检查是否显示退出成功提示

### 5.2 异常测试

1. **基座钩子未下发**：
   - 测试子应用是否能正确判断并使用备用逻辑

2. **网络异常**：
   - 测试后端 logout API 调用失败时的处理

---

## 六、注意事项

1. **避免重复调用 API**：子应用不再单独调用 logout API，由基座统一调用
2. **保持独立运行兼容**：子应用独立运行时必须能正常退出
3. **清除顺序**：必须先清除子应用状态，再通知基座
4. **用户体验**：退出过程中显示 loading 提示，完成后显示成功提示