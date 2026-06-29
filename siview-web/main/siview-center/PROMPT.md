# my-iot-platform-KimiK2.5

物联网设备管理平台 - IoT Device Management Platform

# 项目生成提示词要求

`页面整体UI风格一致` 、`尽可能复用公共组件`、`可以自己创建公共组件使用和复用`、`代码写的逻辑简单清晰可读可维护`

## 📖 项目功能说明

本项目是一个基于 Vue 3 + TypeScript + Naive UI + Vite 管理平台。

## 🏗️ 项目架构

### 核心技术栈

- **Vue 3** - 前端框架，使用 Composition API
- **TypeScript** - 类型安全的 JavaScript 超集
- **Vite** - 快速的前端构建工具
- **Naive UI** - Vue 3 UI 组件库
- **Pinia** - Vue 3 官方状态管理
- **Vue Router 4** - 路由管理
- **Axios** - HTTP 客户端
- **ECharts** - 数据可视化图表库
- **Tailwind CSS** - CSS 框架
- **Mock.js** - 数据模拟

### 目录结构

```
src/
├── assets/              # 静态资源
│   └── styles/         # 样式文件
├── components/          # 公共组件
├── views/              # 页面视图
│   ├── device/         # 设备管理模块
│   ├── monitor/        # 设备监控模块
│   ├── alarm/          # 设备告警模块
│   └── operate/        # 设备运维模块
├── router/             # 路由配置
├── store/              # 状态管理
│   ├── modules/        # Store 模块
│   └── utils/          # Store 工具
├── utils/              # 工具函数
│   ├── request.ts      # Axios 请求封装
│   ├── mock.ts         # Mock 数据配置
│   └── helpers.ts      # 辅助函数
├── layouts/            # 布局组件
│   ├── BaseLayout.vue  # 基础布局（含侧边栏和顶部导航）
│   └── DeviceLayout.vue # 设备专用布局（预留）
├── App.vue             # 应用根组件
└── main.ts            # 应用入口文件
```

---

## 📋 功能模块说明

### 1. 登录模块 (`src/views/Login.vue`)

- 使用表单验证确保输入正确
- 使用 Pinia 状态管理存储用户登录信息
- 支持本地存储 token 和用户信息
- 登录成功后跳转到仪表盘页面

### 2. 仪表盘模块 (`src/views/Dashboard.vue`)

展示平台核心数据概览：

- **设备总数** - 显示平台管理的设备总数量
- **在线设备** - 实时在线的设备数量
- **告警数量** - 当前待处理的告警数量
- **运维工单** - 当前待处理的工单数量
- **设备状态分布** - 使用 ECharts 饼图展示设备状态分布
- **最新告警列表** - 显示最近的告警信息

### 3. 设备管理模块 (`src/views/device/`)

实现设备的全生命周期管理：

## 🎨 全局布局 (`src/layouts/BaseLayout.vue`)

### 布局结构

- **侧边栏** - 固定宽度或折叠模式
- **顶部导航栏** - 面包屑和用户菜单
- **主内容区** - 可滚动的内容区域

### 功能特性

- 侧边栏菜单折叠/展开
- 路由导航
- 用户信息下拉菜单
- 响应式设计

---

## 页面UI风格, 支持全局配置多种风格

### 深色主题。风格：专业、科技感、简洁。左侧是深色导航栏，主区域包含核心指标看板、地图分布和近期活动列表。使用蓝色系作为主色调，搭配清晰的图表和表格。整体感觉要专业、可靠、信息呈现直观。

### 使用浅色主题。 风格：极简、干净、留白充足。，主色调为#4F9EF8。展示左侧边栏导航，主内容区包含统计卡片和折线图。确保清晰的排版和视觉层次。扁平化设计，带轻微阴影。

### 未来主义的深色主题数据监控面板，科技风格。以深蓝/灰色为背景，霓虹青和紫色作为强调色。包含多种数据可视化小组件，如仪表盘、条形图和中央实时图表。采用微妙的HUD元素和卡片的玻璃拟态效果。布局紧凑但有序。

## 🔌 状态管理

### 用户状态 (`src/store/modules/user.ts`)

存储用户登录信息和权限：

- `token` - 用户认证 token
- `username` - 用户名
- `email` - 邮箱
- `roles` - 用户角色列表
- `setUser()` - 设置用户信息
- `clearUser()` - 清除用户信息
- `isAdmin` - 是否为管理员

---

## 🌐 HTTP 请求封装 (`src/utils/request.ts`)

### 功能特性

- 请求拦截器（自动添加 token）
- 响应拦截器（统一错误处理）
- 401 自动跳转登录
- 统一错误提示
- 请求超时设置

---

## 🎯 数据模拟 (`src/utils/mock.ts`)

使用 Mock.js 模拟后端 API：

- `getUserList()` - 用户列表数据
- `getDeviceList()` - 设备列表数据
- `getAlarmList()` - 告警列表数据

---

## 📦 快速开始

### 安装依赖

```bash
npm install
```

### 开发运行

```bash
npm run dev
```

### 构建生产

```bash
npm run build
```

### 代码检查

```bash
npm run lint
```

### 代码格式化

```bash
npm run format
```

---

## 🎨 UI 设计规范

- 统一使用 Naive UI 组件库
- 使用 Tailwind CSS 进行辅助样式
- 遵循 Naive UI 主题颜色
- 保持一致的边距和间距

## 📝 开发规范

1. 使用 Composition API 编写组件
2. 严格使用 TypeScript 类型定义
3. 重要组件添加注释
4. 遵循 Vue 3 最佳实践
5. 代码提交前运行 lint 和 format
