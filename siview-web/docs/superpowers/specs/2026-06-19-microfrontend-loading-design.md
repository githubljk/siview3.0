# 微前端加载机制 — 中等重构设计

- 作者：基于 `docs/基座和微前端.md` 的中等重构方案
- 日期：2026-06-19
- 范围：基座 `main/siview-center` + 子应用 `subs/siview-admin`
- 状态：已与用户对齐，待生成实施计划

---

## 1. 背景与目标

现状：基座加载子应用流程已基本可工作，但存在两类问题：

1. **同一子应用首次加载失败后再次点击仍然失败**（spec 第 14 条）。刷新可恢复。
2. 状态机模糊、清理函数职责重叠、存在硬编码与死代码，与 spec 第 11 条"模块清晰、不要硬编码"相违。

目标：

- 修复加载失败粘性 bug，保证可重试。
- 对齐 spec 第 1–10 条的加载语义、唯一性识别、错误处理、刷新场景。
- 中等重构，不大动 UI 与已上线的鉴权/路由配置。

非目标（YAGNI）：

- 不做样式隔离 / sandbox 配置变化。
- 不做 token 流程重写（已符合 spec）。
- 不做 AppCard 轮播 UI 变更。
- 不做多子应用注册预热。

---

## 2. 关键不变量

1. 全局任意时刻至多一个子应用处于 `LOADING`。
2. 子应用实例唯一性 = `appKey + entryUrl`；同 `appKey` 不同 `url` ⇒ 卸载旧实例并以新 url 重注册。
3. 不使用 `LOAD_ERROR` 持久状态：错误处理结束后状态回到 `NOT_LOADED`，下一次操作就是干净的重试。
4. 任何错误（超时、qiankun 全局错误、appKey 不一致、用户取消）都汇聚到 `microAppService.handleLoadError`，且对同一次失败仅提示一次。
5. 错误时路由保持稳定（不进入失败的子应用路径）。

---

## 3. 状态机

每个 `appKey` 一份独立状态，存于 `microAppStore.appLoadStatus`：

```
                click / refresh
NOT_LOADED ──────────────────────► LOADING
    ▲                                 │
    │                  afterMount     │
    │   ┌─────────────────────────────┤
    │   │                             │
    │   ▼                             ▼ error / timeout / cancel
    │ LOADED ── afterUnmount ──► NOT_LOADED
    └────────────────────────────────────┐
                                         │
              所有错误分支均直接回到 NOT_LOADED
```

状态枚举（`enums/micro-app-enums.ts`）：

```ts
enum MicroAppLoadStatusEnum {
  NOT_LOADED = 'NOT_LOADED',
  LOADING    = 'LOADING',
  LOADED     = 'LOADED',
}
```

`LOAD_ERROR` 与 `UNLOADED` 删除。

错误原因（新增枚举，便于统一文案）：

```ts
enum MicroAppLoadFailReasonEnum {
  TIMEOUT       = '加载超时',
  APP_KEY_MISMATCH = 'appKey 不一致',
  FETCH_FAILED  = '资源加载失败',
  RUNTIME_ERROR = '运行时错误',
  USER_CANCELED = '用户取消',
  UNKNOWN       = '加载失败',
}
```

---

## 4. 模块划分

```
main/siview-center/src/
├── main.ts                                [改] 启动顺序：先 setupRouter，启动 qiankun 前由 service 在 router.isReady 后处理刷新场景；保证 userApps 在进入子应用 guard 前已就绪（由 user store 在登录恢复阶段处理）
├── enums/micro-app-enums.ts               [改] 状态机简化、新增 MicroAppLoadFailReasonEnum、删硬编码 dev 端口映射
├── store/modules/microApp.ts              [改] 字段精简，新增 appRegisteredEntry
├── plugins/micro-frontend/
│   ├── microAppService.ts                 [新] 唯一核心服务（≈ 250 行）
│   ├── config.ts                          [改] buildMicroAppConfig 精简，URL 提取统一为单一函数
│   ├── lifecycle.ts                       [改] 仅 afterMount / afterUnmount
│   └── registerApps.ts                    [改/瘦身] 仅保留 startQiankun + 全局错误回调
├── hooks/micro-app.ts                     [改] 暴露 useMicroApp() — 包装常用 service 调用与状态查询
├── router/guards/microAppGuard.ts         [改] 简化为"识别+激活+放行+刷新引导"
├── views/app-card/index.vue               [改] enterBranch → microAppService.loadOnClick
├── components/MicroAppLoadingMask.vue     [新] 加载蒙层（"子应用 <appName> 加载中…"）
└── layouts/MicroAppLayout.vue             [新] 子应用容器组 + LoadingMask 集中渲染（替代当前散落在父级布局中的容器渲染）

subs/siview-admin/src/main.ts              [不改] appKey 一致性校验已存在（行 186-189 mount, 247-249 update）
```

> 关于 `MicroAppLayout.vue`：当前代码库中没有同名文件，子应用容器渲染位置散落在父级布局组件里（搜索 `micro-app-container-` 仅命中 enums 里的常量定义）。新建该 Layout 用于：(1) 按 `userStore.userApps` 渲染所有子应用容器（DOM 始终在场，仅可见性切换），(2) 容器组上方覆盖 LoadingMask。在实施计划中需先定位现有容器是怎么/在哪里被渲染的，再决定具体接入位置。

### 4.1 `microAppService.ts`（核心服务）

对外 API：

| 函数 | 触发方 | 职责 |
|---|---|---|
| `loadOnClick({ appKey, entryUrl, targetSubPath? })` | AppCard 点击 | 完整的"按需加载并跳转"流程 |
| `bootstrapFromUrl(path)` | guard 检测刷新 | 根据 URL 找到 app+branch，等价于无 router.push 的 loadOnClick |
| `handleLoadError(appKey, reason)` | lifecycle/guard/全局错误 | 幂等的统一错误清理 |
| `unmountIfActive(appKey)` | guard 离开子应用路径 | 触发 qiankun 卸载 |

内部辅助：

- `registerOrReplace(appKey, entryUrl, props)` — 唯一性判断 + 必要时调 `qiankun.unloadApplication`。
- `startTimeoutTimer(appKey)` / `clearTimeoutTimer()` — 全局单计时器。
- `inFlightAppKey: string | null` — 并发保护。

### 4.2 store 字段

```ts
interface IMicroAppState {
  childApps: App[]                                    // 用户拥有的应用
  activeAppKey: string                                // 当前激活
  appLoadStatus: Record<string, MicroAppLoadStatusEnum>
  appRegisteredEntry: Record<string, string>          // 新增：当前已注册的 entry
  cancelLoadTimer: ReturnType<typeof setTimeout> | null
}
```

删除：`appEntryMap`、`buildEntryMap`、`extractEntryUrl`（这些 URL 处理迁移到 service 内部）、`updateAppEntry`、`initializing`（与 `LOADING` 状态语义重复）。

### 4.3 lifecycle.ts 精简

```ts
afterMount: appKey => {
  store.setAppLoadStatus(appKey, LOADED)
  service.clearTimeoutTimer()
  $loadingBar.finish()
}

afterUnmount: appKey => {
  store.setAppLoadStatus(appKey, NOT_LOADED)
  store.clearRegisteredEntry(appKey)
}
```

`beforeMount` 不再清计时器，避免多处重复。

### 4.4 registerApps.ts 瘦身

仅保留：

- `startQiankun(options?)` — 单次启动 qiankun。
- `addGlobalUncaughtErrorHandler` 回调 — 提取 appKey、reason，调用 `microAppService.handleLoadError`。

删除：`resetMicroAppState`、`resetMicroAppCommonState`、`clearMicroApp`、`clearAllMicroApps`、`unloadMicroApp`、`unloadAllMicroApps`、`enterBranchMicroApp`、`extractBranchEntryUrl`、`registerChildApps`、`registerSingleMicroApp`、`microAppInstances` Map、`preloadAndVerifyApp`。

### 4.5 guard 精简

```ts
beforeEach(to, from):
  lastRoute = from
  appKey = extractChildAppKey(to.path)
  if (!appKey || appKey === SIVIEW_BASE) {
    store.setActiveApp('')
    return true
  }
  if (!isUserOwnedApp(appKey)) {
    store.setActiveApp('')
    return true
  }

  store.setActiveApp(appKey)

  // 刷新场景：URL 是子应用路径，但还没注册过 → 引导加载
  const currentStatus = store.getAppLoadStatus(appKey)
  const isRegistered  = !!store.appRegisteredEntry[appKey]
  if (!isRegistered && currentStatus !== LOADING) {
    microAppService.bootstrapFromUrl(to.path)  // 内部会设 LOADING 并启动计时器
  }
  return true

afterEach(to):
  // 离开子应用路径：unmount 由 qiankun 通过 activeRule 自动处理；
  // 此处仅记录调试日志，不主动调 unloadApplication

popstate:
  const activeAppKey = store.getActiveAppKey
  if (activeAppKey && store.getAppLoadStatus(activeAppKey) === LOADING) {
    microAppService.handleLoadError(activeAppKey, MicroAppLoadFailReasonEnum.USER_CANCELED)
  }
```

`lastRoute` 由 guard 维护并通过 `microAppService.setLastRoute(from)` 同步给 service，service 在 `handleLoadError` 中读取。guard 内部不再启动计时器、不再直接动 qiankun。

### 4.6 AppCard 改动

```ts
async function enterBranch(item: CardItem) {
  if (!item.url) {
    $message.warning(`分支 ${item.branchName} 缺少有效的入口地址`)
    return
  }
  await microAppService.loadOnClick({
    appKey: item.appKey,
    entryUrl: extractEntryUrl(item.url),       // 由 service 暴露的工具
    targetSubPath: '/project-card',
  })
}
```

不再直接动 store / router / register。

### 4.7 LoadingMask

监听 `store.appLoadStatus` 与 `store.activeAppKey`：

- 任一 `appLoadStatus[*] === LOADING` → 显示蒙层 + 文案"子应用 <appName> 加载中…"。
- 蒙层禁止点击穿透；esc 触发 `handleLoadError(appKey, USER_CANCELED)`。
- 由 `MicroAppLayout` 在子应用容器外层渲染。

---

## 5. 流程编排

### 5.1 点击卡片加载

```
AppCard.enterBranch(item)
  ↓
microAppService.loadOnClick({ appKey, entryUrl, targetSubPath })
  1. 并发保护：inFlightAppKey 不为空 → $message.info('正在加载...') + return
  2. inFlightAppKey = appKey
  3. store.setAppLoadStatus(appKey, LOADING)
  4. startTimeoutTimer(appKey)
  5. const appToken = await ensureAppToken(appKey)   // spec 第 5 条
  6. const props = buildMicroAppProps(app, appToken)
  7. registerOrReplace(appKey, entryUrl, props)
       - registered === entryUrl → 跳过 (已注册)
       - registered 存在但不同   → qiankun.unloadApplication(appKey) → registerMicroApps([...])
       - 未注册                   → registerMicroApps([...])
       完成后 store.setRegisteredEntry(appKey, entryUrl)
  8. const targetPath = `/${BASE}/${appKey}${targetSubPath || '/'}`
     // 同路径 router.push 是 no-op；这种场景仅在用户从同一卡片路径回到 app-card
     // 后再次点击同一卡片时出现，理论上不会发生（点击卡片时当前在 app-card 路径）。
     // 防御性兜底：若 currentRoute.path === targetPath，先 router.replace 到 app-card 再 push 目标。
     if (router.currentRoute.value.path === targetPath) {
       await router.replace(buildBaseAppPath(BaseAppRouteEnum.APP_CARD))
     }
     await router.push(targetPath)
  9. 等待 lifecycle.afterMount 触发 LOADED 或超时 / 错误回调
 10. 成功 → inFlightAppKey = null（在 afterMount 里清）
     失败 → handleLoadError 内清
```

### 5.2 浏览器刷新加载

```
main.ts 启动:
  await userStore.requestUserApps()    // 拿到 userApps（启动初始化已有）
  await router.isReady()
  startQiankun()
  // userApps 已就绪，guard 在第一次 beforeEach 中处理刷新

router.beforeEach (首次):
  to.path = '/siview-base/siview-admin/project-card'
  appKey = 'siview-admin'
  isUserOwnedApp(appKey) === true
  store.setActiveApp(appKey)
  appRegisteredEntry[appKey] 为空 → microAppService.bootstrapFromUrl(to.path)
                                      ↓
                                    内部走 step 3-7（不含 router.push）
  return true
  ↓
qiankun activeRule 匹配 → mount → afterMount → LOADED
```

### 5.3 错误处理

```
handleLoadError(appKey, reason):
  if (store.appLoadStatus[appKey] !== LOADING) return  // 幂等

  clearTimeoutTimer()
  store.setAppLoadStatus(appKey, NOT_LOADED)

  qiankun.unloadApplication(appKey).catch(noop)         // 关键修复点
  store.clearRegisteredEntry(appKey)
  document.querySelector(`#${MICRO_APP_CONTAINER_PREFIX}${appKey}`)?.replaceChildren()

  if (store.activeAppKey === appKey) store.setActiveApp('')

  $loadingBar.error()
  $message.error(`子应用 ${appKey} ${reason}`)

  // 路由：spec 要求"路由不要改变"，含义是不进入失败的子应用
  // 如果当前 URL 已经在失败的子应用路径，replace 回 lastRoute / 默认首页
  const currentPath = router.currentRoute.path
  if (extractChildAppKey(currentPath) === appKey) {
    const fallback = lastRoute && extractChildAppKey(lastRoute.path) !== appKey
      ? lastRoute.path
      : DEFAULT_ROUTE_AFTER_LOGIN
    router.replace(fallback).catch(() => {
      window.location.href = DEFAULT_ROUTE_AFTER_LOGIN
    })
  }

  inFlightAppKey = null
```

错误来源汇聚：

| 来源 | 位置 | 调用 |
|---|---|---|
| 超时 | `setTimeout` 回调 | `handleLoadError(appKey, TIMEOUT)` |
| qiankun 全局 | `addGlobalUncaughtErrorHandler` | `handleLoadError(extractAppKey(err), reason)` |
| 后退/取消 | guard `popstate` | `handleLoadError(active, USER_CANCELED)` |
| appKey 不一致 | 子应用 throw → qiankun 全局 | 同上 |

---

## 6. 关键 bug 根因修复

### 6.1 "失败一次就一直失败"

根因：

1. qiankun 内部 `appsMap` 残留失败应用，`registerMicroApps` 不会重新装载已知应用；现有 `unloadMicroApp` 调的是 `microAppInstances.get(appKey)?.unmount()`，但 `microAppInstances` 在 `registerMicroApps` 路径下永远是空的，是无效操作。
2. Vue Router 同路径 `push` 是 no-op，不触发 guard，qiankun 没有事件可发。

修复：

1. 错误处理中调用 **`qiankun.unloadApplication(appKey)`** —— 这是唯一能从 qiankun 内部 `appsMap` 真正剔除的 API；后续 `registerMicroApps` 才会重新装载。
2. 错误处理结束时把路由 `replace` 回 `lastRoute`，下一次点击是从不同路径跳到目标路径，必然触发 guard。
3. `loadOnClick` 中 step 8 兜底：若已在目标路径，先跳一个 noop 路径再跳回（保险机制）。
4. 状态机不保留 `LOAD_ERROR`，下次点击直接是干净的 LOADING。

### 6.2 浏览器刷新失败

根因：刷新时 store 是空的，`userApps` 异步加载完成前 guard 已经放行，qiankun 因为没注册 activeRule 而不挂载。

修复：

1. guard 检测到 `appRegisteredEntry[appKey]` 为空 → 调 `bootstrapFromUrl`，由 service 同步注册并触发 qiankun 加载。
2. `userApps` 必须在 guard 第一次匹配子应用路径前就绪。具体接入策略由实施计划在阅读现有登录恢复 / userStore 初始化流程后决定，以下两种方式择其一：
   - (a) 在 `setupRouter` 之前，于 main.ts 中 `await userStore.restoreFromStorage()`（包含 userApps）。
   - (b) 在 guard 命中子应用路径但 `userApps` 仍为空时，guard 内 `await userStore.requestUserApps()` 后再放行。
3. `bootstrapFromUrl` 内部不调 `router.push`，仅做"注册 + 设 LOADING + 启计时器"，路由由当前刷新 URL 自然命中 activeRule。

---

## 7. 待删除的死/重复代码（约 600 行）

- `registerApps.ts` 中：`resetMicroAppState`、`resetMicroAppCommonState`、`clearMicroApp`、`clearAllMicroApps`、`unloadMicroApp`、`unloadAllMicroApps`、`enterBranchMicroApp`、`extractBranchEntryUrl`、`microAppInstances` Map、`preloadAndVerifyApp` 注释段、`registerChildApps`/`registerSingleMicroApp`（被 `microAppService.registerOrReplace` 取代）。
- `store/modules/microApp.ts` 中：`isDevEnvironment`、`isDevServerUrl`、`extractEntryUrl`、`buildEntryMap`、`appEntryMap`、`updateAppEntry`。
- `enums/micro-app-enums.ts` 中：`DEV_MICRO_APP_PORT_MAP`、`DEV_MICRO_APP_ENTRY_MAP`、`getDevMicroAppEntry`、`getLocalIP`。
- `config.ts` 中：`isDevServerUrl`、`isDevEnvironment`（与 store 中重复实现，统一到一份）。

---

## 8. 测试要点（手动验证清单）

1. 登录后进入 `/siview-base/app-card` → 卡片正常显示。
2. 点击主分支卡片 → 蒙层出现 → mount → 自动跳到 `/siview-base/<appKey>/project-card` → 蒙层消失。
3. 在 `<appKey>` 中点击"返回基座"钩子 → 回到 `/siview-base/...`，子应用 unmount，状态回到 `NOT_LOADED`。
4. **关键**：把子应用 dev server 关掉，点击卡片 → 报错 → 蒙层消失 → 路由回到 `/siview-base/app-card`。再开启子应用 dev server，再次点击同一卡片 → **必须能加载成功**（这是修复 bug 14 的核心验证）。
5. 浏览器刷新 `/siview-base/<appKey>/project-card` → 应正确重新加载。
6. 点击同 appKey 的不同分支 → 旧实例卸载，新实例以新 url 注册并加载。
7. 点击卡片立刻按浏览器后退 → 加载取消，状态干净，可再次点击。
8. 故意把子应用代码里 `SUB_APP_KEY` 改成不同值 → 弹"appKey 不一致"，状态清理，路由不变。

---

## 9. 风险与影响面

- 影响：基座 6 个文件 + 1 个新 service + 1 个新组件；子应用零改动。
- `enterBranchMicroApp` 被删除 —— 若仍有外部调用，需先全局搜索，已在 store 与 AppCard 内未见使用。
- `LOAD_ERROR` 状态被删除 —— 已搜索：仅在本次涉及的 4 个文件中使用，全部一并改。
- 切到 `qiankun.unloadApplication` 是 qiankun 官方 API，行为稳定。
- 删除的硬编码 dev 端口映射不会影响生产（生产从未走过那段）。

---

## 10. 验收

- 上述测试要点 1–8 全部通过。
- 重复点击同一失败卡片可恢复（spec 第 14 条核心 bug）。
- 刷新场景可正确重新加载（spec 第 10 条）。
- 错误提示对每次失败仅出现一次（spec 第 9 条）。
- `git grep` 不再出现已删除的死函数与硬编码端口映射。
