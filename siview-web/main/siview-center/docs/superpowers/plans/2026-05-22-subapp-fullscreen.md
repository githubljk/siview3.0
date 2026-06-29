# 子应用全屏显示功能实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现子应用加载时隐藏基座布局元素（侧边栏和顶部导航），让子应用全屏显示。

**Architecture:** 在BaseLayout.vue中利用现有的isShowingMicroApp判断，通过v-if条件渲染控制侧边栏和顶部导航的显示/隐藏，通过动态CSS类让子应用容器占满全屏。

**Tech Stack:** Vue 3, Naive UI, TypeScript, Pinia

---

## 文件结构

**改动文件：**
- 修改：`src/layout/BaseLayout.vue`（6个改动点）

**说明：**
- 所有改动集中在BaseLayout.vue，不涉及其他文件
- 利用已存在的`isShowingMicroApp` computed属性
- 通过v-if实现条件渲染，通过动态class实现样式切换

---

## Task 1: 修改BaseLayout实现子应用全屏显示

**Files:**
- 修改：`src/layout/BaseLayout.vue:231-456`

**目标：** 修改BaseLayout.vue的6个位置，实现子应用加载时的全屏显示

- [ ] **Step 1: 阅读BaseLayout.vue现有代码，确认isShowingMicroApp存在**

文件：`src/layout/BaseLayout.vue`

确认：
- `isShowingMicroApp` computed属性存在（第66-68行）
- 返回值判断逻辑：`getActiveAppKey() !== '' && getActiveAppKey() !== AppKeyEnum.SIVIEW_BASE`
- NLayout、NLayoutSider、NLayoutHeader、NLayoutContent的位置

- [ ] **Step 2: 修改NLayout的has-sider属性（第231行）**

找到第231行的NLayout标签，修改has-sider属性：

**原代码**：
```vue
<NLayout class="layout-container" has-sider>
```

**改动后**：
```vue
<NLayout class="layout-container" :has-sider="!isShowingMicroApp">
```

**说明**：
- 将静态属性`has-sider`改为动态绑定`:has-sider="!isShowingMicroApp"`
- 子应用加载时has-sider=false，避免布局计算错误
- 基座应用时has-sider=true，保持原有布局

- [ ] **Step 3: 修改NLayoutSider添加v-if条件（第233行）**

找到第233行的NLayoutSider标签，在第一行添加v-if：

**原代码**（第233-269行）：
```vue
<NLayoutSider
  bordered
  collapse-mode="width"
  :collapsed-width="64"
  :width="220"
  show-trigger
  @collapse="collapsed = true"
  @expand="collapsed = false"
  class="layout-sider"
>
  <!-- Logo 区域 -->
  <div class="logo-container">
    <div class="logo">
      <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
        />
      </svg>
    </div>
    <span v-if="!collapsed" class="logo-text">IoT 平台</span>
  </div>

  <!-- 导航菜单 -->
  <NMenu
    :collapsed="collapsed"
    :collapsed-width="64"
    :collapsed-icon-size="22"
    :options="menuOptions"
    :value="activeKey"
    :expanded-keys="expandedKeys"
    @update:value="handleMenuSelect"
    @update:expanded-keys="expandedKeys = $event"
  />
</NLayoutSider>
```

**改动后**：
```vue
<!-- 侧边栏：子应用加载时隐藏 -->
<NLayoutSider
  v-if="!isShowingMicroApp"
  bordered
  collapse-mode="width"
  :collapsed-width="64"
  :width="220"
  show-trigger
  @collapse="collapsed = true"
  @expand="collapsed = false"
  class="layout-sider"
>
  <!-- Logo 区域 -->
  <div class="logo-container">
    <div class="logo">
      <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
        />
      </svg>
    </div>
    <span v-if="!collapsed" class="logo-text">IoT 平台</span>
  </div>

  <!-- 导航菜单 -->
  <NMenu
    :collapsed="collapsed"
    :collapsed-width="64"
    :collapsed-icon-size="22"
    :options="menuOptions"
    :value="activeKey"
    :expanded-keys="expandedKeys"
    @update:value="handleMenuSelect"
    @update:expanded-keys="expandedKeys = $event"
  />
</NLayoutSider>
```

**说明**：
- 添加`v-if="!isShowingMicroApp"`条件渲染
- 添加注释"侧边栏：子应用加载时隐藏"
- 子应用加载时侧边栏完全不渲染（不存在于DOM中）

- [ ] **Step 4: 修改NLayoutHeader添加v-if条件（第274行）**

找到第274行的NLayoutHeader标签，在第一行添加v-if：

**原代码**（第274-322行）：
```vue
<NLayoutHeader bordered class="layout-header">
  <!-- 面包屑 -->
  <div class="header-left">
    <NBreadcrumb>
      <NBreadcrumbItem v-for="item in breadcrumbItems" :key="item.path">
        <a @click="router.push(item.path)">{{ item.title }}</a>
      </NBreadcrumbItem>
    </NBreadcrumb>
  </div>

  <!-- 用户信息 -->
  <div class="header-right">
    <NBadge :value="3" :max="99">
      <NButton quaternary circle>
        <template #icon>
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"
            />
          </svg>
        </template>
      </NButton>
    </NBadge>

    <NButton quaternary circle @click="themeStore.toggleTheme">
      <template #icon>
        <svg v-if="themeStore.isDark" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41l-1.29-1.29zm1.29-10.96a.996.996 0 000-1.41.996.996 0 00-1.41 0l-1.29 1.29c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.29-1.29zM7.28 17.71c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L7.28 17.71z"
          />
        </svg>
        <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"
          />
        </svg>
      </template>
    </NButton>

    <NDropdown :options="userMenuOptions" @select="handleUserMenuSelect">
      <div class="user-info">
        <NAvatar round size="small">
          {{ getUserInfo?.nickName?.charAt(0)?.toUpperCase() || 'U' }}
        </NAvatar>
        <span class="username">{{ getUserInfo?.nickName || '用户' }}</span>
      </div>
    </NDropdown>
  </div>
</NLayoutHeader>
```

**改动后**：
```vue
<!-- 顶部导航：子应用加载时隐藏 -->
<NLayoutHeader
  v-if="!isShowingMicroApp"
  bordered
  class="layout-header"
>
  <!-- 面包屑 -->
  <div class="header-left">
    <NBreadcrumb>
      <NBreadcrumbItem v-for="item in breadcrumbItems" :key="item.path">
        <a @click="router.push(item.path)">{{ item.title }}</a>
      </NBreadcrumbItem>
    </NBreadcrumb>
  </div>

  <!-- 用户信息 -->
  <div class="header-right">
    <NBadge :value="3" :max="99">
      <NButton quaternary circle>
        <template #icon>
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"
            />
          </svg>
        </template>
      </NButton>
    </NBadge>

    <NButton quaternary circle @click="themeStore.toggleTheme">
      <template #icon>
        <svg v-if="themeStore.isDark" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41l-1.29-1.29zm1.29-10.96a.996.996 0 000-1.41.996.996 0 00-1.41 0l-1.29 1.29c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.29-1.29zM7.28 17.71c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.29 1.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L7.28 17.71z"
          />
        </svg>
        <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"
          />
        </svg>
      </template>
    </NButton>

    <NDropdown :options="userMenuOptions" @select="handleUserMenuSelect">
      <div class="user-info">
        <NAvatar round size="small">
          {{ getUserInfo?.nickName?.charAt(0)?.toUpperCase() || 'U' }}
        </NAvatar>
        <span class="username">{{ getUserInfo?.nickName || '用户' }}</span>
      </div>
    </NDropdown>
  </div>
</NLayoutHeader>
```

**说明**：
- 添加`v-if="!isShowingMicroApp"`条件渲染
- 添加注释"顶部导航：子应用加载时隐藏"
- 子应用加载时顶部导航完全不渲染

- [ ] **Step 5: 修改NLayoutContent添加动态class（第325行）**

找到第325行的NLayoutContent标签，添加动态class绑定：

**原代码**（第325-345行）：
```vue
<NLayoutContent class="layout-content mosaic-bg">
  <!-- 子应用容器：当访问子应用路由时显示 -->
  <div
    v-if="isShowingMicroApp"
    :id="microAppContainerId"
    class="micro-app-container"
  >
    <!-- qiankun 会将子应用挂载到这里 -->
    <NSpin :show="true" size="large">
      <template #description>
        正在加载子应用...
      </template>
    </NSpin>
  </div>
  <!-- 基座应用内容：当访问基座应用路由时显示 -->
  <router-view v-else v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</NLayoutContent>
```

**改动后**：
```vue
<!-- 主内容区：子应用时占满全屏 -->
<NLayoutContent
  class="layout-content mosaic-bg"
  :class="{ 'fullscreen': isShowingMicroApp }"
>
  <!-- 子应用容器：当访问子应用路由时显示 -->
  <div
    v-if="isShowingMicroApp"
    :id="microAppContainerId"
    class="micro-app-container"
    :class="{ 'fullscreen': isShowingMicroApp }"
  >
    <!-- qiankun 会将子应用挂载到这里 -->
    <NSpin :show="true" size="large">
      <template #description>
        正在加载子应用...
      </template>
    </NSpin>
  </div>
  <!-- 基座应用内容：当访问基座应用路由时显示 -->
  <router-view v-else v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</NLayoutContent>
```

**说明**：
- NLayoutContent添加`:class="{ 'fullscreen': isShowingMicroApp }"`
- micro-app-container也添加`:class="{ 'fullscreen': isShowingMicroApp }"`
- 添加注释"主内容区：子应用时占满全屏"

- [ ] **Step 6: 新增fullscreen CSS样式（第431-455行）**

找到style scoped部分（约第431行），在`.layout-content`样式后新增fullscreen样式：

**原CSS**（第431-445行）：
```css
.layout-content {
  padding: 20px;
  background: var(--content-bg);
  min-height: calc(100vh - 56px);
  position: relative;
}

.micro-app-container {
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 56px);
  display: flex;
  justify-content: center;
  align-items: center;
}
```

**改动后**：
```css
.layout-content {
  padding: 20px;
  background: var(--content-bg);
  min-height: calc(100vh - 56px);
  position: relative;
}

/* 新增：子应用加载时的全屏样式 */
.layout-content.fullscreen {
  padding: 0;
  min-height: 100vh;
}

.micro-app-container {
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 56px);
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 新增：子应用加载时的全屏容器样式 */
.micro-app-container.fullscreen {
  min-height: 100vh;
  padding: 0;
}
```

**说明**：
- `.layout-content.fullscreen`：移除padding，设置min-height为100vh
- `.micro-app-container.fullscreen`：同样设置全屏样式
- 添加CSS注释说明样式用途

- [ ] **Step 7: 运行TypeScript类型检查**

命令：
```bash
npm run build
```

预期：无新增类型错误（已存在的错误与本次修改无关）

- [ ] **Step 8: Commit BaseLayout改动**

命令：
```bash
git add src/layout/BaseLayout.vue
git commit -m "feat(BaseLayout): enable fullscreen for sub-app

- Change NLayout has-sider to dynamic binding
- Add v-if to NLayoutSider (hide when sub-app loads)
- Add v-if to NLayoutHeader (hide when sub-app loads)
- Add fullscreen CSS class for NLayoutContent and micro-app-container
- Sub-app now occupies full screen when loaded

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## Task 2: 验证全屏显示功能

**目标：** 验证子应用加载时基座布局隐藏，子应用全屏显示

- [ ] **Step 1: 启动基座应用和子应用**

在基座应用目录：
```bash
npm run dev
```

在子应用目录：
```bash
cd ../../subs/siview-iot
npm run dev
```

预期：基座应用和子应用都正常启动

- [ ] **Step 2: 访问基座应用，验证布局正常**

访问URL：`http://localhost:8000/siview-base/dashboard`

验证：
- 侧边栏正常显示（Logo和菜单）
- 顶部导航正常显示（面包屑和用户信息）
- 基座布局完整无缺

- [ ] **Step 3: 访问子应用，验证全屏显示**

访问URL：`http://localhost:8000/siview-base/siview-iot/dashboard`

验证：
- 侧边栏完全隐藏（DOM中不存在）
- 顶部导航完全隐藏（DOM中不存在）
- 子应用容器占满全屏（100vw × 100vh）
- 子应用正常渲染和交互

- [ ] **Step 4: 使用浏览器开发工具检查DOM**

打开浏览器开发工具（F12），检查：

1. **NLayout元素**：
   - 查看has-sider属性，应该为`false`（因为侧边栏隐藏）

2. **NLayoutSider元素**：
   - 应该不存在于DOM中（v-if条件生效）

3. **NLayoutHeader元素**：
   - 应该不存在于DOM中（v-if条件生效）

4. **NLayoutContent元素**：
   - 应该有`fullscreen` class
   - 检查样式：padding应为0，min-height应为100vh

5. **micro-app-container元素**：
   - 应该有`fullscreen` class

- [ ] **Step 5: 验证切换回基座应用恢复布局**

从子应用路由切换到基座路由：
- 点击浏览器后退按钮
- 或手动导航到`/siview-base/dashboard`

验证：
- 侧边栏重新显示
- 顶部导航重新显示
- 基座布局完整恢复
- 菜单和导航功能正常

- [ ] **Step 6: Commit验证记录**

如果验证成功：
```bash
git add .
git commit -m "test: verify fullscreen display for sub-app

Verified:
- Sidebar and header hidden when sub-app loads
- NLayoutSider and NLayoutHeader not in DOM (v-if)
- Sub-app container occupies full screen (100vh)
- Layout restored when switching back to base app

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"
```

---

## 自我审查

### Spec Coverage Check

对照设计文档检查：

**改动点清单**：
- ✅ Task 1 Step 2: NLayout has-sider改为动态绑定（设计文档改动1）
- ✅ Task 1 Step 3: NLayoutSider添加v-if（设计文档改动2）
- ✅ Task 1 Step 4: NLayoutHeader添加v-if（设计文档改动3）
- ✅ Task 1 Step 5: NLayoutContent添加动态class（设计文档改动4）
- ✅ Task 1 Step 5: micro-app-container添加动态class（设计文档改动5）
- ✅ Task 1 Step 6: 新增fullscreen CSS样式（设计文档改动6）

**测试场景**：
- ✅ Task 2: 验证子应用全屏显示（设计文档测试场景）

### Placeholder Scan

检查计划文档，无以下placeholder：
- ❌ "TBD"、"TODO"、"implement later"
- ❌ "Add appropriate error handling"等模糊描述
- ❌ "Similar to Task N" - 每个任务都完整描述
- ❌ 无完整代码展示的步骤

### Type Consistency

检查类型使用：
- ✅ `isShowingMicroApp` - computed属性在所有v-if和:class中一致使用
- ✅ fullscreen class名称一致使用
- ✅ 无类型不一致问题

---

**计划完成，已保存到 `docs/superpowers/plans/2026-05-22-subapp-fullscreen.md`**

**Two execution options:**

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**