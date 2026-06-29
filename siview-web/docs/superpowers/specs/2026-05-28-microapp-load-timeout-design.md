# 子应用加载超时和取消机制设计文档

**日期**: 2026-05-28
**项目**: SiView 微前端架构
**版本**: v1.0

---

## 一、需求概述

### 1.1 功能需求

当基座应用加载子应用时，需要实现：
1. **超时机制**：如果指定时间内（默认30秒）加载失败，停止加载并自动返回首页
2. **后退取消机制**：用户点击浏览器后退时，取消加载并停止转圈圈

### 1.2 设计原则

- **可配置超时**：超时时间从 settings 中读取，便于调整
- **简洁处理**：超时时自动返回首页并显示提示；后退时仅停止加载不显示提示
- **集中管理**：超时和取消逻辑集中在路由守卫中处理

---

## 二、技术方案

### 2.1 方案选择

采用**在 microAppGuard 中添加超时和后退监听**的方案：

- 超时计时器在路由守卫中启动和管理
- 使用 `popstate` 事件监听浏览器后退
- 与现有加载流程紧密结合，改动最小

### 2.2 核心流程

```
用户点击加载子应用
    ↓
microAppGuard.beforeEach 检测子应用路由
    ↓
启动超时计时器（从 settings 读取超时时间）
    ↓
显示 loadingBar + 设置 LOADING 状态
    ↓
┌─────────────────────────────────────────┐
│  等待子应用加载                          │
│  - 正常完成 → 清除计时器 + finish loading │
│  - 超时 → 停止加载 + 返回首页 + 提示      │
│  - 用户后退 → 停止加载 + 清除状态         │
└─────────────────────────────────────────┘
```

---

## 三、实现细节

### 3.1 Settings 配置

**文件位置**: `main/siview-center/src/settings.ts`

新增 `microAppSetting` 配置：

```typescript
export const microAppSetting = {
  /** 子应用加载超时时间（毫秒），默认 30秒 */
  loadTimeout: 30000,
}
```

**说明**:
- 超时时间单位为毫秒
- 默认值 30000ms（30秒）
- 可通过修改配置文件调整

### 3.2 microAppStore 添加取消方法

**文件位置**: `main/siview-center/src/store/modules/microApp.ts`

**新增 state**:
```typescript
cancelLoadTimer: null as NodeJS.Timeout | null,
```

**新增 actions**:
```typescript
/** 设置超时计时器 */
setCancelLoadTimer(timer: NodeJS.Timeout | null) {
  this.cancelLoadTimer = timer
},

/** 取消子应用加载 */
cancelLoad(appKey: string) {
  // 1. 清除超时计时器
  if (this.cancelLoadTimer) {
    clearTimeout(this.cancelLoadTimer)
    this.cancelLoadTimer = null
  }
  
  // 2. 停止 loadingBar
  window.$loadingBar?.finish()
  
  // 3. 设置状态为未加载
  this.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.NOT_LOADED)
  
  // 4. 清除激活状态
  if (this.activeAppKey === appKey) {
    this.setActiveApp('')
  }
},
```

### 3.3 microAppGuard 核心逻辑

**文件位置**: `main/siview-center/src/router/guards/microAppGuard.ts`

**1. 启动超时计时器**（在 beforeEach 中）:

```typescript
if (currentStatus === MicroAppLoadStatusEnum.LOADING) {
  window.$loadingBar?.start()
  
  // 启动超时计时器
  const timeout = microAppSetting.loadTimeout
  const timer = setTimeout(() => {
    // 超时处理
    microAppStore.cancelLoad(potentialAppKey)
    window.$message?.warning('子应用加载超时，已返回首页')
    router.push(DEFAULT_ROUTE_AFTER_LOGIN)
  }, timeout)
  
  microAppStore.setCancelLoadTimer(timer)
}
```

**2. 监听后退事件**（在 guard 初始化时）:

```typescript
// 监听浏览器后退
window.addEventListener('popstate', () => {
  if (microAppStore.getActiveAppKey) {
    const appKey = microAppStore.getActiveAppKey
    const status = microAppStore.getAppLoadStatus(appKey)
    
    if (status === MicroAppLoadStatusEnum.LOADING) {
      // 取消加载
      microAppStore.cancelLoad(appKey)
    }
  }
})
```

**3. 清除计时器（加载成功时）**:

在 lifecycle.ts 的 `afterMount` 钩子中：

```typescript
afterMount: [
  (app: LoadableApp<ObjectType>) => {
    // 清除超时计时器
    if (microAppStore.cancelLoadTimer) {
      clearTimeout(microAppStore.cancelLoadTimer)
      microAppStore.setCancelLoadTimer(null)
    }
    // ... 原有逻辑
  },
],
```

---

## 四、涉及文件清单

| 文件 | 操作 | 说明 |
|------|------|------|
| `main/siview-center/src/settings.ts` | 修改 | 添加 microAppSetting.loadTimeout 配置 |
| `main/siview-center/src/store/modules/microApp.ts` | 修改 | 添加 cancelLoadTimer state 和 cancelLoad action |
| `main/siview-center/src/router/guards/microAppGuard.ts` | 修改 | 添加超时计时器和 popstate 监听 |
| `main/siview-center/src/plugins/micro-frontend/lifecycle.ts` | 修改 | afterMount 中清除计时器 |

---

## 五、测试要点

### 5.1 功能测试

1. **超时测试**：
   - 启动基座应用
   - 访问子应用路由
   - 模拟子应用加载延迟（超过30秒）
   - 验证：自动返回首页 + 显示"子应用加载超时"提示

2. **后退取消测试**：
   - 启动基座应用
   - 点击加载子应用
   - 在加载过程中点击浏览器后退
   - 验证：加载动画停止 + 状态清除

3. **正常加载测试**：
   - 启动基座应用
   - 加载子应用
   - 在超时前成功加载
   - 验证：计时器正确清除 + 无超时提示

### 5.2 配置测试

1. **超时时间调整**：
   - 修改 settings 中的 loadTimeout 为其他值
   - 验证超时按新配置触发

---

## 六、注意事项

1. **计时器清理**：必须在加载成功、超时、后退三种情况下都清除计时器，避免内存泄漏
2. **popstate 监听**：监听器应在应用生命周期中添加，避免重复添加
3. **状态一致性**：取消加载后必须清除 activeAppKey 和 loadStatus，避免状态残留