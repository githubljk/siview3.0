---
name: 子应用全屏显示设计
description: 子应用加载时隐藏基座布局元素，让子应用全屏显示的设计方案
created_at: 2026-05-22
type: project
---

# 子应用全屏显示设计方案

## 背景

当前微前端架构中，基座应用（siview-base）使用BaseLayout作为主布局，包含侧边栏（NLayoutSider）和顶部导航（NLayoutHeader）。当子应用加载时，子应用容器渲染在BaseLayout的NLayoutContent中，侧边栏和顶部导航仍然显示，子应用无法全屏显示。

需求：子应用加载成功后，隐藏所有基座布局元素（侧边栏和顶部导航），让子应用完全占满屏幕。

## 设计方案

### 方案选择

采用**方案一：修改BaseLayout，条件渲染隐藏布局元素**，理由：

1. **改动范围小**：只需修改一个文件`BaseLayout.vue`
2. **利用现有逻辑**：使用已有的`isShowingMicroApp`判断，无需新增复杂逻辑
3. **响应式切换**：computed自动响应路由变化，无需手动触发
4. **维护成本低**：逻辑集中在一个文件，易于理解和维护
5. **符合需求**：完全满足"子应用加载时隐藏所有基座布局元素"的需求

### 整体架构

```
用户访问子应用路由
  ↓
microAppGuard.setActiveApp(appKey)
  ↓
BaseLayout computed: isShowingMicroApp = true
  ↓
v-if="!isShowingMicroApp"生效
  ↓
侧边栏和顶部导航隐藏
  ↓
NLayoutContent应用fullscreen样式
  ↓
子应用容器占满全屏
  ↓
子应用正常渲染
```

```
用户返回基座路由
  ↓
microAppGuard.setActiveApp('')
  ↓
BaseLayout computed: isShowingMicroApp = false
  ↓
v-if="!isShowingMicroApp"失效
  ↓
侧边栏和顶部导航渲染
  ↓
恢复基座布局
```

**触发时机**：
- 访问子应用路由（如`/siview-base/siview-iot/dashboard`）时，`isShowingMicroApp = true`
- 访问基座应用路由（如`/siview-base/dashboard`）时，`isShowingMicroApp = false`

### 核心逻辑

**已存在的判断逻辑**（BaseLayout.vue第66-68行）：

```typescript
const isShowingMicroApp = computed(() => {
  return getActiveAppKey() !== '' && getActiveAppKey() !== AppKeyEnum.SIVIEW_BASE
})
```

**关键点**：
- `getActiveAppKey()`从microAppStore获取当前激活的子应用appKey
- 子应用激活时返回子应用的appKey（如`siview-iot`）
- 基座应用激活时返回空字符串或`siview-base`
- computed自动响应路由变化，触发布局切换

### 具体代码改动

#### 改动文件清单

只需修改一个文件：
- ✅ `src/layout/BaseLayout.vue`（约6个改动点）

#### 改动一：修改NLayout（移除has-sider固定属性）

**位置**：第231行

**原代码**：
```vue
<NLayout class="layout-container" has-sider>
```

**改动后**：
```vue
<NLayout class="layout-container" :has-sider="!isShowingMicroApp">
```

**说明**：
- `has-sider`属性需要动态控制
- 子应用加载时has-sider=false，避免布局计算错误
- 基座应用时has-sider=true，保持原有布局

---

#### 改动二：修改NLayoutSider（添加v-if条件）

**位置**：第233-269行

**原代码**：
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
    ...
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
    ...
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
- 子应用加载时侧边栏完全不渲染（不存在于DOM中）
- 切换回基座时自动重新渲染侧边栏

---

#### 改动三：修改NLayoutHeader（添加v-if条件）

**位置**：第274-322行

**原代码**：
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
    ...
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
    ...
  </div>
</NLayoutHeader>
```

**说明**：
- 添加`v-if="!isShowingMicroApp"`条件渲染
- 子应用加载时顶部导航完全不渲染
- 切换回基座时自动重新渲染顶部导航

---

#### 改动四：修改NLayoutContent（添加动态样式类）

**位置**：第325-345行

**原代码**：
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
- NLayoutContent添加动态样式类`:class="{ 'fullscreen': isShowingMicroApp }"`
- micro-app-container也添加动态样式类
- fullscreen样式类让内容区占满全屏（无padding，min-height: 100vh）

---

#### 改动五：新增fullscreen样式类

**位置**：第431-445行（style scoped部分）

**原代码**：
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
- 确保子应用容器完全占满屏幕空间

---

### 改动总结

**改动清单**：
1. ✅ 第231行：NLayout的has-sider属性改为动态绑定`:has-sider="!isShowingMicroApp"`
2. ✅ 第233行：NLayoutSider添加`v-if="!isShowingMicroApp"`条件
3. ✅ 第274行：NLayoutHeader添加`v-if="!isShowingMicroApp"`条件
4. ✅ 第325行：NLayoutContent添加`:class="{ 'fullscreen': isShowingMicroApp }"`
5. ✅ 第327行：micro-app-container添加`:class="{ 'fullscreen': isShowingMicroApp }"`
6. ✅ 第431-445行：新增`.layout-content.fullscreen`和`.micro-app-container.fullscreen`样式

**改动文件**：仅需修改`src/layout/BaseLayout.vue`

### 测试场景

#### 正常场景

- ✅ **子应用加载全屏显示**
  - 访问子应用路由：`/siview-base/siview-iot/dashboard`
  - 验证：侧边栏和顶部导航完全隐藏
  - 验证：子应用容器占满全屏（100vw × 100vh）
  - 验证：子应用正常渲染和交互

- ✅ **切换回基座应用恢复布局**
  - 从子应用路由切换到基座路由：`/siview-base/dashboard`
  - 验证：侧边栏和顶部导航重新显示
  - 验证：基座布局正常恢复
  - 验证：菜单和导航功能正常

- ✅ **多个子应用切换**
  - 从`siview-iot`切换到`siview-forge`
  - 验证：布局保持全屏状态
  - 验证：子应用切换流畅
  - 验证：无布局闪烁或抖动

#### 边界场景

- ✅ **子应用加载失败**
  - 模拟子应用加载失败场景
  - 验证：布局保持全屏状态（因为路由仍指向子应用）
  - 验证：错误提示正常显示（MicroAppContainer的错误提示）
  - 验证：用户可以点击"返回首页"按钮，恢复基座布局

- ✅ **子应用路由无效**
  - 访问无效的子应用路由：`/siview-base/invalid-app/xxx`
  - 验证：MicroAppContainer显示"路由匹配异常"提示
  - 验证：用户可以点击"返回首页"按钮

- ✅ **直接访问子应用路由（非跳转）**
  - 直接在浏览器输入子应用路由
  - 验证：页面加载后侧边栏和顶部导航立即隐藏
  - 验证：子应用正常加载和渲染
  - 验证：无布局切换闪烁

- ✅ **刷新子应用页面**
  - 在子应用页面刷新浏览器
  - 验证：刷新后布局保持全屏状态
  - 验证：子应用重新加载
  - 验证：无基座布局短暂显示

#### 性能测试

- ✅ **侧边栏和顶部导航渲染性能**
  - 从基座切换到子应用，验证v-if隐藏性能（应该<50ms）
  - 从子应用切换回基座，验证v-if渲染性能（应该<100ms）

- ✅ **频繁切换性能**
  - 多次切换基座和子应用（10次以上）
  - 验证：无内存泄漏
  - 验证：性能稳定，无卡顿

#### 兼容性测试

- ✅ **基座应用现有功能**
  - 验证：基座应用的侧边栏菜单、顶部导航等功能不受影响
  - 验证：基座应用的页面正常显示
  - 验证：基座应用的路由跳转正常

- ✅ **子应用现有功能**
  - 验证：子应用的渲染不受影响
  - 验证：子应用的交互功能正常
  - 验证：子应用的全屏显示不影响内部布局

### 边界情况处理

#### 1. 子应用加载中的状态

**现状**：子应用加载时显示"正在加载子应用..."的加载动画（BaseLayout.vue第333-337行）。

**验证要点**：
- 加载动画在全屏状态下居中显示
- 视觉效果良好，用户体验友好

#### 2. 子应用加载失败的状态

**现状**：子应用加载失败时，MicroAppContainer显示"子应用加载失败"错误提示（MicroAppContainer.vue第21-28行）。

**验证要点**：
- 错误提示在全屏状态下显示
- 用户可以点击"重新加载"或"返回首页"
- 点击"返回首页"后基座布局正常恢复

#### 3. 用户返回首页的流程

**现状**：MicroAppContainer的`handleGoHome`方法（第145-150行）已经处理了返回首页的逻辑：
```typescript
function handleGoHome() {
  // 清除错误的子应用状态
  microAppStore.setActiveApp('')
  // 刷新页面，让路由重新匹配
  window.location.href = DEFAULT_ROUTE_AFTER_LOGIN
}
```

**验证要点**：
- 点击"返回首页"后，activeAppKey被清除
- 页面刷新并跳转到基座首页
- 基座布局正常恢复，侧边栏和顶部导航显示

### Why

**为什么选择方案一（修改BaseLayout）？**

1. **改动范围小**：只需修改一个文件，6个改动点
2. **利用现有逻辑**：isShowingMicroApp判断已存在，无需新增复杂逻辑
3. **响应式切换**：computed自动响应路由变化，无需手动触发
4. **维护成本低**：逻辑集中在一个文件，易于理解和维护
5. **符合需求**：完全满足"子应用加载时隐藏所有基座布局元素"的需求

### How to apply

**如何应用这个设计？**

1. **实现步骤**：
   - 按顺序修改BaseLayout.vue的6个改动点
   - 先修改组件结构（v-if条件），再修改样式
   - 每个改动点完成后立即测试验证

2. **测试步骤**：
   - 启动基座应用和子应用
   - 访问子应用路由验证全屏显示
   - 切换回基座路由验证布局恢复
   - 测试边界场景（加载失败、无效路由等）

3. **注意事项**：
   - **关键点**：NLayout的has-sider属性必须动态绑定，否则侧边栏隐藏时布局会有问题
   - **关键点**：fullscreen样式必须设置padding: 0和min-height: 100vh
   - **关键点**：测试刷新子应用页面的场景，确保无布局闪烁

4. **后续优化建议**：
   - 可以考虑添加全屏切换动画，提升用户体验
   - 可以考虑为子应用添加退出全屏按钮，方便用户返回基座
   - 可以考虑记录用户的全屏偏好，下次访问时自动应用