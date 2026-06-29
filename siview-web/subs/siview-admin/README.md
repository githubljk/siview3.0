# 物联网设备管理平台 (IoT Device Management Platform)

基于 Vue 3 + TypeScript + Naive UI + Vite 的现代化物联网设备管理平台。

## 技术栈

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

## 功能模块

- **登录模块** - 用户身份验证和会话管理
- **仪表盘** - 平台核心数据概览和可视化
- **设备管理** - 设备列表、添加和编辑
- **设备监控** - 实时数据监控和图表展示
- **设备告警** - 告警信息查看和处理
- **设备运维** - 运维工单管理

## 快速开始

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

## 项目结构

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
│   └── modules/        # Store 模块
├── utils/              # 工具函数
│   ├── request.ts      # Axios 请求封装
│   ├── mock.ts         # Mock 数据配置
│   └── helpers.ts      # 辅助函数
├── layouts/            # 布局组件
│   ├── BaseLayout.vue  # 基础布局
│   └── DeviceLayout.vue # 设备专用布局
├── App.vue             # 应用根组件
└── main.ts            # 应用入口文件
```

## UI 设计

- 采用深色主题，营造专业、科技感的视觉效果
- 使用 Naive UI 组件库，确保一致的用户体验
- 集成 ECharts 实现数据可视化
- 响应式设计，适配不同屏幕尺寸

## 开发规范

- 使用 Composition API 编写组件
- 严格使用 TypeScript 类型定义
- 遵循 Vue 3 最佳实践
- 代码提交前运行 lint 和 format
