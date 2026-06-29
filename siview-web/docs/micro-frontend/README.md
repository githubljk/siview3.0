# 微前端架构文档导航

> 本文档库提供 SiView 微前端项目的完整架构说明和开发指南

## 📚 文档索引

### 快速入门

| 文档 | 说明 | 预计阅读时间 | 推荐阅读顺序 |
|------|------|------------|------------|
| [01-overview.md](./01-overview.md) | 微前端概述与原理 | 15 分钟 | ⭐ 第1个阅读 |
| [02-architecture.md](./02-architecture.md) | 项目架构总览与图示 | 20 分钟 | ⭐ 第2个阅读 |

### 详细解读

| 文档 | 说明 | 预计阅读时间 | 推荐阅读顺序 |
|------|------|------------|------------|
| [03-main-app.md](./03-main-app.md) | 基座应用详解 | 25 分钟 | ⭐ 第3个阅读 |
| [04-sub-app.md](./04-sub-app.md) | 子应用详解 | 25 分钟 | ⭐ 第4个阅读 |
| [05-integration.md](./05-integration.md) | 配合运行逻辑 | 30 分钟 | ⭐ 第5个阅读 |
| [06-code-analysis.md](./06-code-analysis.md) | 关键代码块解读 | 40 分钟 | ⭐ 第6个阅读（核心） |

### 实战指南

| 文档 | 说明 | 预计阅读时间 | 推荐阅读顺序 |
|------|------|------------|------------|
| [07-guide.md](./07-guide.md) | 运行与开发指南 | 15 分钟 | ⭐ 第7个阅读 |
| [08-faq.md](./08-faq.md) | 常见问题与调试技巧 | 10 分钟 | ⭐ 第8个阅读 |

---

## 🎯 学习路径建议

### 新手开发者路径（推荐）

**第1阶段：理解概念（1-2小时）**
1. 阅读 `01-overview.md` - 了解什么是微前端，为什么要用微前端
2. 阅读 `02-architecture.md` - 了解项目的整体结构

**第2阶段：深入理解（1-2小时）**
3. 阅读 `03-main-app.md` - 理解基座应用的职责和关键文件
4. 阅读 `04-sub-app.md` - 理解子应用的职责和关键文件

**第3阶段：掌握细节（2-3小时）**
5. 阅读 `05-integration.md` - 理解两者如何配合运行
6. 重点阅读 `06-code-analysis.md` - 逐行理解关键代码

**第4阶段：实战应用（1小时）**
7. 阅读 `07-guide.md` - 按指南运行项目
8. 随时查阅 `08-faq.md` - 解决常见问题

### 快速查阅路径

- **想了解架构概念** → 先看 `01-overview.md` 和 `02-architecture.md`
- **想理解某个文件的作用** → 查看 `06-code-analysis.md` 对应章节
- **想运行项目** → 直接看 `07-guide.md`
- **遇到问题** → 查看 `08-faq.md`

---

## 🗂️ 项目结构速览

```
siview-web/
├── main/                    # 基座应用目录
│   └── siview-center/       # 基座应用项目
│       ├── src/
│       │   ├── main.ts                    # 应用入口
│       │   ├── plugins/micro-frontend/    # 微前端管理模块
│       │   ├── router/                    # 路由系统
│       │   ├── store/modules/microApp.ts  # 子应用状态管理
│       │   ├── views/micro-app/           # 子应用容器组件
│       │   └── ...
│       └── ...
│
├── subs/                    # 子应用目录
│   └ siview-iot/           # 子应用项目（示例）
│       ├── src/
│       │   ├── main.ts                    # 双模式入口
│       │   ├── router/                    # 路由适配
│       │   ├── store/modules/subAppInfo.ts # 基座数据接收
│       │   └ ...
│       └ ...
│
└── docs/                    # 文档目录
    └ micro-frontend/        # 微前端架构文档
        └ README.md                      # 本文档
        └ 01-overview.md                 # 概述
        └ ...
```

---

## 💡 关键概念速查

| 概念 | 说明 | 详细文档位置 |
|------|------|------------|
| **微前端** | 将前端应用拆分成多个独立子应用，可独立开发、独立部署 | 01-overview.md#1.1 |
| **qiankun** | 基于 single-spa 的微前端框架，提供沙箱隔离和通信机制 | 01-overview.md#1.3 |
| **基座应用** | 作为容器承载子应用，负责路由管理和应用加载 | 03-main-app.md#3.1 |
| **子应用** | 独立业务模块，可独立运行也可集成到基座 | 04-sub-app.md#4.1 |
| **生命周期** | bootstrap、mount、unmount、update，管理子应用的加载与卸载 | 06-code-analysis.md#6.2.2 |
| **路由协同** | 基座通过路由守卫判断子应用，子应用适配 base 路径 | 05-integration.md#5.3 |
| **状态隔离** | 每个应用有独立的 Pinia store，通过 props 传递数据 | 05-integration.md#5.7 |
| **样式隔离** | qiankun 的 experimentalStyleIsolation 防止样式污染 | 05-integration.md#5.6 |

---

## 🔗 快速查找指南

### 想了解某个文件的详细作用？

**基座应用关键文件：**
- `main.ts` → 06-code-analysis.md#6.1.1 微前端初始化
- `plugins/micro-frontend/index.ts` → 06-code-analysis.md#6.1.1
- `plugins/micro-frontend/registerApps.ts` → 06-code-analysis.md#6.1.2
- `plugins/micro-frontend/config.ts` → 06-code-analysis.md#6.1.2
- `router/guards/microAppGuard.ts` → 06-code-analysis.md#6.1.4
- `views/micro-app/MicroAppContainer.vue` → 06-code-analysis.md#6.1.5

**子应用关键文件：**
- `main.ts` → 06-code-analysis.md#6.2.1 双模式运行
- `main.ts` 生命周期 → 06-code-analysis.md#6.2.2
- `router/index.ts` → 06-code-analysis.md#6.2.4
- `store/modules/subAppInfo.ts` → 06-code-analysis.md#6.2.5

### 想了解某个机制或流程？

- **子应用加载流程** → 05-integration.md#5.2
- **路由协同机制** → 05-integration.md#5.3
- **应用通信机制** → 05-integration.md#5.4
- **样式隔离策略** → 05-integration.md#5.6
- **错误处理** → 05-integration.md#5.7

---

## 📋 文档版本

- **创建时间**：2026-05-24
- **基于项目版本**：feature-new-ui-test 分支
- **框架版本**：Vue 3.4.21 + qiankun 2.10.16 + vite-plugin-qiankun 1.0.15
- **文档作者**：基于项目代码分析自动生成

---

## 📝 文档维护

本文档库基于项目代码分析生成，如有更新需求：
- 项目结构变化 → 需更新 `02-architecture.md`
- 代码逻辑调整 → 需更新 `06-code-analysis.md`
- 新增功能或最佳实践 → 需更新 `07-guide.md` 或 `08-faq.md`

---

**开始学习**：建议从 [01-overview.md](./01-overview.md) 开始阅读