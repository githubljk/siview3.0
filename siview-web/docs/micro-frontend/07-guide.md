# 07 - 运行与开发指南

> 如何启动、调试、开发、部署基座应用和子应用

---

## 目录

- [7.1 环境准备](#7.1-环境准备)
- [7.2 基座应用运行指南](#7.2-基座应用运行指南)
- [7.3 子应用运行指南](#7.3-子应用运行指南)
- [7.4 配合运行调试步骤](#7.4-配合运行调试步骤)
- [7.5 开发调试技巧](#7.5-开发调试技巧)
- [7.6 常见开发场景](#7.6-常见开发场景)
- [7.7 生产部署指南](#7.7-生产部署指南)

---

## 7.1 环境准备

### Node.js 版本要求

**推荐版本**：Node.js 16.x 或更高版本

```bash
# 检查 Node.js 版本
node -v

# 如果版本过低，建议升级到 16.x+
# 使用 nvm 切换版本
nvm install 16
nvm use 16
```

### 依赖安装

#### 基座应用依赖安装

```bash
cd main/siview-center
npm install
```

#### 子应用依赖安装

```bash
cd subs/siview-iot
npm install
```

### 开发工具配置

#### VS Code 推荐插件

- **Vetur** 或 **Volar**（Vue 3 推荐使用 Volar）
- **TypeScript Vue Plugin (Volar)**：TypeScript 支持
- **ESLint**：代码风格检查
- **Prettier**：代码格式化
- **Path Intellisense**：路径自动补全

#### Chrome DevTools 插件

- **Vue.js devtools**：Vue 组件调试

---

## 7.2 基座应用运行指南

### 开发环境启动

```bash
# 进入基座应用目录
cd main/siview-center

# 启动开发服务器
npm run dev

# 输出信息：
# VITE v5.2.6  ready in 1234 ms
# ➜  Local:   http://localhost:3000/
# ➜  Network: http://192.168.1.100:3000/
```

**访问地址**：`http://localhost:3000`

**启动流程**：
```
npm run dev
 ↓
Vite 启动开发服务器
 ↓
加载 vite.config.ts
 ↓
编译 TypeScript + Vue 文件
 ↓
启动热重载（HMR）
 ↓
浏览器访问 http://localhost:3000
 ↓
加载 main.ts
 ↓
创建 Vue 应用实例
 ↓
安装 Pinia + Router + 组件
 ↓
挂载到 #app
 ↓
应用启动完成
```

### 生产环境构建

```bash
# 构建生产代码
npm run build

# 输出信息：
# vue-tsc --noEmit
# vite build
# ✓ 1234 modules transformed.
# dist/index.html                  0.45kb
# dist/assets/index-abc123.js     234.56kb
# dist/assets/index-abc123.css    45.67kb

# 预览构建结果
npm run preview

# 输出信息：
# ➜  Local:   http://localhost:4173/
# ➜  Network: http://192.168.1.100:4173/
```

### 基座应用配置文件

**vite.config.ts 关键配置**：

```typescript
export default defineConfig({
  // 开发服务器配置
  server: {
    port: 3000,          // 基座应用端口
    host: true,          // 允许外部访问
    cors: true,          // 启用 CORS（子应用跨域加载）
  },

  // 构建配置
  build: {
    outDir: 'dist',      // 构建输出目录
    sourcemap: false,    // 生产环境不生成 sourcemap
    minify: 'terser',    // 使用 terser 压缩
  },

  // 插件配置
  plugins: [
    vue(),               // Vue 插件
    vueJsx(),            // Vue JSX 支持
    // 其他插件...
  ]
})
```

---

## 7.3 子应用运行指南

### 独立运行（调试）

```bash
# 进入子应用目录
cd subs/siview-iot

# 启动开发服务器
npm run dev

# 输出信息：
# VITE v5.2.6  ready in 567 ms
# ➜  Local:   http://localhost:3001/
# ➜  Network: http://192.168.1.100:3001/
```

**访问地址**：`http://localhost:3001`

**独立运行特点**：
- 不依赖基座应用，可独立调试
- 路由 base 为 `/`（相对路径）
- 适合开发子应用内部功能

### 配合基座运行

```bash
# 1. 启动子应用（端口 3001）
cd subs/siview-iot
npm run dev

# 2. 启动基座应用（端口 3000）
cd main/siview-center
npm run dev

# 3. 浏览器访问基座应用：http://localhost:3000
# 4. 登录基座应用
# 5. 点击导航加载子应用
```

**配合运行特点**：
- 子应用通过 qiankun 加载
- 路由 base 为 `/siview-base/siview-iot/`
- 接收基座传递的 props
- 完整的微前端集成测试

### 子应用配置文件

**vite.config.ts 关键配置**：

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import qiankun from 'vite-plugin-qiankun'

export default defineConfig({
  // 开发服务器配置
  server: {
    port: 3001,          // 子应用端口
    host: true,          // 允许外部访问
    cors: true,          // 启用 CORS（基座跨域加载）
    headers: {
      'Access-Control-Allow-Origin': '*',  // 允许所有来源
    }
  },

  // 插件配置
  plugins: [
    vue(),
    qiankun({
      name: 'siview-iot',    // 子应用名称（必须与 main.ts 中的 SUB_APP_NAME 一致）
      useDevMode: true       // 开发环境支持独立运行
    })
  ]
})
```

**关键配置说明**：

1. **port**：子应用端口，必须与基座配置中的 entry 一致
2. **cors**：启用 CORS，允许基座跨域加载子应用资源
3. **headers**：设置 CORS headers，确保 qiankun 能 fetch 子应用 HTML
4. **qiankun plugin**：
   - `name`：子应用名称，必须与生命周期注册的名称一致
   - `useDevMode`：开发环境支持独立运行调试

---

## 7.4 配合运行调试步骤

### 详细调试流程

#### 步骤1：启动子应用

```bash
cd subs/siview-iot
npm run dev

# 等待启动完成，确认端口：http://localhost:3001
```

#### 步骤2：启动基座应用

```bash
cd main/siview-center
npm run dev

# 等待启动完成，确认端口：http://localhost:3000
```

#### 步骤3：登录基座应用

1. 浏览器访问：`http://localhost:3000`
2. 进入登录页面
3. 输入用户名、密码
4. 点击登录按钮

**登录后发生的事件**：
```
用户登录
 ↓
调用 userStore.requestUserApps()
 ↓
获取用户应用列表
 ↓
调用 setupMicroFrontend()
 ↓
注册子应用（registerMicroApps）
 ↓
启动 qiankun（start）
 ↓
初始化完成
```

#### 步骤4：点击导航加载子应用

1. 点击"我的应用"或导航菜单
2. 点击子应用卡片（如"siview-iot"）
3. 路由跳转到 `/siview-base/siview-iot`

**加载流程**：
```
点击导航
 ↓
路由跳转：/siview-base/siview-iot/dashboard
 ↓
路由守卫 beforeEach
 ├── 提取 appKey：siview-iot
 ├── 判断是否子应用：是
 ├── 设置 activeAppKey：siview-iot
 ├── 检查加载状态：NOT_LOADED
 └ 显示 loading
 ↓
qiankun activeRule 触发
 ↓
fetch 子应用 HTML：http://localhost:3001/
 ↓
执行子应用 main.ts
 ├── 注册生命周期函数
 ├── 环境检测：检测到 qiankun
 └ 不独立运行
 ↓
qiankun 调用 bootstrap
 ↓
qiankun 调用 mount
 ├── 创建应用实例
 ├── 接收基座 props
 ├── 设置路由 base：/siview-base/siview-iot/
 ├── 挂载到容器
 └ 渲染子应用页面
 ↓
qiankun afterMount
 ├── 设置加载状态：LOADED
 └ 子应用加载完成
 ↓
子应用显示内容
```

#### 步骤5：查看控制台日志验证加载

**基座应用控制台日志**：
```
[微前端] 开始初始化...
[微前端] 用户应用列表: 1
[微前端] 有效子应用数量: 1
[微前端] 子应用注册完成: [{ name: 'siview-iot', entry: 'http://localhost:3001/' }]
[微前端] qiankun 已启动
[微前端] 初始化完成

[微前端守卫] 检测到子应用路由: siview-iot, 设置 activeAppKey: siview-iot
main [生命周期] beforeLoad: siview-iot
[生命周期] afterMount: siview-iot
```

**子应用控制台日志**：
```
[子应用] bootstrap - 子应用首次加载
[子应用] mount - 子应用挂载, props: { appInfo: {...} }
[子应用] 创建应用实例, props: {...}
[Router] setupRouter, base: /siview-base/siview-iot/, routes count: 5
[Router] 路由安装完成
[子应用] 接收基座 props: { appInfo: {...} }
[子应用] 应用已挂载到: #micro-app-container-siview-iot
```

---

## 7.5 开发调试技巧

### Chrome DevTools 查看子应用加载

1. 打开 Chrome DevTools（F12）
2. 切换到 **Console** 标签页
3. 查看日志输出（关注 `[微前端]`、`[子应用]` 标记）

**关键日志点**：
- `[微前端] 开始初始化...`：基座微前端初始化
- `[微前端] 子应用注册完成`：子应用注册成功
- `[微前端守卫] 检测到子应用路由`：路由守卫判断
- `[生命周期] afterMount`：子应用挂载完成

### Vue DevTools 使用

1. 安装 Vue.js devtools Chrome 插件
2. 打开 Vue DevTools
3. 切换到 **Components** 标签页
4. 查看子应用组件树

**关键点**：
- 基座应用组件树：包含 MicroAppContainer
- 子应用组件树：包含子应用的页面组件（如 DeviceList）

### qiankun 日志解读

**正常加载日志**：
```
[微前端] 子应用注册完成: [{ name: 'siview-iot', entry: 'http://localhost:3001/' }]
[生命周期] afterMount: siview-iot
[子应用] 应用已挂载到: #micro-app-container-siview-iot
```

**加载失败日志**：
```
[qiankun] Load micro-app failed: siview-iot
[qiankun] error while loading: http://localhost:3001/
[微前端] 子应用 siview-iot 加载失败
```

### 路由调试方法

**查看路由跳转**：

```typescript
// 在路由守卫中添加日志
router.beforeEach((to, from) => {
  console.log('路由跳转:', from.path, '->', to.path)
  console.log('目标路由 appKey:', to.meta.appKey)
})
```

**查看路由 base**：

```typescript
// 在子应用 router/index.ts 中添加日志
console.log('[Router] base:', base)
console.log('[Router] current route:', router.currentRoute.value.path)
```

---

## 7.6 常见开发场景

### 新增子应用

**步骤**：

#### 1. 创建子应用项目

```bash
# 在 subs 目录创建新项目
mkdir subs/siview-new-app
cd subs/siview-new-app

# 初始化项目（使用 Vite + Vue 3）
npm init vite@latest .
npm install
```

#### 2. 配置 vite-plugin-qiankun

```typescript
// vite.config.ts
import qiankun from 'vite-plugin-qiankun'

export default defineConfig({
  server: {
    port: 3002,  // 新端口
    cors: true,
  },
  plugins: [
    vue(),
    qiankun({
      name: 'siview-new-app',  // 子应用名称
      useDevMode: true
    })
  ]
})
```

#### 3. 修改 main.ts（导出生命周期）

```typescript
// src/main.ts
const SUB_APP_NAME = 'siview-new-app'

// 注册生命周期函数到全局对象
window.moudleQiankunAppLifeCycles = window.moudleQiankunAppLifeCycles || {}
window.moudleQiankunAppLifeCycles[SUB_APP_NAME] = {
  bootstrap,
  mount,
  unmount,
  update
}

export { bootstrap, mount, unmount, update }
```

#### 4. 在基座添加路由配置

```typescript
// main/siview-center/src/router/index.ts
// 子应用通配路由已包含所有子应用，无需修改
{
  path: ':appKey/:pathMatch(.*)*',
  name: 'micro-app-catchall',
  component: () => import('@/views/micro-app/MicroAppContainer.vue'),
  props: true
}
```

#### 5. 在 AppKeyEnum 添加枚举

```typescript
// main/siview-center/src/enums/index.ts
export enum AppKeyEnum {
  SIVIEW_BASE = 'siview-center',
  SIVIEW_IOT = 'siview-iot',
  SIVIEW_NEW_APP = 'siview-new-app',  // 新增
}
```

#### 6. 配置开发环境映射

```typescript
// main/siview-center/src/enums/micro-app-enums.ts
export const DEV_MICRO_APP_ENTRY_MAP = {
  'siview-iot': 'http://localhost:3001/',
  'siview-new-app': 'http://localhost:3002/',  // 新增
}
```

---

### 修改子应用

**子应用独立开发测试**：

```bash
# 1. 启动子应用独立运行
cd subs/siview-iot
npm run dev

# 2. 浏览器访问：http://localhost:3001
# 3. 开发子应用内部功能（如新增页面、修改组件）
# 4. 独立测试功能是否正常
```

**配合基座验证集成效果**：

```bash
# 1. 启动子应用
cd subs/siview-iot
npm run dev

# 2. 启动基座应用
cd main/siview-center
npm run dev

# 3. 登录基座应用，点击导航加载子应用
# 4. 验证集成效果（样式、路由、通信等）
# 5. 检查控制台日志，确保无错误
```

**处理样式和路由冲突**：

1. **样式冲突**：使用 scoped 样式或唯一类名前缀
2. **路由冲突**：确保子应用路由不与基座路由重叠

---

## 7.7 生产部署指南

### 基座应用部署

**构建生产代码**：

```bash
cd main/siview-center
npm run build
```

**构建输出**：`dist/` 目录

**部署到服务器**：

```bash
# 上传 dist 目录到服务器
scp -r dist/ user@server:/var/www/siview-center/
```

### 子应用部署

**独立服务器部署**（推荐）：

```bash
cd subs/siview-iot
npm run build

# 上传 dist 目录到子应用服务器
scp -r dist/ user@server:/var/www/siview-iot/
```

**同服务器部署**（可选）：

```bash
# 上传到基座服务器的子目录
scp -r dist/ user@server:/var/www/siview-center/siview-iot/
```

### nginx 配置示例

**基座应用 nginx 配置**：

```nginx
server {
    listen 80;
    server_name siview.example.com;

    root /var/www/siview-center;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # CORS 配置（允许子应用跨域加载）
    location ~* \.(html|js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        add_header Access-Control-Allow-Origin *;
        add_header Access-Control-Allow-Methods 'GET, OPTIONS';
        add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization';
    }
}
```

**子应用 nginx 配置**：

```nginx
server {
    listen 80;
    server_name siview-iot.example.com;

    root /var/www/siview-iot;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # CORS 配置（允许基座跨域加载）
    add_header Access-Control-Allow-Origin *;
    add_header Access-Control-Allow-Methods 'GET, POST, OPTIONS';
    add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization';
}
```

### 跨域处理

**CORS headers 必需**：

```nginx
# 子应用必须配置 CORS headers
add_header Access-Control-Allow-Origin *;  # 允许所有来源（生产环境建议指定域名）
add_header Access-Control-Allow-Methods 'GET, POST, OPTIONS';
add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization';
```

**生产环境建议**：

```nginx
# 指定允许的域名（更安全）
add_header Access-Control-Allow-Origin 'https://siview.example.com';
```

---

## 小结

通过本章节，你应该掌握：

1. ✓ 环境准备：Node.js 版本、依赖安装、开发工具配置
2. ✓ 基座应用运行：开发环境启动、生产环境构建
3. ✓ 子应用运行：独立运行调试、配合基座运行
4. ✓ 配合运行调试：详细调试流程、控制台日志验证
5. ✓ 开发调试技巧：Chrome DevTools、Vue DevTools、路由调试
6. ✓ 常见开发场景：新增子应用、修改子应用、处理冲突
7. ✓ 生产部署指南：构建、部署、nginx 配置、跨域处理

**下一步**：阅读 [08-faq.md](./08-faq.md) 解决常见问题和调试技巧。