# my-iot-platform-KimiK2.5

物联网设备管理平台 - IoT Device Management Platform

# 项目生成提示词要求

`页面整体UI风格一致` 、`科技酷炫一点` 、`尽可能复用公共组件`、 `可以自己创建公共组件使用和复用` 、 `代码写的逻辑简单清晰可读可维护`

## 📖 项目功能说明

本项目是一个基于 Vue 3 + TypeScript + Naive UI 开发的物联网设备管理平台，用于实现设备的全生命周期管理。

---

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

#### 3.1 设备列表 (`DeviceList.vue`)

- 设备列表展示（ID、名称、编号、类型、状态、位置、电量、最后活动时间）
- 支持设备类型筛选（传感器、执行器、网关、控制器）
- 支持设备状态筛选（在线、离线、维护中）
- 搜索功能（按设备名称）
- 电量可视化（使用 Progress 组件显示电量百分比）
- 设备操作：查看、编辑、删除

#### 3.2 添加/编辑设备 (`DeviceForm.vue`)

- 表单验证确保数据完整性
- 支持设备类型选择
- 支持设备状态选择
- 设备编号自动生成
- 位置、电量、描述等信息录入

#### 3.3 设备详情 (`DeviceDetail.vue`)

- 设备基本信息展示（使用 Descriptions 组件）
- 实时数据监测（使用 ECharts 折线图展示温度湿度数据）
- 温度湿度数据趋势图

### 4. 设备监控模块 (`src/views/monitor/MonitorList.vue`)

实时监控设备状态和数据：

- 设备列表展示（含状态标签）
- 实时数据展示（温度、湿度、电量）
- 设备监控操作
- 设备控制操作

### 5. 设备告警模块 (`src/views/alarm/AlarmList.vue`)

告警管理功能：

- 告警列表展示（ID、标题、级别、设备、描述、状态、时间）
- 告警级别标签（严重、警告、普通）
- 状态标签（未处理、已处理、已忽略）
- 告警处理功能
- 告警详情查看

### 6. 设备运维模块 (`src/views/operate/OperateList.vue`)

运维工单管理：

- 工单列表展示（工单ID、标题、设备、类型、状态、优先级、创建时间）
- 工单类型（巡检、维护、维修、更换）
- 工单优先级（高、中、低）
- 工单状态管理
- 工单查看和编辑

---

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

---

## 📝 开发规范

1. 使用 Composition API 编写组件
2. 严格使用 TypeScript 类型定义
3. 重要组件添加注释
4. 遵循 Vue 3 最佳实践
5. 代码提交前运行 lint 和 format

---

## 🚀 后续扩展

### 计划添加功能

- WebSocket 实时数据推送
- MQTT 协议支持
- 更多设备类型支持
- 数据统计报表
- 用户权限管理
- 设备分组管理
- 批量操作功能
- 设备固件升级

---

## 📄 许可证

ISC License
