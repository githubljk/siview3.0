# 应用分支进入按钮实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在应用分支页面操作列增加进入按钮，点击后动态加载指定分支版本的子应用

**Architecture:** 采用动态重注册方式。点击进入按钮时，先从 microAppStore 移除子应用记录（触发 qiankun 卸载），然后使用当前分支的 url 作为 entry 重新注册子应用，最后跳转到子应用路由。

**Tech Stack:** Vue 3 + Naive UI + qiankun 微前端 + Pinia 状态管理

---

## 文件结构

| 文件 | 操作 | 说明 |
|------|------|------|
| `src/plugins/micro-frontend/registerApps.ts` | 修改 | 新增 `enterBranchMicroApp` 函数 |
| `src/store/modules/microApp.ts` | 修改 | 新增 `updateAppEntry` 方法 |
| `src/views/app/app-branch/index.vue` | 修改 | 添加进入按钮和处理函数 |

---

### Task 1: 在 microAppStore 新增更新 entry 方法

**Files:**
- Modify: `src/store/modules/microApp.ts:288`

**目的:** 添加一个方法来更新子应用的 entry 地址，用于支持不同分支的入口切换

- [ ] **Step 1: 在 actions 中添加 updateAppEntry 方法**

在 `src/store/modules/microApp.ts` 的 actions 对象末尾（第 288 行 `removeChildApp` 方法后）添加：

```typescript
    /** 更新子应用 entry 地址 */
    updateAppEntry(appKey: string, newEntry: string) {
      this.appEntryMap[appKey] = newEntry
      console.log(`[MicroAppStore] 更新子应用 entry: ${appKey} -> ${newEntry}`)
    },
```

- [ ] **Step 2: 验证修改**

确认方法添加正确，保存文件。

---

### Task 2: 新增 enterBranchMicroApp 函数

**Files:**
- Modify: `src/plugins/micro-frontend/registerApps.ts:289`

**目的:** 创建一个专用函数来处理从分支进入子应用的核心逻辑

- [ ] **Step 1: 添加函数接口定义和实现**

在 `src/plugins/micro-frontend/registerApps.ts` 文件末尾（第 289 行后）添加：

```typescript
// ============================================
// 分支进入功能
// ============================================

/** 进入分支参数 */
export interface EnterBranchParams {
  /** 子应用标识 */
  appKey: string
  /** 分支入口地址 */
  branchUrl: string
  /** 分支标识 */
  branchId?: string
  /** 分支名称 */
  branchName?: string
}

/**
 * 从指定分支进入子应用
 *
 * 核心流程：
 * 1. 检查子应用是否已注册
 * 2. 如果已注册且使用不同 entry，先移除再重新注册
 * 3. 更新 microAppStore 的 entry 映射
 * 4. 注册子应用
 * 5. 跳转到子应用路由
 *
 * @param params 分支参数
 * @param vueApp Vue 应用实例
 * @param router Vue Router 实例
 * @returns 是否成功进入
 */
export async function enterBranchMicroApp(
  params: EnterBranchParams,
  vueApp: VueApp,
  router: Router
): Promise<boolean> {
  const { appKey, branchUrl, branchId, branchName } = params
  const microAppStore = useMicroAppStoreWithOut()

  console.log(`[微前端-进入分支] 开始进入: appKey=${appKey}, branchId=${branchId}, url=${branchUrl}`)

  // 1. 提取入口地址（使用 config.ts 的 extractEntryUrl 逻辑）
  const entryUrl = extractBranchEntryUrl(branchUrl, appKey)
  if (!entryUrl) {
    console.warn(`[微前端-进入分支] 分支 URL 无效: ${branchUrl}`)
    window.$message?.error(`分支入口地址无效`)
    return false
  }

  console.log(`[微前端-进入分支] 提取入口地址: ${branchUrl} -> ${entryUrl}`)

  // 2. 检查子应用是否已注册
  const currentEntry = microAppStore.getAppEntry(appKey)
  const isRegistered = microAppStore.getChildApps.some(app => app.appKey === appKey)

  if (isRegistered && currentEntry !== entryUrl) {
    console.log(`[微前端-进入分支] 子应用已注册但 entry 不同，需要重新注册`)
    console.log(`[微前端-进入分支] 当前 entry: ${currentEntry}, 新 entry: ${entryUrl}`)

    // 先跳转到非子应用路由，触发 qiankun 卸载
    const currentRoute = router.currentRoute.value.path
    if (currentRoute.includes(`/${appKey}`)) {
      console.log(`[微前端-进入分支] 当前在子应用路由，先跳转到基座首页`)
      await router.push('/siview-base/app-card')
      // 等待卸载完成
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    // 移除子应用记录
    microAppStore.removeChildApp(appKey)
    console.log(`[微前端-进入分支] 已移除子应用记录`)
  }

  // 3. 更新 entry 映射
  microAppStore.updateAppEntry(appKey, entryUrl)

  // 4. 设置加载状态
  microAppStore.setAppLoadStatus(appKey, MicroAppLoadStatusEnum.LOADING)

  // 5. 确保生命周期钩子已创建
  if (!lifecycleHooks) {
    lifecycleHooks = createLifecycleHooks(vueApp)
  }

  // 6. 构建子应用配置（使用分支的 entry）
  const container = `#${MICRO_APP_CONTAINER_PREFIX}${appKey}`
  const activeRule = `/${BASE_APP_KEY}/${appKey}`

  // 获取菜单数据（复用 config.ts 的逻辑）
  // 注意：buildMicroAppConfig 已经处理了菜单获取，这里手动获取用于自定义配置
  const asyncRouteStore = useAsyncRouteStoreWithOut()
  const menus = asyncRouteStore.getMenusByAppKey(appKey as AppKeyEnum)
  console.log('[微前端-进入分支] 获取子应用菜单:', { appKey, menusCount: menus.length })

  // 获取基座 token
  const userStore = useUserStore()
  const tokens = userStore.getTokens()
  const baseToken = tokens[AppKeyEnum.SIVIEW_BASE] || localStorage.getItem('SIVIEW_BASE__ACCESS_TOKEN') || ''

  const config = {
    name: appKey,
    entry: entryUrl,
    container,
    activeRule,
    props: {
      ...DEFAULT_MICRO_APP_CONFIG,
      appKey,
      appName: appKey,
      branchInfo: { branchId, branchName, url: branchUrl },
      baseToken,
      menus,
      getIsDark: () => {
        const html = document.documentElement
        return !html.classList.contains('light')
      },
      onThemeChange: (isDark: boolean) => {
        localStorage.setItem('theme', isDark ? 'dark' : 'light')
        const html = document.documentElement
        if (isDark) {
          html.classList.remove('light')
        } else {
          html.classList.add('light')
        }
        window.dispatchEvent(
          new CustomEvent('base-app:theme-change', { detail: { isDark } })
        )
      },
      goToHomePage: () => {
        window.$baseRouter?.push(DEFAULT_ROUTE_AFTER_LOGIN)
      },
      logout: async () => {
        await userStore.logout()
      },
    },
  }

  // 7. 注册子应用
  registerMicroApps([config] as RegistrableApp<any>[], lifecycleHooks)

  // 8. 构造一个假的 App 对象添加到 store
  const branchApp: App = {
    appKey,
    appName: branchName || appKey,
    branches: [{
      appKey,
      branchId: branchId || 'default',
      branchName: branchName || '当前分支',
      url: branchUrl,
      isMain: 0,
    }],
  }
  microAppStore.addChildApp(branchApp)

  console.log(`[微前端-进入分支] 子应用注册完成: ${appKey}`)

  // 9. 跳转到子应用路由
  const targetPath = `/${BASE_APP_KEY}/${appKey}`
  console.log(`[微前端-进入分支] 跳转到: ${targetPath}`)
  await router.push(targetPath)

  return true
}

/**
 * 从分支 URL 提取入口地址
 * 复用 config.ts 的逻辑
 */
function extractBranchEntryUrl(url: string, appKey: string): string | null {
  if (!url) return null

  // 使用 config.ts 中相同的提取逻辑
  if (url.startsWith('http://') || url.startsWith('https://')) {
    try {
      const urlObj = new URL(url)
      const basePort = parseInt(window.location.port) || 80
      const urlPort = parseInt(urlObj.port) || 80

      // 如果端口与基座不同，说明是子应用独立运行的地址
      if (urlPort !== basePort) {
        const rootUrl = `${urlObj.protocol}//${urlObj.host}/`
        return rootUrl
      }

      // 端口相同，返回根 URL
      const rootUrl = `${urlObj.protocol}//${urlObj.host}/`
      return rootUrl
    } catch (e) {
      console.warn('[微前端-进入分支] URL 解析失败:', url)
      return null
    }
  }

  if (url.startsWith('/')) {
    const origin = window.location.origin
    return `${origin}${url}`
  }

  return null
}
```

- [ ] **Step 2: 在文件顶部添加必要的 import**

在 `src/plugins/micro-frontend/registerApps.ts` 文件顶部的 import 区域添加：

```typescript
import type { Router } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { useAsyncRouteStoreWithOut } from '@/store/modules/asyncRoute'
import { MICRO_APP_CONTAINER_PREFIX, DEFAULT_MICRO_APP_CONFIG, MicroAppLoadStatusEnum } from '@/enums/micro-app-enums'
import { BASE_APP_KEY } from './config'
import { AppKeyEnum, DEFAULT_ROUTE_AFTER_LOGIN } from '@/enums'
```

- [ ] **Step 3: 验证代码无语法错误**

确认 import 和函数定义正确，保存文件。

---

### Task 3: 在应用分支页面添加进入按钮

**Files:**
- Modify: `src/views/app/app-branch/index.vue:178-277`

**目的:** 在操作列添加进入按钮，实现点击进入分支的功能

- [ ] **Step 1: 在 import 区域添加 router 和 enterBranchMicroApp**

在 `<script setup>` 部分的 import 区域（约第 95-106 行）添加：

```typescript
import { useRouter } from 'vue-router'
import { enterBranchMicroApp } from '@/plugins/micro-frontend/registerApps'
```

- [ ] **Step 2: 添加进入按钮的 loading 状态**

在 script setup 中添加进入按钮的 loading 状态管理（约第 135 行后）：

```typescript
// 进入按钮 loading 状态映射
const enterLoadingMap = ref<Record<string, boolean>>({})

// 获取 router 实例
const router = useRouter()

// Vue 应用实例（从 window 获取）
const vueApp = (window as any).__VUE_APP__
```

- [ ] **Step 3: 添加进入分支处理函数**

在 script setup 中添加 `handleEnterBranch` 函数（约第 430 行 `handlePageSizeChange` 后）：

```typescript
/** 进入分支 */
async function handleEnterBranch(row: AppBranchListVO) {
  const loadingKey = `${row.appKey}-${row.branchId}`
  enterLoadingMap.value[loadingKey] = true

  try {
    console.log(`[应用分支] 进入分支: appKey=${row.appKey}, branchId=${row.branchId}, url=${row.url}`)

    // 检查 URL 是否存在
    if (!row.url) {
      window.$message?.warning('该分支未配置入口地址')
      return
    }

    // 调用 enterBranchMicroApp 函数
    const success = await enterBranchMicroApp(
      {
        appKey: row.appKey,
        branchUrl: row.url,
        branchId: row.branchId,
        branchName: row.branchName,
      },
      vueApp,
      router
    )

    if (!success) {
      window.$message?.error('进入子应用失败')
    }
  } catch (error) {
    console.error('[应用分支] 进入分支失败:', error)
    window.$message?.error('进入子应用失败')
  } finally {
    enterLoadingMap.value[loadingKey] = false
  }
}
```

- [ ] **Step 4: 修改操作列 columns，添加进入按钮**

修改 `columns` 定义中的 `actions` 列（约第 234-277 行），在编辑按钮之前添加进入按钮：

```typescript
  {
    title: '操作',
    key: 'actions',
    width: 250,  // 增加宽度以容纳新按钮
    fixed: 'right' as const,
    render: (row: AppBranchListVO) =>
      h(
        NSpace,
        { size: 'small' },
        {
          default: () => [
            // 进入按钮
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                type: 'primary',
                loading: enterLoadingMap.value[`${row.appKey}-${row.branchId}`],
                onClick: () => handleEnterBranch(row),
              },
              { default: () => '进入' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                onClick: () => openEditModal(row),
              },
              { default: () => '编辑' }
            ),
            h(
              NButton,
              {
                size: 'small',
                quaternary: true,
                onClick: () => toggleStatus(row),
              },
              { default: () => (row.status === 0 ? '禁用' : '启用') }
            ),
            h(
              NPopconfirm,
              {
                onPositiveClick: () => handleDelete(row.appKey, row.branchId),
              },
              {
                trigger: () =>
                  h(NButton, { size: 'small', quaternary: true }, { default: () => '删除' }),
                default: () => '确定删除该分支吗?',
              }
            ),
          ],
        }
      ),
  },
```

- [ ] **Step 5: 验证修改**

确认所有修改正确，保存文件。

---

### Task 4: 验证功能并提交

**Files:**
- All modified files

- [ ] **Step 1: 检查代码无语法错误**

确认所有文件的 import 和类型定义正确。

- [ ] **Step 2: 提交代码**

```bash
git add src/store/modules/microApp.ts src/plugins/micro-frontend/registerApps.ts src/views/app/app-branch/index.vue
git commit -m "feat: 在应用分支页面添加进入按钮功能

- 新增 enterBranchMicroApp 函数支持从指定分支进入子应用
- 添加 updateAppEntry 方法支持动态更新子应用入口地址
- 操作列增加进入按钮，支持加载状态显示

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## 验收检查

1. 应用分支页面操作列显示"进入"按钮
2. 点击进入按钮后能正确跳转到子应用路由
3. 不同分支使用不同的入口地址加载子应用
4. 切换同一应用的不同分支时，子应用能正确卸载重载
5. 进入按钮显示 loading 状态