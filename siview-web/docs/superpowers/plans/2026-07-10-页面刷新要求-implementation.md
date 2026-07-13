# 页面刷新要求 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现特殊登录地址 `/login/{appKey}/{branchKey}` 分支登录功能，并为浏览器刷新子应用路由场景补全 entry 覆盖机制。

**Architecture:** 在基座 `microAppService` 新增 entry 覆盖机制（pending override），让分支登录能指定目标分支的 entry；新增分支登录 API、store action、登录页视图和路由守卫，未登录走表单登录、已登录直接重定向进入子应用。子应用侧无需改动。

**Tech Stack:** Vue 3 + TypeScript + Pinia + Vue Router + qiankun + naive-ui

## Global Constraints

- 不硬编码：appKey/路径前缀用 `AppKeyEnum`、`BASE_APP_ROUTE_PREFIX` 等已有常量
- 分支登录接口：`POST /login/{appKey}/{branchKey}`，body `{username, password}`，响应 `{baseTokenInfo, appTokenInfo, user}`（与 `POST /login` 一致）
- 密码加密复用 `encryptPassword(password, loginSetting.passwordSecretKey)`
- token 存储 key 规则：`${大写APPKEY}__ACCESS_TOKEN`（`-` 替换为 `_`）
- 失败回退到 `/siview-base`（基座根路由）
- **不主动 git commit**：每个 task 结束后由用户自行 commit

## 文件结构

| 文件 | 变更 | 职责 |
|------|------|------|
| `main/siview-center/src/plugins/micro-frontend/microAppService.ts` | 修改 | 新增 `pendingEntryOverride` Map、`setPendingEntryOverride`、`prepareBranchEntry`；修改 `bootstrapFromUrl` entry 解析 |
| `main/siview-center/src/api/system/login.ts` | 修改 | 新增 `branchLogin` API 函数 |
| `main/siview-center/src/store/modules/user.ts` | 修改 | 新增 `branchLogin` action |
| `main/siview-center/src/hooks/core/useUserInfo.ts` | 修改 | 新增 `branchLogin` 方法并导出 |
| `main/siview-center/src/router/constant.ts` | 修改 | 新增 `BranchLoginRoute`，加入 `whiteList` |
| `main/siview-center/src/router/index.ts` | 修改 | 在 routes 数组中添加 branchLogin 路由 |
| `main/siview-center/src/router/router-guards.ts` | 修改 | beforeEach 新增 branchLogin 分支（未登录放行/已登录重定向） |
| `main/siview-center/src/views/branch-login.vue` | 新建 | 分支登录页，复用 login.vue 表单 UI |

---

### Task 1: microAppService entry 覆盖机制

**Files:**
- Modify: `main/siview-center/src/plugins/micro-frontend/microAppService.ts`

**Interfaces:**
- Produces: `setPendingEntryOverride(appKey: string, entryUrl: string): void` — 供 branch-login 视图和路由守卫调用
- Produces: `prepareBranchEntry(appKey: string, branchKey: string): Promise<boolean>` — 供路由守卫已登录路径调用
- Consumes: `useUserStoreWithOut`（已导入）、`extractEntryUrl`（已导入 from `./url-utils`）

- [ ] **Step 1: 添加 pendingEntryOverride Map 和 setPendingEntryOverride 导出**

在 `microAppService.ts` 的 `retryGeneration` 声明之后（约 line 228 附近，`activeCardKeys` 声明之前），添加：

```typescript
/**
 * entry 覆盖：外部（分支登录等）指定的「目标分支 entry」。
 * bootstrapFromUrl 优先使用此值，命中后清除并由 afterMount 持久化。
 */
const pendingEntryOverride = new Map<string, string>()

/**
 * 设置 entry 覆盖：让下次 bootstrapFromUrl 使用指定分支的 entry。
 * @param appKey 子应用标识
 * @param entryUrl 目标分支的 entry URL（经 extractEntryUrl 处理）
 */
export function setPendingEntryOverride(appKey: string, entryUrl: string): void {
  pendingEntryOverride.set(appKey, entryUrl)
}
```

- [ ] **Step 2: 修改 bootstrapFromUrl 的 entry 解析优先级**

在 `bootstrapFromUrl` 函数（约 line 600-604）中，找到：

```typescript
  // 刷新优先复用上次成功加载的 entry（直接 localStorage 持久化，不依赖 Pinia 时序）
  // 否则回退到 branches[0].url。
  const persistedEntry = getPersistedEntry(appKey)
  const fallbackEntry = extractEntryUrl(app.branches?.[0]?.url || null)
  const entryUrl = persistedEntry || fallbackEntry
  if (!entryUrl) {
    window.$message?.error(`子应用 ${appKey} 入口地址无效`)
    return
  }
```

替换为：

```typescript
  // entry 优先级：pendingOverride（分支登录指定）> persistedEntry（上次成功）> branches[0]
  const override = pendingEntryOverride.get(appKey)
  const persistedEntry = getPersistedEntry(appKey)
  const fallbackEntry = extractEntryUrl(app.branches?.[0]?.url || null)
  const entryUrl = override || persistedEntry || fallbackEntry
  if (!entryUrl) {
    window.$message?.error(`子应用 ${appKey} 入口地址无效`)
    return
  }
  // 消费 override：清除暂存。成功挂载后由 afterMount -> notifyMounted 持久化。
  if (override) {
    pendingEntryOverride.delete(appKey)
    console.log(`[microAppService] bootstrapFromUrl 使用 override entry: ${appKey} -> ${entryUrl}`)
  }
```

- [ ] **Step 3: 添加 prepareBranchEntry 导出函数**

在 `bootstrapFromUrl` 函数之后（约 line 644 之后，`handleLoadError` 函数之前），添加：

```typescript
/**
 * 解析分支 entry 并设置覆盖：供路由守卫（已登录路径）和分支登录视图调用。
 * 1. 确保 userApps 就绪
 * 2. 按 appKey 找 app，按 branchKey 找 branch，提取 entry
 * 3. 设置 pendingEntryOverride
 * @returns true 表示成功解析并设置覆盖；false 表示 appKey/branchKey 无效
 */
export async function prepareBranchEntry(appKey: string, branchKey: string): Promise<boolean> {
  if (!appKey || !branchKey) return false

  const userStore = useUserStoreWithOut()
  if (!userStore.getUserApps?.length) {
    try {
      await userStore.requestUserApps()
    } catch (e) {
      console.warn('[microAppService] prepareBranchEntry: requestUserApps 失败:', e)
      return false
    }
  }

  const app = userStore.getUserApps.find(a => a.appKey === appKey)
  if (!app) {
    console.warn(`[microAppService] prepareBranchEntry: 未找到 appKey=${appKey}`)
    return false
  }

  const branch = app.branches?.find(b => b.branchKey === branchKey)
  if (!branch) {
    console.warn(`[microAppService] prepareBranchEntry: 未找到 branchKey=${branchKey}`)
    return false
  }

  const entryUrl = extractEntryUrl(branch.url || null)
  if (!entryUrl) {
    console.warn(`[microAppService] prepareBranchEntry: entry 无效 appKey=${appKey} branchKey=${branchKey}`)
    return false
  }

  setPendingEntryOverride(appKey, entryUrl)
  return true
}
```

- [ ] **Step 4: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit 2>&1 | head -30`
Expected: 无新增错误（可能与本次无关的已有错误）

- [ ] **Step 5: 检查点 — 供用户 commit**

---

### Task 2: 分支登录 API + store action + hook

**Files:**
- Modify: `main/siview-center/src/api/system/login.ts`
- Modify: `main/siview-center/src/store/modules/user.ts`
- Modify: `main/siview-center/src/hooks/core/useUserInfo.ts`

**Interfaces:**
- Produces: `branchLogin(params, pathParams)` API 函数
- Produces: `userStore.branchLogin(params, pathParams): Promise<boolean>` action
- Produces: `useUserInfo().branchLogin(params, pathParams)` 方法
- Consumes: `LoginResponse` 类型（已有）、`encryptPassword`（已有）、`saveAppToken`（from `@/utils/token-storage`）

- [ ] **Step 1: 在 api/system/login.ts 添加 branchLogin 函数**

在 `login.ts` 的 `login` 函数之后（`logout` 函数之前），添加：

```typescript
/**
 * @description: 分支登录 — 一次登录直接进入特定应用分支
 * @param params 用户名密码
 * @param pathParams appKey 和 branchKey
 */
export async function branchLogin(
  params: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'>,
  pathParams: { appKey: string; branchKey: string },
) {
  return http.request<LoginResponse>(
    {
      url: `/login/${pathParams.appKey}/${pathParams.branchKey}`,
      method: 'POST',
      data: params,
    },
    {
      withToken: false,
    }
  )
}
```

- [ ] **Step 2: 在 user.ts store 添加 import**

在 `user.ts` 的 import 行（line 9）：
```typescript
import { login, logout as doLogout, getUserInfo, getUserApps } from '@/api/system/login'
```
改为：
```typescript
import { login, logout as doLogout, getUserInfo, getUserApps, branchLogin as branchLoginApi } from '@/api/system/login'
```

在 `user.ts` 的 import 区域（line 14 之后）添加：
```typescript
import { saveAppToken } from '@/utils/token-storage'
```

- [ ] **Step 3: 在 user.ts store 添加 branchLogin action**

在 `requestBaseToken` 函数之后（约 line 236，`checkTokens` 之前），添加：

```typescript
    /**
     * 分支登录 — 一次登录拿到 baseToken + appToken
     * @param params 用户名密码
     * @param pathParams appKey 和 branchKey
     */
    async branchLogin(
      params: OptionalPick<LoginParams, 'username' | 'password', 'code' | 'uuid'>,
      pathParams: { appKey: string; branchKey: string },
    ): Promise<boolean> {
      try {
        if (!params) return false
        const { loginSetting } = useSystemSetting()
        const payload = cloneDeep(params)
        const secretKey = loginSetting.passwordSecretKey
        payload.password = encryptPassword(payload.password, secretKey)

        window.$loading.start('正在登录...')
        try {
          const response = await branchLoginApi(payload, pathParams)
          if (response.success && response.data) {
            const { baseTokenInfo, appTokenInfo, user } = response.data
            // 保存 baseToken
            Storage.set(createAccessTokenKey(AppKeyEnum.SIVIEW_BASE), baseTokenInfo.token, baseTokenInfo.expiresIn)
            // 保存 appToken（分支登录直接返回，无需再调 /token/grant）
            saveAppToken(pathParams.appKey, appTokenInfo.token, appTokenInfo.expiresIn)
            this.setUserInfo(user)
            this.markUserInfoUpdated()
            await this.requestUserAvatar()
            window.$loading.stop()
            return true
          }
          window.$loading.stop()
          return false
        } catch (error) {
          console.log('分支登陆报错', error)
          window.$loading.stop()
          return false
        }
      } catch (error) {
        console.error(error)
        window.$message.error('分支登录失败,请重试')
        return false
      }
    },
```

- [ ] **Step 4: 在 useUserInfo.ts hook 添加 branchLogin 方法**

在 `useUserInfo.ts` 的 `const login = (...)` 之后（约 line 45），添加：

```typescript
  const branchLogin = (
    params: Parameters<typeof userStore.login>[0],
    pathParams: { appKey: string; branchKey: string },
  ) => userStore.branchLogin(params, pathParams)
```

在 return 对象的 `login,` 之后添加 `branchLogin,`：

```typescript
  return {
    isAdmin,
    getUserInfo,
    getUserList,
    needUpdateUserInfo,
    needUpdateUserList,
    refreshToken,
    createOptions,
    findUser,
    findUsers,
    getToken,
    checkToken,
    requestBaseToken,
    clear,
    login,
    branchLogin,
    logout,
    requestUserInfo,
    requestUserList,
    setUserInfo,
    setUserAvatar
  }
```

- [ ] **Step 5: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit 2>&1 | head -30`
Expected: 无新增错误

- [ ] **Step 6: 检查点 — 供用户 commit**

---

### Task 3: 分支登录路由 + 守卫

**Files:**
- Modify: `main/siview-center/src/router/constant.ts`
- Modify: `main/siview-center/src/router/index.ts`
- Modify: `main/siview-center/src/router/router-guards.ts`

**Interfaces:**
- Produces: `BranchLoginRoute` 路由定义（name = `'branchLogin'`，path = `/login/:appKey/:branchKey`）
- Consumes: `prepareBranchEntry`（from Task 1）、`BASE_PATH`（已定义于 line 18）

- [ ] **Step 1: 在 constant.ts 添加 BranchLoginRoute 和白名单**

在 `constant.ts` 的 `LoginRoute` 定义之后（约 line 73），添加：

```typescript
export const BranchLoginRoute: AppRouteRecordRaw = {
  path: '/login/:appKey/:branchKey',
  name: 'branchLogin',
  component: () => import('@/views/branch-login.vue'),
  meta: {
    title: '分支登录 | SiView',
    requiresAuth: false,
  },
}
```

修改 `whiteList`（line 200）：
```typescript
export const whiteList: RouteRecordName[] = [LoginRoute.name, BranchLoginRoute.name]
```

- [ ] **Step 2: 在 router/index.ts 注册路由**

在 `index.ts` 的 import 中添加 `BranchLoginRoute`。修改 import 块（line 6-13）：

```typescript
import {
  LoginRoute,
  BranchLoginRoute,
  RedirectRoute,
  NotFoundErrorRoute,
  UnauthorizedRoute,
  ForbiddenRoute,
  ServerErrorRoute,
} from "./constant";
```

在 routes 数组中，`LoginRoute`（path: `/login`）之后添加：

```typescript
  // 分支登录路由 - /login/:appKey/:branchKey
  BranchLoginRoute as RouteRecordRaw,
```

- [ ] **Step 3: 在 router-guards.ts 添加 import**

在 `router-guards.ts` 的 import 区域（line 14 附近，其他 `@/plugins` import 附近）添加：

```typescript
import { prepareBranchEntry } from '@/plugins/micro-frontend/microAppService'
```

注：`BASE_PATH`（= `/${AppKeyEnum.SIVIEW_BASE}`）已在 line 18 定义，复用即可，无需额外 import。

- [ ] **Step 4: 在 router-guards.ts beforeEach 添加 branchLogin 处理**

在 `beforeEach` 中，`to.path === LoginRoute.path` 判断（line 81-83）之前插入。

注意：未登录时 `branchLogin` 已在白名单中，line 73-79 会直接 `return true` 放行到登录页，所以这里只需处理已登录的情况：

```typescript
    // 分支登录路由：已登录则直接进入子应用（未登录已在上方白名单放行）
    if (to.name === 'branchLogin') {
      const appKey = to.params.appKey as string
      const branchKey = to.params.branchKey as string
      try {
        const ok = await prepareBranchEntry(appKey, branchKey)
        if (ok) {
          return { path: `${BASE_PATH}/${appKey}/`, replace: true }
        }
      } catch (e) {
        console.warn('[路由守卫] prepareBranchEntry 失败:', e)
      }
      return { path: BASE_PATH, replace: true }
    }
```

- [ ] **Step 5: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit 2>&1 | head -30`
Expected: 无新增错误

- [ ] **Step 6: 检查点 — 供用户 commit**

---

### Task 4: 分支登录视图

**Files:**
- Create: `main/siview-center/src/views/branch-login.vue`

**Interfaces:**
- Consumes: `useUserInfo().branchLogin`（from Task 2）、`prepareBranchEntry`（from Task 1）、路由参数 `appKey`/`branchKey`
- 路由跳转：成功后 `router.replace('/siview-base/{appKey}/')`；失败回退 `/siview-base`

- [ ] **Step 1: 创建 branch-login.vue**

创建 `main/siview-center/src/views/branch-login.vue`：

```vue
<template>
  <div class="login-container mosaic-bg flex items-center justify-center min-h-screen">
    <NCard class="login-card" :bordered="false">
      <div class="login-header">
        <div class="logo">
          <svg class="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
            />
          </svg>
        </div>
        <h1 class="title">物联网设备管理平台</h1>
        <p class="subtitle">分支登录</p>
      </div>

      <div class="branch-info">
        <p>应用标识：<span>{{ appKey }}</span></p>
        <p>分支标识：<span>{{ branchKey }}</span></p>
      </div>

      <NForm
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-placement="top"
        require-mark-placement="right-hanging"
      >
        <NFormItem path="username" label="用户名">
          <NInput
            v-model:value="formData.username"
            placeholder="请输入用户名"
            size="large"
            @keyup.enter="handleLogin"
          />
        </NFormItem>

        <NFormItem path="password" label="密码">
          <NInput
            v-model:value="formData.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            show-password-on="click"
            @keyup.enter="handleLogin"
          />
        </NFormItem>

        <div class="login-btn">
          <NButton type="primary" size="large" :loading="loading" block @click="handleLogin">
            登 录
          </NButton>
        </div>
      </NForm>
    </NCard>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { NCard, NForm, NFormItem, NInput, NButton } from 'naive-ui'
import type { FormInst, FormRules } from 'naive-ui'
import { useUserInfo } from '@/hooks'
import { prepareBranchEntry } from '@/plugins/micro-frontend/microAppService'
import { BASE_APP_ROUTE_PREFIX } from '@/router/constant'

const router = useRouter()
const route = useRoute()
const { branchLogin } = useUserInfo()

const appKey = computed(() => route.params.appKey as string)
const branchKey = computed(() => route.params.branchKey as string)

const formRef = ref<FormInst | null>(null)
const loading = ref(false)

const formData = reactive({
  username: 'test2',
  password: 'A1111111',
})

const rules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, message: '用户名至少 3 个字符', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 个字符', trigger: 'blur' },
  ],
}

/**
 * 分支登录：登录成功后设置 entry 覆盖，跳转子应用路径
 */
async function handleLogin() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const ok = await branchLogin(formData, {
      appKey: appKey.value,
      branchKey: branchKey.value,
    })
    loading.value = false

    if (!ok) {
      window.$message.destroyAll()
      window.$message.error('分支登录失败')
      return
    }

    // 设置 entry 覆盖（按 branchKey 匹配分支 entry）
    const entryPrepared = await prepareBranchEntry(appKey.value, branchKey.value)
    if (!entryPrepared) {
      window.$message.error('应用或分支不存在，已跳转主页')
      router.replace(BASE_APP_ROUTE_PREFIX)
      return
    }

    window.$message.destroyAll()
    window.$message.success('登录成功')
    router.replace(`${BASE_APP_ROUTE_PREFIX}/${appKey.value}/`)
  } catch (error) {
    console.error('分支登录失败:', error)
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  position: relative;
  min-height: 100vh;
}

.login-card {
  width: 400px;
  max-width: 90vw;
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(56, 189, 248, 0.2);
  position: relative;
}

.login-header {
  text-align: center;
  margin-bottom: 24px;
}

.logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  color: white;
  margin-bottom: 16px;
}

.title {
  font-size: 24px;
  font-weight: 600;
  color: #f1f5f9;
  margin: 0 0 8px 0;
}

.subtitle {
  font-size: 14px;
  color: #94a3b8;
  margin: 0;
}

.branch-info {
  margin-bottom: 24px;
  padding: 12px 16px;
  border-radius: 8px;
  background: rgba(14, 165, 233, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.2);
}

.branch-info p {
  font-size: 13px;
  color: #cbd5e1;
  margin: 4px 0;
}

.branch-info span {
  color: #38bdf8;
  font-family: monospace;
}

.login-btn {
  margin-top: 24px;
}
</style>

<style>
:root.light .login-container {
  background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
}

:root.light .login-card {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(14, 165, 233, 0.2);
}

:root.light .title {
  color: #1e293b;
}

:root.light .subtitle {
  color: #64748b;
}

:root.light .branch-info {
  background: rgba(14, 165, 233, 0.05);
}

:root.light .branch-info p {
  color: #475569;
}

:root.light .branch-info span {
  color: #0284c7;
}
</style>
```

- [ ] **Step 2: 类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit 2>&1 | head -30`
Expected: 无新增错误

- [ ] **Step 3: 检查点 — 供用户 commit**

---

### Task 5: 类型检查与验证

**Files:**
- 无修改，仅验证

- [ ] **Step 1: 全量类型检查**

Run: `cd main/siview-center && npx vue-tsc --noEmit 2>&1 | head -50`
Expected: 无新增错误（忽略已有的无关错误）

- [ ] **Step 2: 开发服务器启动验证**

Run: `cd main/siview-center && npm run dev`（后台运行，确认能启动无报错后可停止）
Expected: Vite 正常启动，无 import 解析错误

- [ ] **Step 3: 手动验证清单**

启动开发服务器后，逐项验证（需要后端 + 登录态）：

**需求2 — 未登录分支登录：**
- [ ] 未登录状态，浏览器输入 `/login/siview-admin/{branchKey}` -> 显示分支登录页
- [ ] 输入正确账密 -> 登录成功 -> 跳转 `/siview-base/siview-admin/` -> 子应用加载
- [ ] 输入错误账密 -> 提示失败，停留在登录页

**需求2 — 已登录分支登录：**
- [ ] 已登录状态，浏览器输入 `/login/siview-admin/{branchKey}` -> 直接跳转 `/siview-base/siview-admin/` -> 子应用加载
- [ ] 输入无效 appKey -> 回退 `/siview-base`
- [ ] 输入无效 branchKey -> 回退 `/siview-base`

**需求1 — 浏览器刷新：**
- [ ] 子应用已加载，浏览器刷新 `/siview-base/siview-admin/project-card` -> 基座 + 子应用重新加载
- [ ] 子应用已加载，浏览器刷新子应用内部深链（如 `/siview-base/siview-admin/project-core/xxx`）-> 正确加载

- [ ] **Step 4: 检查点 — 全部完成，供用户 commit**
