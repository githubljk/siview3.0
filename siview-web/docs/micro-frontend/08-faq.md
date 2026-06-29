# 08 - 常见问题与调试技巧

> 解决微前端开发中的常见问题，掌握调试技巧和最佳实践

---

## 目录

- [8.1 常见问题解答](#8.1-常见问题解答)
- [8.2 调试技巧汇总](#8.2-调试技巧汇总)
- [8.3 性能优化建议](#8.3-性能优化建议)
- [8.4 最佳实践总结](#8.4-最佳实践总结)

---

## 8.1 常见问题解答

### Q1: 子应用加载失败怎么办？

**问题现象**：
- 控制台显示 `[qiankun] Load micro-app failed`
- MicroAppContainer 显示错误提示："子应用加载失败"

**原因分析**：
1. **entry 地址错误**：子应用 URL 无法访问
2. **跨域问题**：子应用未配置 CORS headers
3. **生命周期未导出**：子应用未注册生命周期函数
4. **端口冲突**：子应用端口与预期不一致

**解决方案**：

#### 检查 entry 地址

```bash
# 检查子应用是否可访问
curl http://localhost:3001/

# 或浏览器直接访问子应用 URL
http://localhost:3001/
```

#### 检查 CORS 配置

**子应用 vite.config.ts**：

```typescript
server: {
  port: 3001,
  cors: true,
  headers: {
    'Access-Control-Allow-Origin': '*',
  }
}
```

**nginx CORS headers**：

```nginx
add_header Access-Control-Allow-Origin *;
add_header Access-Control-Allow-Methods 'GET, OPTIONS';
```

#### 检查生命周期导出

```typescript
// subs/siview-iot/src/main.ts
// 确保注册到全局对象
window.moudleQiankunAppLifeCycles['siview-iot'] = {
  bootstrap,
  mount,
  unmount,
  update
}

// 确保导出为 ES module
export { bootstrap, mount, unmount, update }
```

---

### Q2: 路由跳转失败？

**问题现象**：
- 点击导航后路由跳转，但子应用未加载
- 控制台显示"不是子应用"或"路由匹配异常"

**原因分析**：
1. **appKey 未在枚举定义**：子应用 appKey 未添加到 AppKeyEnum
2. **动态注册失败**：子应用未在 microAppStore.getChildApps 中
3. **路由守卫判断错误**：路由守卫未正确设置 activeAppKey

**解决方案**：

#### 检查 appKey 是否在枚举定义

```typescript
// main/siview-center/src/enums/index.ts
export enum AppKeyEnum {
  SIVIEW_BASE = 'siview-center',
  SIVIEW_IOT = 'siview-iot',
  SIVIEW_NEW_APP = 'siview-new-app',  // 确保新增子应用的 appKey 在这里
}
```

#### 检查子应用是否在注册列表

```typescript
// 在基座应用中查看注册列表
const microAppStore = useMicroAppStoreWithOut()
console.log('已注册子应用:', microAppStore.getChildApps.map(app => app.appKey))
```

#### 检查路由守卫逻辑

```typescript
// 在 router/guards/microAppGuard.ts 中添加日志
router.beforeEach((to, from) => {
  const appKey = extractChildAppKey(to.path)
  console.log('路由跳转:', from.path, '->', to.path, 'appKey:', appKey)
  console.log('是否子应用:', isChildAppKey(appKey))
})
```

---

### Q3: 样式冲突问题？

**问题现象**：
- 子应用样式影响基座应用
- 基座应用样式影响子应用
- 组件样式显示异常

**原因分析**：
1. **全局样式污染**：子应用使用了全局样式（如 `.button`）
2. **样式隔离失效**：experimentalStyleIsolation 未启用
3. **类名重复**：基座和子应用使用了相同类名

**解决方案**：

#### 启用样式隔离

```typescript
// main/siview-center/src/plugins/micro-frontend/registerApps.ts
startQiankun({
  experimentalStyleIsolation: true,  // 启用样式隔离
})
```

#### 使用 scoped 样式

```vue
<template>
  <div class="device-list">...</div>
</template>

<style scoped>
/* scoped 样式自动添加唯一属性，避免冲突 */
.device-list {
  padding: 20px;
}
</style>
```

#### 使用唯一类名前缀

```css
/* 基座应用 */
.sv-button { ... }
.sv-input { ... }

/* 子应用 */
.iot-device-list { ... }
.iot-monitor-chart { ... }
```

---

### Q4: 状态丢失问题？

**问题现象**：
- 子应用切出后再进入，状态丢失（如表单数据、筛选条件）
- Pinia store 数据清空

**原因分析**：
1. **应用实例被销毁**：子应用 unmount 时销毁实例（而不是仅卸载）
2. **Pinia 实例重建**：每次 mount 创建新的 Pinia 实例

**解决方案**：

#### 使用单例模式（正确的实现）

```typescript
// subs/siview-iot/src/main.ts

// 全局单例实例
let app: ReturnType<typeof createApp> | null = null
let pinia: ReturnType<typeof createPinia> | null = null

async function unmount(props: any) {
  // ============================================
  // 正确做法：只卸载，不销毁实例（保留 Pinia 状态）
  // ============================================
  if (app && currentContainer) {
    app.unmount()
    currentContainer = null
    // 不销毁 app 和 pinia，保留状态
  }
}

// 错误做法（会导致状态丢失）
async function unmount(props: any) {
  if (app) {
    app.unmount()
    app = null      // ❌ 销毁应用实例
    pinia = null    // ❌ 销毁 Pinia 实例
  }
}
```

---

### Q5: 子应用无法独立运行？

**问题现象**：
- 子应用独立启动后，页面空白或报错
- 控制台显示"等待 qiankun mount 调用"

**原因分析**：
1. **环境检测失败**：`shouldRunStandalone` 判断错误
2. **生命周期注册时机错误**：在 qiankun 调用时才注册
3. **路由 base 配置错误**：独立运行时 base 应为 `/`

**解决方案**：

#### 检查环境检测逻辑

```typescript
// subs/siview-iot/src/main.ts

// 正确的环境检测逻辑
function shouldRunStandalone(): Promise<boolean> {
  return new Promise((resolve) => {
    // 检测到 qiankun 环境
    if (window.__POWERED_BY_QIANKUN__) {
      resolve(false)
      return
    }

    // 等待 3 秒，确保 qiankun 有足够时间设置标志
    setTimeout(() => {
      if (!window.__POWERED_BY_QIANKUN__) {
        resolve(true)  // 超时，独立运行
      }
    }, 3000)
  })
}
```

#### 确保生命周期在模块加载时注册

```typescript
// 必须在模块加载时就注册，不能等到 qiankun 调用时才设置
window.moudleQiankunAppLifeCycles['siview-iot'] = {
  bootstrap,
  mount,
  unmount,
  update
}

// 不能这样写（错误）
// async function mount(props) {
//   window.moudleQiankunAppLifeCycles['siview-iot'] = {...}  // ❌ 延迟注册
// }
```

#### 检查路由 base 配置

```typescript
// subs/siview-iot/src/router/index.ts

function getRouterBase(props?: any): string {
  // qiankun 环境：从 props 或全局变量获取
  if (props?.appInfo?.appKey) {
    return `/${BASE_APP_KEY}/${props.appInfo.appKey}/`
  }

  if (window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__) {
    return window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__
  }

  // 独立运行：base 应为 '/'
  return '/'  // ✓ 正确
}
```

---

### Q6: 开发环境子应用加载失败？

**问题现象**：
- 本地开发时，子应用加载失败
- 控制台显示"fetch HTML failed"或"CORS error"

**原因分析**：
1. **端口不一致**：基座配置的 entry 端口与子应用实际端口不一致
2. **子应用未启动**：子应用开发服务器未启动
3. **CORS headers 缺失**：Vite 开发服务器未配置 CORS

**解决方案**：

#### 检查端口一致性

```typescript
// main/siview-center/src/enums/micro-app-enums.ts
export const DEV_MICRO_APP_ENTRY_MAP = {
  'siview-iot': 'http://localhost:3001/',  // 端口必须与子应用 vite.config.ts 一致
}
```

```typescript
// subs/siview-iot/vite.config.ts
server: {
  port: 3001,  // 端口必须与 DEV_MICRO_APP_ENTRY_MAP 一致
}
```

#### 确保子应用已启动

```bash
# 启动子应用
cd subs/siview-iot
npm run dev

# 确认端口：http://localhost:3001
```

#### 配置 CORS headers

```typescript
// subs/siview-iot/vite.config.ts
server: {
  port: 3001,
  cors: true,
  headers: {
    'Access-Control-Allow-Origin': '*',
  }
}
```

---

## 8.2 调试技巧汇总

### 查看子应用加载状态

```typescript
// 在基座应用中查看
const microAppStore = useMicroAppStoreWithOut()

// 查看子应用列表
console.log('子应用列表:', microAppStore.getChildApps)

// 查看当前激活的子应用
console.log('当前激活:', microAppStore.getActiveAppKey)

// 查看加载状态
const appKey = 'siview-iot'
const status = microAppStore.getAppLoadStatus(appKey)
console.log('加载状态:', status)  // NOT_LOADED | LOADING | LOADED | LOAD_ERROR
```

---

### 查看生命周期调用

**关键日志标记**：

```
[子应用] bootstrap       - 子应用首次加载
[子应用] mount           - 子应用挂载
[子应用] unmount         - 子应用卸载
[生命周期] beforeLoad    - 加载前
[生命周期] afterMount    - 挂载后
[生命周期] afterUnmount  - 卸载后
```

**调试命令**：

```javascript
// Chrome DevTools Console
// 过滤微前端相关日志
localStorage.setItem('log-filter', '微前端')

// 或使用正则过滤
console.log = (...args) => {
  if (args[0]?.includes('[微前端]') || args[0]?.includes('[子应用]')) {
    originalConsoleLog(...args)
  }
}
```

---

### 路由调试

```typescript
// 在路由守卫中添加详细日志
router.beforeEach((to, from) => {
  console.group('路由调试')
  console.log('从:', from.path)
  console.log('到:', to.path)
  console.log('appKey:', extractChildAppKey(to.path))
  console.log('是否子应用:', isChildAppKey(extractChildAppKey(to.path)))
  console.log('activeAppKey:', microAppStore.getActiveAppKey)
  console.groupEnd()
})
```

---

### Props 传递验证

```typescript
// 在子应用 mount 中打印 props
async function mount(props: any) {
  console.group('子应用 mount props')
  console.log('完整 props:', props)
  console.log('appInfo:', props.appInfo)
  console.log('appName:', props.appName)
  console.log('container:', props.container)
  console.groupEnd()
}
```

---

### 状态查看

```typescript
// 查看子应用 Pinia 状态
const pinia = app.config.globalProperties.$pinia
console.log('Pinia state:', pinia.state.value)

// 查看 subAppInfo store
const subAppInfoStore = useSubAppInfoStoreWithOut()
console.log('appKey:', subAppInfoStore.getAppKey)
console.log('appName:', subAppInfoStore.getAppName)
console.log('baseData:', subAppInfoStore.getBaseData)
```

---

## 8.3 性能优化建议

### 启用 prefetch 预加载

```typescript
// main/siview-center/src/plugins/micro-frontend/registerApps.ts
startQiankun({
  prefetch: true,  // 预加载子应用资源，提升加载速度
})
```

**效果**：
- 在用户浏览基座应用时，提前加载子应用 HTML、CSS、JS
- 用户点击子应用导航时，资源已缓存，加载更快

---

### 合理拆分子应用模块

**原则**：
- 每个子应用专注单一业务领域
- 避免子应用过于庞大（超过 500KB）
- 使用路由懒加载

**示例**：

```typescript
// 使用路由懒加载
{
  path: 'device',
  component: () => import('@/views/device/DeviceList.vue'),  // 懒加载
}
```

---

### 使用路由懒加载

```typescript
// 所有路由组件使用懒加载
const routes = [
  {
    path: '/dashboard',
    component: () => import('@/views/Dashboard.vue'),  // ✓ 懒加载
  },
  {
    path: '/device',
    component: () => import('@/views/device/DeviceList.vue'),  // ✓ 懒加载
  }
]
```

**好处**：
- 减少首屏加载代码体积
- 按需加载页面组件

---

### 控制子应用数量

**建议**：
- 基座应用承载的子应用不超过 5 个
- 过多子应用会增加性能开销（JavaScript 沙箱隔离）
- 合理划分业务边界，避免过度拆分

---

### 共享资源优化

**共享依赖**（可选）：

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          'ui-vendor': ['naive-ui'],
        }
      }
    }
  }
})
```

**注意**：
- 共享依赖可能导致版本冲突
- qiankun 环境下，建议子应用独立打包依赖

---

## 8.4 最佳实践总结

### 始终使用路由守卫管理 activeAppKey

**原则**：路由守卫是决定哪个应用应该激活的唯一权威来源

**错误做法**：

```typescript
// ❌ 在 MicroAppContainer 中设置 activeAppKey
onMounted(() => {
  microAppStore.setActiveApp(currentAppKey.value)  // 可能导致 race condition
})
```

**正确做法**：

```typescript
// ✓ 在路由守卫中设置 activeAppKey
router.beforeEach((to, from) => {
  const appKey = extractChildAppKey(to.path)
  if (isChildAppKey(appKey)) {
    microAppStore.setActiveApp(appKey)  // 路由守卫是唯一权威
  }
})
```

---

### 子应用使用单例模式避免重复创建

**原则**：子应用应用实例只创建一次，卸载时不销毁实例

**正确实现**：

```typescript
// 全局单例
let app = null

async function mount(props) {
  if (!app) {
    app = createApp(App)  // 只创建一次
  }
  app.mount(container)
}

async function unmount(props) {
  app.unmount()  // 只卸载，不销毁（保留状态）
  // app = null  // ❌ 不要销毁
}
```

---

### 基座与子应用职责清晰分离

**基座应用职责**：
- 用户认证、权限管理
- 应用列表管理、子应用加载
- 全局路由管理、导航控制
- 全局状态维护（用户、主题等）

**子应用职责**：
- 业务逻辑实现
- 子应用内部路由管理
- 子应用内部状态管理
- 接收基座数据（通过 props）

---

### 样式命名规范避免冲突

**命名规范**：
- 基座应用：`sv-*` 前缀（如 `sv-button`、`sv-input`）
- 子应用1：`iot-*` 前缀（如 `iot-device-list`）
- 子应用2：`project-*` 前缀（如 `project-card`）

**避免通用类名**：
- ❌ `.button`、`.input`、`.container`（容易冲突）
- ✓ `.sv-submit-button`、`.iot-search-input`（唯一类名）

---

### 状态隔离与共享策略明确

**隔离策略**：
- 每个应用有独立的 Pinia store
- 子应用的状态不会污染基座应用
- 基座应用的状态不会污染子应用

**共享策略**：
- 用户信息：通过 props 传递（基座 → 子应用）
- 菜单数据：通过 props 传递（基座 → 子应用）
- 主题设置：通过全局事件同步（可选）

---

### 开发环境与生产环境配置分离

**开发环境**：
- 子应用使用本地开发服务器（Vite dev server）
- entry 使用 localhost 地址（如 `http://localhost:3001/`）
- 启用 CORS headers

**生产环境**：
- 子应用部署到独立服务器或同服务器子目录
- entry 使用生产地址（如 `http://siview-iot.example.com/`）
- 配置 nginx CORS headers

---

## 小结

通过本章节，你应该掌握：

1. ✓ 常见问题解答：加载失败、路由跳转失败、样式冲突、状态丢失、独立运行、开发环境问题
2. ✓ 调试技巧汇总：查看加载状态、生命周期调用、路由调试、Props 验证、状态查看
3. ✓ 性能优化建议：prefetch 预加载、合理拆分、路由懒加载、控制数量、共享资源
4. ✓ 最佳实践总结：路由守卫权威、单例模式、职责分离、样式规范、状态策略、环境配置

**文档完结**：恭喜你已经完成所有微前端架构文档的学习！现在可以开始实际开发工作了。