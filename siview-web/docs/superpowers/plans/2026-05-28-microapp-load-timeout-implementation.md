# 子应用加载超时和取消机制 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现子应用加载超时机制（30秒超时返回首页）和后退取消机制（用户后退时停止加载）

**Architecture:** 在路由守卫中添加超时计时器和 popstate 监听，超时/后退时调用 store 的 cancelLoad 方法清除状态

**Tech Stack:** Vue 3, Pinia, Vue Router, TypeScript

---

## Task 1: Settings 添加超时配置

**Files:**
- Modify: `main/siview-center/src/settings.ts`

**Context:** 需要添加可配置的子应用加载超时时间，默认30秒。

- [ ] **Step 1: 查看 settings.ts 文件结构**

读取文件了解现有配置结构：

```bash
cat main/siview-center/src/settings.ts
```

- [ ] **Step 2: 添加 microAppSetting 配置**

在 settings.ts 文件末尾添加 microAppSetting：

```typescript
/**
 * 微前端应用配置
 */
export const microAppSetting = {
  /** 子应用加载超时时间（毫秒），默认 30秒 */
  loadTimeout: 30000,
}
```

- [ ] **Step 3: 验证修改**

检查 TypeScript 编译无错误：

```bash
cd main/siview-center && npm run dev
```

Expected: 无编译错误，应用正常启动

- [ ] **Step 4: 提交 settings 配置**

```bash
git add main/siview-center/src/settings.ts
git commit -m "feat(settings): 添加子应用加载超时配置

- 新增 microAppSetting.loadTimeout 配置项
- 默认超时时间 30000ms（30秒）

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 2: microAppStore 添加取消方法

**Files:**
- Modify: `main/siview-center/src/store/modules/microApp.ts`

**Context:** Store 需要添加 cancelLoadTimer 状态和 cancelLoad action，用于取消加载。

- [ ] **Step 1: 查看现有 store 结构**

读取文件了解现有 state 和 actions 结构：

```bash
cat main/siview-center/src/store/modules/microApp.ts | head -50
```

- [ ] **Step 2: 在 IMicroAppState 接口中添加 cancelLoadTimer**

找到 `IMicroAppState` 接口定义，添加新状态：

```typescript
export interface IMicroAppState {
  /** 子应用列表（从 getUserApps 获取） */
  childApps: App[]
  /** 当前激活的子应用 appKey */
  activeAppKey: string
  /** 子应用加载状态映射 */
  appLoadStatus: Record<string, MicroAppLoadStatusEnum>
  /** 子应用 entry 映射 */
  appEntryMap: Record<string, string>
  /** 是否正在初始化子应用 */
  initializing: boolean
  /** 取消加载的超时计时器 */
  cancelLoadTimer: NodeJS.Timeout | null
}
```

- [ ] **Step 3: 在 state 初始化中添加 cancelLoadTimer**

在 state 函数中添加初始值：

```typescript
state: (): IMicroAppState => ({
  childApps: [],
  activeAppKey: '',
  appLoadStatus: {},
  appEntryMap: {},
  initializing: false,
  cancelLoadTimer: null,
}),
```

- [ ] **Step 4: 在 actions 中添加 setCancelLoadTimer**

添加设置计时器的方法：

```typescript
/** 设置超时计时器 */
setCancelLoadTimer(timer: NodeJS.Timeout | null) {
  this.cancelLoadTimer = timer
},
```

- [ ] **Step 5: 在 actions 中添加 cancelLoad**

添加取消加载的方法（添加在 actions 对象末尾）：

```typescript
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

- [ ] **Step 6: 验证修改**

检查 TypeScript 编译无错误：

```bash
cd main/siview-center && npm run dev
```

Expected: 无编译错误，应用正常启动

- [ ] **Step 7: 提交 store 修改**

```bash
git add main/siview-center/src/store/modules/microApp.ts
git commit -m "feat(store): 添加子应用加载取消方法

- 新增 cancelLoadTimer state 用于存储超时计时器
- 新增 setCancelLoadTimer action 设置计时器
- 新增 cancelLoad action 取消加载并清除状态

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 3: microAppGuard 添加超时和后退监听

**Files:**
- Modify: `main/siview-center/src/router/guards/microAppGuard.ts`

**Context:** 路由守卫需要添加超时计时器启动和 popstate 事件监听。

- [ ] **Step 1: 查看现有 guard 结构**

读取完整文件：

```bash
cat main/siview-center/src/router/guards/microAppGuard.ts
```

- [ ] **Step 2: 在顶部添加 imports**

在现有 imports 后添加：

```typescript
import { microAppSetting } from '@/settings'
import { DEFAULT_ROUTE_AFTER_LOGIN } from '@/enums'
```

- [ ] **Step 3: 在 createMicroAppGuard 函数内添加 popstate 监听**

在 `microAppStore = useMicroAppStoreWithOut()` 之后添加 popstate 监听：

```typescript
export function createMicroAppGuard(router: Router): void {
  microAppStore = useMicroAppStoreWithOut()

  // 监听浏览器后退事件
  window.addEventListener('popstate', () => {
    const activeAppKey = microAppStore.getActiveAppKey
    if (activeAppKey) {
      const status = microAppStore.getAppLoadStatus(activeAppKey)
      if (status === MicroAppLoadStatusEnum.LOADING) {
        // 用户后退时取消加载
        microAppStore.cancelLoad(activeAppKey)
        console.log(`[微前端守卫] 用户后退，取消加载子应用: ${activeAppKey}`)
      }
    }
  })

  router.beforeEach(async (to: RouteLocationNormalized, _from: RouteLocationNormalized) => {
    // ... 现有代码
  })
```

- [ ] **Step 4: 在 beforeEach 中添加超时计时器**

找到检测到子应用的部分（`if (isChildApp)`），在设置 LOADING 状态后添加超时计时器：

```typescript
if (isChildApp) {
  // === 是子应用路由 ===
  // 设置当前激活的子应用
  microAppStore.setActiveApp(potentialAppKey)
  console.log(`[微前端守卫] 检测到子应用路由: ${potentialAppKey}, 设置 activeAppKey: ${microAppStore.activeAppKey}`)

  // 检查子应用加载状态
  const currentStatus = microAppStore.getAppLoadStatus(potentialAppKey)

  if (currentStatus === MicroAppLoadStatusEnum.LOADING) {
    window.$loadingBar?.start()

    // 启动超时计时器
    const timeout = microAppSetting.loadTimeout
    const timer = setTimeout(() => {
      // 超时处理
      microAppStore.cancelLoad(potentialAppKey)
      window.$message?.warning('子应用加载超时，已返回首页')
      router.push(DEFAULT_ROUTE_AFTER_LOGIN)
      console.log(`[微前端守卫] 子应用 ${potentialAppKey} 加载超时，已返回首页`)
    }, timeout)

    microAppStore.setCancelLoadTimer(timer)
    console.log(`[微前端守卫] 启动超时计时器: ${timeout}ms`)
  }

  if (currentStatus === MicroAppLoadStatusEnum.LOAD_ERROR) {
    console.error(`[微前端守卫] 子应用 ${potentialAppKey} 加载失败`)
  }

  // 放行，让 qiankun 处理子应用加载
  return true
}
```

- [ ] **Step 5: 验证修改**

检查 TypeScript 编译无错误：

```bash
cd main/siview-center && npm run dev
```

Expected: 无编译错误，应用正常启动

- [ ] **Step 6: 提交 guard 修改**

```bash
git add main/siview-center/src/router/guards/microAppGuard.ts
git commit -m "feat(guard): 添加子应用加载超时和后退取消机制

- 添加 popstate 事件监听，后退时取消加载
- 在 LOADING 状态时启动超时计时器
- 超时后自动返回首页并显示提示

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 4: lifecycle 添加清除计时器逻辑

**Files:**
- Modify: `main/siview-center/src/plugins/micro-frontend/lifecycle.ts`

**Context:** 子应用加载成功后需要清除超时计时器，避免计时器继续运行。

- [ ] **Step 1: 查看现有 lifecycle 结构**

读取文件了解 afterMount 钩子结构：

```bash
cat main/siview-center/src/plugins/micro-frontend/lifecycle.ts
```

- [ ] **Step 2: 在 afterMount 中添加清除计时器**

找到 `afterMount` 钩子数组，在第一个函数开头添加清除计时器逻辑：

```typescript
afterMount: [
  (app: LoadableApp<ObjectType>) => {
    console.log(`[生命周期] afterMount: ${app.name}`)

    // 清除超时计时器（加载成功）
    const timer = microAppStore.cancelLoadTimer
    if (timer) {
      clearTimeout(timer)
      microAppStore.setCancelLoadTimer(null)
      console.log(`[生命周期] 清除超时计时器，子应用 ${app.name} 加载成功`)
    }

    microAppStore.setAppLoadStatus(app.name, MicroAppLoadStatusEnum.LOADED)
    emitLifecycleEvent(MicroAppLifecycleEnum.AFTER_MOUNT, app.name, vueApp)
    return Promise.resolve()
  },
],
```

- [ ] **Step 3: 验证修改**

检查 TypeScript 编译无错误：

```bash
cd main/siview-center && npm run dev
```

Expected: 无编译错误，应用正常启动

- [ ] **Step 4: 提交 lifecycle 修改**

```bash
git add main/siview-center/src/plugins/micro-frontend/lifecycle.ts
git commit -m "feat(lifecycle): 子应用加载成功后清除超时计时器

- 在 afterMount 钩子中清除计时器
- 避免加载成功后计时器继续运行

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 5: 功能测试验证

**Files:**
- Test: 手动测试

**Context:** 测试超时机制和后退取消机制是否正常工作。

- [ ] **Step 1: 启动基座应用**

```bash
cd main/siview-center && npm run dev
```

- [ ] **Step 2: 测试超时机制（手动模拟）**

测试方法：临时将 loadTimeout 改为 5000ms（5秒）进行测试：

1. 修改 settings.ts 中的 loadTimeout 为 5000
2. 访问子应用路由
3. 如果子应用未在5秒内加载完成
4. 验证：自动返回首页 + 显示"子应用加载超时"提示

Expected 结果：
- Loading bar 显示并运行
- 5秒后自动返回首页
- 显示提示："子应用加载超时，已返回首页"

- [ ] **Step 3: 测试后退取消机制**

测试方法：
1. 访问子应用路由
2. 在加载过程中（loading bar 运行时）
3. 点击浏览器后退按钮
4. 验证：加载停止 + loading bar 消失

Expected 结果：
- Loading bar 停止并消失
- 控制台输出：`[微前端守卫] 用户后退，取消加载子应用: xxx`

- [ ] **Step 4: 测试正常加载**

测试方法：
1. 恢复 loadTimeout 为 30000ms
2. 正常访问子应用路由
3. 子应用在超时前成功加载
4. 验证：计时器正确清除 + 无超时提示

Expected 结果：
- 子应用正常加载
- 控制台输出：`[生命周期] 清除超时计时器，子应用 xxx 加载成功`
- 无超时提示

---

## 完成标准

- [ ] Settings 中添加了 microAppSetting.loadTimeout 配置
- [ ] microAppStore 添加了 cancelLoadTimer 和 cancelLoad 方法
- [ ] microAppGuard 添加了超时计时器和 popstate 监听
- [ ] lifecycle 在 afterMount 中清除计时器
- [ ] 超时机制测试正常（自动返回首页 + 提示）
- [ ] 后退取消机制测试正常（停止加载）
- [ ] 所有代码已提交到 git