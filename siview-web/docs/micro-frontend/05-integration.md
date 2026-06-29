# 05 - 配合运行逻辑

> 了解基座应用与子应用如何协同工作，包括加载流程、路由协同、通信机制

---

## 目录

- [5.1 完整启动流程](#5.1-完整启动流程)
- [5.2 子应用加载流程](#5.2-子应用加载流程)
- [5.3 路由协同机制详解](#5.3-路由协同机制详解)
- [5.4 应用通信机制](#5.4-应用通信机制)
- [5.5 状态同步与隔离](#5.5-状态同步与隔离)
- [5.6 样式隔离策略](#5.6-样式隔离策略)
- [5.7 错误处理与降级策略](#5.7-错误处理与降级策略)

---

## 5.1 完整启动流程

### 基座应用启动流程

```
用户打开浏览器
 ↓
访问基座应用（http://localhost:3000）
 ↓
加载基座应用 main.ts
 ↓
创建 Vue 应用实例
 ├── 安装 Pinia（状态管理）
 ├── 安装 Vue Router（路由）
 ├── 注册全局组件
 └ 挂载到 #app
 ↓
路由守卫 beforeEach
 ├── 检查用户是否登录
 ├── 未登录 → 跳转到登录页
 └ 已登录 → 继续路由
 ↓
用户登录
 ↓
调用 userStore.requestUserApps()
 ↓
获取用户拥有的应用列表
 ↓
调用 setupMicroFrontend()
 ├── 过滤有效子应用
 ├── 构建 qiankun 配置
 ├── 注册子应用（registerMicroApps）
 ├── 启动 qiankun（prefetch、样式隔离）
 └ 标记初始化完成
 ↓
用户点击导航
 ↓
进入子应用路由
```

---

## 5.2 子应用加载流程

### 详细加载与挂载流程

```
用户点击子应用导航
 ↓
基座路由匹配（/siview-base/siview-iot/device）
 ↓
触发路由守卫 beforeEach
 ├── 提取 appKey（siview-iot）
 ├── 判断是否为子应用（isChildAppKey）
 ├── 设置 activeAppKey（setActiveApp）
 ├── 检查加载状态
 └ 放行（return true）
 ↓
qiankun activeRule 触发（/siview-base/siview-iot）
 ↓
qiankun 加载子应用（fetch HTML）
 ↓
执行子应用 main.ts
 ├── 注册生命周期到 window.moudleQiankunAppLifeCycles
 ├── 环境检测（shouldRunStandalone）
 ├── 检测到 qiankun 环境 → 不独立运行
 └ 等待 qiankun mount 调用
 ↓
qiankun 调用 bootstrap（首次加载）
 ↓
qiankun 调用 mount
 ├── 传递 props（container、appInfo）
 ├── 创建应用实例（createAppInstance）
 ├── 接收基座数据（subAppInfo.initFromBaseApp）
 ├── 挂载到容器（mountApp）
 └ 保存路由实例
 ↓
子应用 Router 创建
 ├── 获取 base 路径（/siview-base/siview-iot/）
 ├── 创建路由配置（相对路径）
 ├── 注册路由守卫
 └ 安装到 Vue 应用
 ↓
子应用渲染到容器
 ├── 渲染子应用页面（/device）
 └ 显示子应用内容
 ↓
qiankun afterMount 生命周期触发
 ├── 设置加载状态为 LOADED
 ├── 触发自定义事件
 └ 子应用加载完成
```

### 时序图：基座与子应用交互

```
基座应用          qiankun          子应用
  |                 |                |
  |-- 用户点击导航 -->|               |
  |                 |                |
  |-- 路由守卫判断 -->|               |
  |  设置activeAppKey|                |
  |                 |                |
  |                 |-- fetch HTML --|
  |                 |                |
  |                 |      <-- 注册生命周期
  |                 |                |
  |                 |-- bootstrap --|
  |                 |                |
  |                 |-- mount(props)|
  |                 |                |
  |                 |    <-- 创建应用实例
  |                 |    <-- 设置路由 base
  |                 |    <-- 接收 props
  |                 |                |
  |                 |-- afterMount --|
  |                 |                |
  |                 |      <-- 渲染页面
  |                 |                |
  |-- 子应用显示 -->|                |
```

---

## 5.3 路由协同机制详解

### 基座路由职责

**文件路径**：`main/siview-center/src/router/guards/microAppGuard.ts`

**核心职责**：
1. 从路径提取 appKey
2. 判断是否为子应用路由
3. 设置激活状态（activeAppKey）
4. 检查加载状态

**判断逻辑**：

```typescript
router.beforeEach(async (to, from) => {
  // 从路径提取 appKey（如 /siview-base/siview-iot/device → siview-iot）
  const potentialAppKey = extractChildAppKey(to.path)

  // 无 appKey → 直接放行（基座路由或登录页）
  if (!potentialAppKey) {
    microAppStore.setActiveApp('')
    return true
  }

  // appKey 是基座应用 → 清除激活状态
  if (potentialAppKey === AppKeyEnum.SIVIEW_BASE) {
    microAppStore.setActiveApp('')
    return true
  }

  // 判断是否为已知子应用
  const isChildApp = isChildAppKey(potentialAppKey) ||
                     microAppStore.getChildApps.some(app => app.appKey === potentialAppKey)

  if (isChildApp) {
    // 设置激活状态
    microAppStore.setActiveApp(potentialAppKey)

    // 检查加载状态
    const status = microAppStore.getAppLoadStatus(potentialAppKey)
    if (status === LOADING) {
      window.$loadingBar?.start()
    }

    // 放行，让 qiankun 处理
    return true
  } else {
    // 不是子应用 → 清除激活状态
    microAppStore.setActiveApp('')
    return true
  }
})
```

---

### 子应用路由职责

**文件路径**：`subs/siview-iot/src/router/index.ts`

**核心职责**：
1. 接收基座的 base 路径
2. 配置相对路径路由
3. 处理内部路由跳转

**路由适配逻辑**：

```typescript
// qiankun 环境：base 为 /siview-base/siview-iot/
// 独立运行：base 为 /

function getRouterBase(props?: any): string {
  if (props?.appInfo?.appKey) {
    return `/${BASE_APP_KEY}/${props.appInfo.appKey}/`
  }

  if (isInQiankun()) {
    return window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__
  }

  return '/'
}

// qiankun 环境：路由使用相对路径（如 /device）
// 独立运行：路由使用完整路径（如 /siview-base/siview-iot/device）

function getRoutePrefix(props?: any): string {
  if (props?.appInfo?.appKey || isInQiankun()) {
    return ''  // 相对路径
  }

  return `/${BASE_APP_KEY}/${DEFAULT_SUB_APP_KEY}`  // 完整路径
}
```

---

## 5.4 应用通信机制

### Props 传递

**基座应用传递 props**：

```typescript
// plugins/micro-frontend/config.ts
{
  name: 'siview-iot',
  entry: 'http://localhost:3001/',
  container: '#micro-app-container-siview-iot',
  activeRule: '/siview-base/siview-iot',
  props: {
    appInfo: {
      appKey: 'siview-iot',
      appName: 'SiView IoT',
      branches: [...]
    },
    appName: 'siview-iot',
    menus: [...],  // 子应用菜单数据
  }
}
```

**子应用接收 props**：

```typescript
// main.ts
async function mount(props: any) {
  await createAppInstance(props)

  if (props?.appInfo) {
    const subAppInfoStore = useSubAppInfoStoreWithOut()
    subAppInfoStore.initFromBaseApp(props)
  }

  mountApp(props.container)
}

// store/modules/subAppInfo.ts
actions: {
  initFromBaseApp(props: any) {
    this.appKey = props.appInfo.appKey
    this.appName = props.appInfo.appName
    this.baseData = props.appInfo
  }
}
```

---

### 全局事件通信（可选）

**基座应用发送事件**：

```typescript
// 触发子应用状态更新
window.dispatchEvent(new CustomEvent('micro-app-event', {
  detail: {
    type: 'user-update',
    data: user
  }
}))
```

**子应用监听事件**：

```typescript
// 在 mount 或 App.vue 中监听
window.addEventListener('micro-app-event', (event) => {
  const { type, data } = event.detail
  if (type === 'user-update') {
    // 处理用户更新
  }
})
```

---

## 5.5 状态同步与隔离

### 隔离机制

**JavaScript 沙箱隔离**：
- qiankun 为每个子应用创建独立的 JavaScript 环境
- 全局变量隔离（window 对象代理）
- 卸载子应用时自动清理

**样式隔离**：
- `experimentalStyleIsolation`：自动添加 scoped 样式前缀
- `strictStyleIsolation`：使用 shadow DOM（兼容性问题较多）

**状态隔离**：
- 每个应用有独立的 Pinia store
- 子应用的状态不会污染基座应用
- 基座应用的状态不会污染子应用

---

### 同步机制

**Props 传递数据**：
- 基座通过 props 传递关键数据（appInfo、menus）
- 子应用通过 subAppInfo store 接收并存储

**全局事件通知**：
- 基座应用通过 window.dispatchEvent 发送事件
- 子应用通过 window.addEventListener 接收事件

**Shared Store（可选）**：
- 创建全局共享的 Pinia store
- 通过 props 传递 store 实例

---

## 5.6 样式隔离策略

### qiankun 的 experimentalStyleIsolation 原理

**配置**：

```typescript
startQiankun({
  experimentalStyleIsolation: true
})
```

**原理**：
- qiankun 为子应用的 CSS 自动添加 scoped 前缀
- 前缀格式：`div[data-qiankun="app-name"]`

**效果示例**：

```css
/* 原始 CSS */
.some-class { color: red; }

/* 添加前缀后 */
div[data-qiankun="siview-iot"] .some-class { color: red; }
```

---

### 基座与子应用的样式命名规范

**命名规范**：
- 使用唯一的组件类名前缀（如 `sv-`、`iot-`）
- 避免 `.button`、`.input` 等通用类名
- 使用 scoped 样式（Vue 的 `<style scoped>`）

**Tailwind CSS 在微前端中的应用**：
- Tailwind CSS 的原子类不会冲突（因为优先级低）
- 基座和子应用都可以使用 Tailwind CSS
- 建议统一 Tailwind 配置（避免重复样式）

---

### 防止样式污染的最佳实践

1. **使用 scoped 样式**：Vue 的 `<style scoped>` 自动添加唯一属性
2. **避免全局样式**：子应用尽量不使用全局样式
3. **统一命名规范**：组件类名使用前缀（如 `sv-button`）
4. **样式隔离配置**：启用 `experimentalStyleIsolation`

---

## 5.7 错误处理与降级策略

### 子应用加载失败的处理

**错误类型**：
1. **网络错误**：子应用 entry 无法访问
2. **生命周期错误**：子应用未导出生命周期函数
3. **渲染错误**：子应用内部运行时错误

**错误处理流程**：

```
qiankun 加载子应用
 ↓
出现错误（网络/生命周期）
 ↓
qiankun 触发 onError
 ↓
基座生命周期 afterUnmount
 ├── 设置加载状态为 LOAD_ERROR
 ├── 显示错误提示
 └ 清除激活状态
 ↓
MicroAppContainer 显示错误状态
 ├── NResult 组件显示错误信息
 ├── 提供"重新加载"按钮
 └ 提供"返回首页"按钮
```

**MicroAppContainer 错误处理**：

```vue
<template>
  <div v-if="isError" class="error-placeholder">
    <NResult status="error" title="子应用加载失败" :description="errorMsg">
      <template #footer>
        <NButton type="primary" @click="handleRetry">重新加载</NButton>
      </template>
    </NResult>
  </div>
</template>

<script setup>
function handleRetry() {
  // 重置加载状态
  microAppStore.setAppLoadStatus(currentAppKey.value, MicroAppLoadStatusEnum.NOT_LOADED)
  // 刷新页面
  window.location.reload()
}
</script>
```

---

### 路由匹配异常的处理

**问题场景**：
- 用户直接访问不存在的子应用路由（如 `/siview-base/unknown-app`）
- 子应用 appKey 不在注册列表中

**处理方式**：

```typescript
// MicroAppContainer.vue
const isValidMicroApp = computed(() => {
  const appKey = currentAppKey.value

  // 基座应用不是子应用
  if (appKey === AppKeyEnum.SIVIEW_BASE || !appKey) {
    return false
  }

  // 检查是否在枚举定义中
  if (isChildAppKey(appKey)) return true

  // 检查是否在动态注册列表中
  if (microAppStore.getChildApps.some(app => app.appKey === appKey)) return true

  // 检查是否有 entry 映射
  if (microAppStore.appEntryMap[appKey]) return true

  return false
})
```

**显示结果**：
- 如果 `isValidMicroApp` 为 false，显示"路由匹配异常"提示
- 提供"返回首页"按钮

---

## 小结

通过本章节，你应该理解：

1. ✓ 完整启动流程：基座启动 → 登录 → 注册子应用 → 启动 qiankun
2. ✓ 子应用加载流程：路由匹配 → qiankun 加载 → 执行生命周期 → 渲染页面
3. ✓ 路由协同机制：基座路由守卫判断、子应用路由适配
4. ✓ 应用通信机制：Props 传递、全局事件
5. ✓ 状态同步与隔离：JavaScript 沙箱、样式隔离、状态隔离
6. ✓ 样式隔离策略：experimentalStyleIsolation、命名规范
7. ✓ 错误处理与降级策略：加载失败、路由异常

**下一步**：阅读 [06-code-analysis.md](./06-code-analysis.md) 逐行理解关键代码的实现细节。