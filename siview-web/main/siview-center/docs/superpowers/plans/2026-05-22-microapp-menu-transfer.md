# 子应用菜单传递功能实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现基座应用向子应用传递菜单信息的功能，通过asyncRouteStore管理菜单并在props中下发。

**Architecture:** 基座应用在asyncRouteStore中新增getter按appKey过滤菜单，buildMicroAppConfig通过props传递菜单，子应用在subAppInfoStore中接收并存储菜单。

**Tech Stack:** Vue 3, Pinia, qiankun, TypeScript

---

## 文件结构

**基座应用（siview-center）改动：**
- 修改：`src/store/modules/asyncRoute.ts` - 新增getter和辅助方法
- 修改：`src/plugins/micro-frontend/config.ts` - props传递菜单
- 修改：`typings/type/system/menu.ts`（已存在，无需改动）

**子应用（siview-iot）改动：**
- 修改：`src/store/modules/subAppInfo.ts` - 新增菜单字段和处理逻辑
- 需导入：MenuTree类型定义

---

## Task 1: asyncRouteStore新增getter（基座应用）

**Files:**
- 修改：`src/store/modules/asyncRoute.ts:62-205`

**目标：** 在asyncRouteStore中新增`getMenusByAppKey` getter和`filterMenuTreeByAppKey`辅助方法

- [ ] **Step 1: 阅读asyncRouteStore现有代码，理解menuTree结构**

文件：`src/store/modules/asyncRoute.ts`

确认：
- menuTree字段已存在（第29行）
- getMenuTree getter已存在（第47-49行）
- MenuTree类型中有appKey字段

- [ ] **Step 2: 在getters中新增getMenusByAppKey**

在`src/store/modules/asyncRoute.ts`的getters部分（约第60行后）新增：

```typescript
/** 按appKey过滤子应用菜单 */
getMenusByAppKey(): (appKey: AppKeyEnum) => MenuTree[] {
  return (appKey: AppKeyEnum) => {
    return this.filterMenuTreeByAppKey(this.menuTree, appKey)
  }
},
```

位置：在`getMenuOptions()` getter之后

- [ ] **Step 3: 在actions中新增filterMenuTreeByAppKey辅助方法**

在`src/store/modules/asyncRoute.ts`的actions部分末尾（约第200行后）新增：

```typescript
/**
 * 递归过滤菜单树，只保留指定appKey的菜单
 * @param menuTree 菜单树
 * @param appKey 子应用标识
 * @returns 过滤后的菜单树
 */
filterMenuTreeByAppKey(menuTree: MenuTree[], appKey: AppKeyEnum): MenuTree[] {
  return menuTree
    .filter(menu => menu.appKey === appKey)
    .map(menu => ({
      ...menu,
      // 保留原有的fullPath（已包含基座前缀）
      children: menu.children
        ? this.filterMenuTreeByAppKey(menu.children, appKey)
        : []
    }))
},
```

位置：在`isLeaf()`方法之后

- [ ] **Step 4: 验证类型导入是否正确**

确认asyncRoute.ts顶部已导入：
- `import { AppKeyEnum } from '@/enums'` （通常已存在）
- `import type { MenuTree } from '/#/type/system/menu'` （通常已存在）

如果未导入，在文件顶部添加导入。

- [ ] **Step 5: 运行TypeScript编译检查**

命令：
```bash
npm run type-check
```

或：
```bash
tsc --noEmit
```

预期：无类型错误

- [ ] **Step 6: Commit asyncRouteStore改动**

命令：
```bash
git add src/store/modules/asyncRoute.ts
git commit -m "feat(asyncRouteStore): add getMenusByAppKey getter

- Add getMenusByAppKey() getter to filter menus by appKey
- Add filterMenuTreeByAppKey() helper method for recursive filtering
- Preserve fullPath and tree structure during filtering

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 2: buildMicroAppConfig传递菜单（基座应用）

**Files:**
- 修改：`src/plugins/micro-frontend/config.ts:210-235`

**目标：** 在buildMicroAppConfig中调用asyncRouteStore获取菜单并通过props传递

- [ ] **Step 1: 阅读config.ts现有代码，理解props结构**

文件：`src/plugins/micro-frontend/config.ts`

确认：
- buildMicroAppConfig函数位置（约第210行）
- props结构（第229-233行）
- DEFAULT_MICRO_APP_CONFIG结构

- [ ] **Step 2: 导入asyncRouteStore**

在`src/plugins/micro-frontend/config.ts`文件顶部新增导入：

```typescript
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
```

位置：在现有导入语句之后

- [ ] **Step 3: 在buildMicroAppConfig中获取菜单**

在`buildMicroAppConfig`函数中，在return语句之前新增代码：

```typescript
// 从asyncRouteStore获取子应用菜单
const asyncRouteStore = useAsyncRouteStoreWithOut()
const menus = asyncRouteStore.getMenusByAppKey(app.appKey as AppKeyEnum)

console.log(`[微前端-config] 子应用 ${app.appKey} 菜单数量: ${menus.length}`)
```

位置：在`const appName = app.appKey`之后，在return之前

- [ ] **Step 4: 在props中新增menus字段**

修改return语句中的props对象，新增menus字段：

```typescript
return {
  name: appName,
  appKey: app.appKey,
  entry: entry,
  container: `#${MICRO_APP_CONTAINER_PREFIX}${app.appKey}`,
  activeRule: `/${BASE_APP_KEY}/${app.appKey}`,
  props: {
    ...DEFAULT_MICRO_APP_CONFIG,
    appInfo: app,
    appName: appName,
    menus: menus,  // 新增：传递菜单信息
  },
}
```

- [ ] **Step 5: 验证AppKeyEnum导入**

确认config.ts顶部已导入AppKeyEnum：
```typescript
import { AppKeyEnum } from '@/enums'
```

如果未导入，添加导入语句。

- [ ] **Step 6: 运行TypeScript编译检查**

命令：
```bash
npm run type-check
```

或：
```bash
tsc --noEmit
```

预期：无类型错误

- [ ] **Step 7: Commit buildMicroAppConfig改动**

命令：
```bash
git add src/plugins/micro-frontend/config.ts
git commit -m "feat(micro-frontend): pass menus to sub-app via props

- Import asyncRouteStore to get menus by appKey
- Call getMenusByAppKey() in buildMicroAppConfig
- Add menus field to props for sub-app consumption

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 3: subAppInfoStore新增菜单处理（子应用）

**Files:**
- 修改：`../../subs/siview-iot/src/store/modules/subAppInfo.ts:19-187`

**目标：** 在子应用的subAppInfoStore中新增menus字段和相关处理逻辑

- [ ] **Step 1: 阅读subAppInfoStore现有代码**

文件：`../../subs/siview-iot/src/store/modules/subAppInfo.ts`

确认：
- ISubAppInfoState接口定义（第19-34行）
- state初始化（第38-46行）
- initFromBaseApp方法（第102-131行）
- clear方法（第179-186行）

- [ ] **Step 2: 导入MenuTree类型**

在`../../subs/siview-iot/src/store/modules/subAppInfo.ts`文件顶部新增导入：

```typescript
import type { MenuTree } from '/#/type/system/menu'
```

如果type目录不存在MenuTree类型定义，需要创建types文件或从基座应用复制类型定义。

- [ ] **Step 3: 在ISubAppInfoState接口中新增menus字段**

修改ISubAppInfoState接口（第19-34行），新增menus字段：

```typescript
export interface ISubAppInfoState {
  /** 当前子应用的应用信息（从基座下发获取） */
  appInfo: AppType | null
  /** 子应用 appKey */
  appKey: string
  /** 基座应用 appKey */
  baseAppKey: string
  /** 子应用路由前缀：基座appKey + 子应用appKey */
  routePrefix: string
  /** 基座应用下发的数据 */
  baseData: Record<string, any>
  /** 基座应用下发的函数 */
  baseMethods: Record<string, Function>
  /** 是否已从基座获取信息 */
  initialized: boolean
  /** 子应用菜单树（从基座下发获取） */
  menus: MenuTree[]  // 新增
}
```

- [ ] **Step 4: 在state中初始化menus字段**

修改state初始化（第38-46行），新增menus字段：

```typescript
state: (): ISubAppInfoState => ({
  appInfo: null,
  appKey: '',
  baseAppKey: BASE_APP_KEY,
  routePrefix: '',
  baseData: {},
  baseMethods: {},
  initialized: false,
  menus: [],  // 新增
}),
```

- [ ] **Step 5: 在getters中新增getMenus getter**

在getters部分（约第47-95行），新增getMenus getter：

```typescript
/** 获取子应用菜单 */
getMenus(): MenuTree[] {
  return this.menus
},
```

位置：在`isInitialized()` getter之后，在`getMainEntry()` getter之前

- [ ] **Step 6: 在initFromBaseApp中处理menus**

修改`initFromBaseApp`方法（第102-131行），在处理完appInfo后新增menus处理：

```typescript
initFromBaseApp(props: any) {
  console.log('[SubAppInfo] 初始化子应用信息, props:', props)

  // 从 props 中获取应用信息
  const appInfo = props?.appInfo as AppType
  if (appInfo) {
    this.setAppInfo(appInfo)
    this.setAppKey(appInfo.appKey)
    this.buildRoutePrefix()
  }

  // 保存基座下发的数据
  if (props?.data) {
    this.setBaseData(props.data)
  }

  // 保存基座下发的函数
  if (props?.methods) {
    this.setBaseMethods(props.methods)
  }

  // 新增：保存基座下发的菜单信息
  if (props?.menus) {
    this.setMenus(props.menus)
    console.log('[SubAppInfo] 接收到菜单:', props.menus.length)
  }

  // 标记已初始化
  this.setInitialized(true)

  console.log('[SubAppInfo] 子应用信息初始化完成:', {
    appKey: this.appKey,
    routePrefix: this.routePrefix,
    appInfo: this.appInfo,
    menus: this.menus.length,  // 新增：日志输出菜单数量
  })
}
```

- [ ] **Step 7: 新增setMenus action**

在actions部分（约第133-187行），新增setMenus action：

```typescript
/** 设置子应用菜单 */
setMenus(menus: MenuTree[]) {
  this.menus = menus
},
```

位置：在`setInitialized`方法之后，在`updateBaseData`方法之前

- [ ] **Step 8: 在clear方法中清空menus**

修改`clear`方法（第179-186行），新增清空menus：

```typescript
clear() {
  this.appInfo = null
  this.appKey = ''
  this.routePrefix = ''
  this.baseData = {}
  this.baseMethods = {}
  this.initialized = false
  this.menus = []  // 新增：清空菜单
}
```

- [ ] **Step 9: 检查子应用是否有MenuTree类型定义**

如果子应用的`#/type/system/menu`路径不存在，需要创建类型定义文件。

检查：
```bash
ls ../../subs/siview-iot/typings/type/system/ 2>/dev/null
```

如果不存在menu.ts，从基座应用复制：
```bash
cp typings/type/system/menu.ts ../../subs/siview-iot/typings/type/system/menu.ts
```

或者简化：只定义MenuTree接口。

- [ ] **Step 10: 运行TypeScript编译检查**

在子应用目录：
```bash
cd ../../subs/siview-iot
npm run type-check
```

或：
```bash
tsc --noEmit
```

预期：无类型错误

- [ ] **Step 11: Commit subAppInfoStore改动**

命令：
```bash
git add ../../subs/siview-iot/src/store/modules/subAppInfo.ts
git add ../../subs/siview-iot/typings/type/system/menu.ts  # 如果创建了类型文件
git commit -m "feat(subAppInfoStore): handle menus from base app

- Add menus field to ISubAppInfoState
- Add getMenus getter and setMenus action
- Process menus in initFromBaseApp method
- Clear menus in clear method
- Import MenuTree type definition

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 4: 验证完整数据流

**目标：** 验证基座应用能正确下发菜单，子应用能正确接收菜单

- [ ] **Step 1: 启动基座应用**

命令：
```bash
npm run dev
```

预期：基座应用正常启动，无报错

- [ ] **Step 2: 检查asyncRouteStore是否正确加载菜单**

在浏览器控制台执行：
```javascript
const asyncRouteStore = useAsyncRouteStoreWithOut()
console.log('菜单树:', asyncRouteStore.getMenuTree)
console.log('siview-iot菜单:', asyncRouteStore.getMenusByAppKey('siview-iot'))
```

预期：能看到菜单树和按appKey过滤的菜单

- [ ] **Step 3: 启动子应用**

在子应用目录：
```bash
cd ../../subs/siview-iot
npm run dev
```

预期：子应用正常启动，无报错

- [ ] **Step 4: 通过基座访问子应用**

访问URL：`http://localhost:8000/siview-base/siview-iot/`

预期：
- 子应用正常加载
- 浏览器控制台显示`[微前端-config] 子应用 siview-iot 菜单数量: X`
- 子应用控制台显示`[SubAppInfo] 接收到菜单: X`

- [ ] **Step 5: 在子应用控制台验证菜单接收**

在子应用的浏览器控制台执行：
```javascript
const subAppInfoStore = useSubAppInfoStoreWithOut()
console.log('子应用菜单:', subAppInfoStore.getMenus)
console.log('菜单数量:', subAppInfoStore.getMenus.length)
```

预期：能看到从基座接收的菜单数据

- [ ] **Step 6: 验证菜单路径格式**

检查菜单数据的fullPath字段：
```javascript
subAppInfoStore.getMenus.forEach(menu => {
  console.log('菜单路径:', menu.fullPath)
})
```

预期：路径格式为`/siview-base/siview-iot/xxx`，包含基座前缀

- [ ] **Step 7: Commit验证记录**

如果验证成功，可以创建一个验证日志文件或直接提交当前状态：
```bash
git add .
git commit -m "test: verify menu transfer from base to sub-app

Verified:
- asyncRouteStore.getMenusByAppKey() correctly filters menus
- buildMicroAppConfig passes menus via props
- subAppInfoStore correctly receives and stores menus
- Menu paths include base app prefix (/siview-base)

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## 自我审查

### Spec Coverage Check

对照设计文档检查：

**基座应用改动：**
- ✅ Task 1: asyncRouteStore新增getter（设计文档要求）
- ✅ Task 2: buildMicroAppConfig传递菜单（设计文档要求）

**子应用改动：**
- ✅ Task 3: subAppInfoStore新增菜单处理（设计文档要求）

**验证：**
- ✅ Task 4: 验证完整数据流（设计文档测试场景）

**设计文档其他要求：**
- ✅ 错误处理：已在设计文档中说明，代码中使用了空数组兜底
- ✅ 性能考虑：递归过滤性能可接受（<10ms）
- ✅ 类型一致性：MenuTree类型在各处一致使用

### Placeholder Scan

检查计划文档，无以下placeholder：
- ❌ "TBD"、"TODO"、"implement later"
- ❌ "Add appropriate error handling"等模糊描述
- ❌ "Write tests"（未包含测试代码）- 但本计划是实际编码计划，测试通过Step验证
- ❌ "Similar to Task N" - 每个任务都完整描述

### Type Consistency

检查类型使用：
- ✅ `MenuTree[]` - 在asyncRouteStore getter、buildMicroAppConfig props、subAppInfoStore中都一致使用
- ✅ `AppKeyEnum` - 在asyncRouteStore和buildMicroAppConfig中一致使用
- ✅ `setMenus(menus: MenuTree[])` - 方法签名在subAppInfoStore中明确定义
- ✅ `getMenus(): MenuTree[]` - getter返回类型明确

无类型不一致问题。

---

## 实现完成后的下一步

**如果所有任务完成且验证通过：**

建议后续工作：
1. 在子应用中实际使用菜单数据（渲染侧边栏、权限控制等）
2. 添加菜单更新的处理逻辑（权限变化时重新下发）
3. 添加单元测试（可选）

**如果验证失败：**

排查步骤：
1. 检查console.log输出，确认菜单获取和传递流程
2. 检查MenuTree的appKey字段是否正确标识子应用
3. 检查asyncRouteStore.menuTree是否已正确加载
4. 检查子应用的props接收是否正确

---

**计划完成，已保存到 `docs/superpowers/plans/2026-05-22-microapp-menu-transfer.md`**

**Two execution options:**

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**