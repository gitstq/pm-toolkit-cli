<div align="center">

# 🚀 PM Toolkit CLI

**A lightweight CLI toolkit for Product Managers — discovery, strategy, execution, and growth workflows**

[![npm version](https://img.shields.io/npm/v/pm-toolkit-cli.svg)](https://www.npmjs.com/package/pm-toolkit-cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![Tests](https://img.shields.io/badge/tests-passing-brightgreen.svg)](./tests)

[English](#english) | [简体中文](#简体中文) | [繁體中文](#繁體中文)

</div>

---

<a id="english"></a>
## 🎉 Introduction

PM Toolkit CLI transforms proven product management frameworks into interactive, executable workflows. No more blank-page anxiety — just answer a few prompts and generate structured PM artifacts in seconds.

Unlike AI-dependent tools, PM Toolkit CLI runs **entirely offline** and produces **production-ready documents** you can share with stakeholders immediately.

## ✨ Core Features

| Workflow | Commands | Output |
|----------|----------|--------|
| 🔍 **Discovery** | `pmt discover` | Assumption maps, experiment designs |
| 🎯 **Strategy** | `pmt strategy` | Strategy canvas, SWOT, value proposition |
| 📝 **Execution** | `pmt execution write-prd`, `pmt execution plan-okrs` | PRDs, OKR plans |
| 👥 **Research** | `pmt research persona`, `pmt research competitor` | User personas, competitive analysis |
| 📊 **Metrics** | `pmt metrics north-star` | North Star metric frameworks |
| 🚀 **Project** | `pmt init` | Project scaffolding |

- 🎨 **Interactive prompts** — guided step-by-step workflows
- 📄 **Structured output** — Markdown & JSON formats
- 🧩 **Built-in templates** — customizable Mustache templates
- ⚡ **Zero AI required** — works fully offline
- 🖥️ **Cross-platform** — Linux, macOS, Windows

## 🚀 Quick Start

```bash
# Install globally
npm install -g pm-toolkit-cli

# Or use npx (no install)
npx pm-toolkit-cli <command>

# Initialize a PM project
pmt init

# Run a workflow
pmt discover
pmt strategy
pmt execution write-prd
```

## 📖 Detailed Usage

### Product Discovery

```bash
pmt discover --idea "AI-powered meeting summarizer"
```

Generates:
- Multi-perspective ideation (PM / Designer / Engineer)
- Risky assumption mapping
- Prioritized experiment designs
- Actionable next steps

### Product Strategy

```bash
pmt strategy
```

Choose from:
- Full Product Strategy Canvas (9 sections)
- Lean Canvas
- SWOT Analysis
- Value Proposition Design
- Porter's Five Forces

### Write a PRD

```bash
pmt execution write-prd --feature "Dark mode support"
```

Generates a complete PRD with:
- Overview & context
- Goals & success metrics
- User stories
- Functional & non-functional requirements
- Timeline & milestones

### Define North Star Metric

```bash
pmt metrics north-star
```

Creates a metric framework with:
- North Star metric definition
- Input metrics
- Guardrail metrics
- Review cadence

## 💡 Design Philosophy

PM Toolkit CLI encodes proven PM frameworks — from Teresa Torres' Opportunity Solution Trees to Marty Cagan's product discovery — into reproducible, shareable workflows.

**Key principles:**
1. **Structure over speed** — Quality decisions need frameworks, not just faster documents
2. **Offline first** — No API keys, no rate limits, no vendor lock-in
3. **Team-friendly** — Output is standard Markdown, version-control ready

## 📦 Building from Source

```bash
git clone https://github.com/gitstq/pm-toolkit-cli.git
cd pm-toolkit-cli
npm install
npm test
npm link        # Global symlink for development
```

### Build Binaries

```bash
npm run build:all    # Linux, macOS, Windows
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

Quick start:
```bash
git checkout -b feature/my-feature
# Make changes
npm test
git commit -m "feat: add new workflow"
git push origin feature/my-feature
```

## 📄 License

[MIT](./LICENSE) © gitstq

---

<a id="简体中文"></a>
## 🎉 项目介绍

PM Toolkit CLI 将经过验证的产品管理框架转化为可交互、可执行的工作流。告别空白页焦虑 —— 只需回答几个提示，即可在数秒内生成结构化的 PM 文档。

与依赖 AI 的工具不同，PM Toolkit CLI **完全离线运行**，并生成可立即与利益相关者分享的**生产就绪文档**。

## ✨ 核心特性

| 工作流 | 命令 | 输出 |
|--------|------|------|
| 🔍 **产品发现** | `pmt discover` | 假设地图、实验设计 |
| 🎯 **产品策略** | `pmt strategy` | 策略画布、SWOT、价值主张 |
| 📝 **执行落地** | `pmt execution write-prd`, `pmt execution plan-okrs` | PRD、OKR 计划 |
| 👥 **用户研究** | `pmt research persona`, `pmt research competitor` | 用户画像、竞品分析 |
| 📊 **指标度量** | `pmt metrics north-star` | 北极星指标框架 |
| 🚀 **项目初始化** | `pmt init` | 项目脚手架 |

- 🎨 **交互式提示** —— 引导式分步工作流
- 📄 **结构化输出** —— Markdown 与 JSON 格式
- 🧩 **内置模板** —— 可自定义 Mustache 模板
- ⚡ **无需 AI** —— 完全离线工作
- 🖥️ **跨平台** —— Linux、macOS、Windows

## 🚀 快速开始

```bash
# 全局安装
npm install -g pm-toolkit-cli

# 或使用 npx（无需安装）
npx pm-toolkit-cli <command>

# 初始化 PM 项目
pmt init

# 运行工作流
pmt discover
pmt strategy
pmt execution write-prd
```

## 📖 详细使用指南

### 产品发现

```bash
pmt discover --idea "AI 会议总结工具"
```

生成内容：
- 多视角创意发散（产品经理 / 设计师 / 工程师）
- 高风险假设地图
- 优先级排序的实验设计
- 可执行的后续步骤

### 产品策略

```bash
pmt strategy
```

可选分析：
- 完整产品策略画布（9 大模块）
- 精益画布
- SWOT 分析
- 价值主张设计
- 波特五力模型

### 编写 PRD

```bash
pmt execution write-prd --feature "深色模式支持"
```

生成完整 PRD，包含：
- 概述与背景
- 目标与成功指标
- 用户故事
- 功能性与非功能性需求
- 时间线与里程碑

### 定义北极星指标

```bash
pmt metrics north-star
```

创建指标框架：
- 北极星指标定义
- 输入指标
- 护栏指标
- 复盘周期

## 💡 设计思路

PM Toolkit CLI 将 Teresa Torres 的机会解决方案树、Marty Cagan 的产品发现等经过验证的 PM 框架编码为可复现、可分享的工作流。

**核心原则：**
1. **结构优于速度** —— 高质量决策需要框架，而不仅仅是更快的文档
2. **离线优先** —— 无需 API 密钥、无速率限制、无供应商锁定
3. **团队友好** —— 输出为标准 Markdown，支持版本控制

## 📦 打包与部署

```bash
git clone https://github.com/gitstq/pm-toolkit-cli.git
cd pm-toolkit-cli
npm install
npm test
npm link        # 开发环境全局链接
```

### 构建可执行文件

```bash
npm run build:all    # Linux、macOS、Windows
```

## 🤝 贡献指南

详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

快速开始：
```bash
git checkout -b feature/my-feature
# 修改代码
npm test
git commit -m "feat: 添加新工作流"
git push origin feature/my-feature
```

## 📄 开源协议

[MIT](./LICENSE) © gitstq

---

<a id="繁體中文"></a>
## 🎉 專案介紹

PM Toolkit CLI 將經過驗證的產品管理框架轉化為可互動、可執行的工作流程。告別空白頁焦慮 —— 只需回答幾個提示，即可在數秒內生成結構化的 PM 文件。

與依賴 AI 的工具不同，PM Toolkit CLI **完全離線運行**，並生成可立即與利害關係人分享的**生產就緒文件**。

## ✨ 核心特性

| 工作流程 | 指令 | 輸出 |
|----------|------|------|
| 🔍 **產品發現** | `pmt discover` | 假設地圖、實驗設計 |
| 🎯 **產品策略** | `pmt strategy` | 策略畫布、SWOT、價值主張 |
| 📝 **執行落地** | `pmt execution write-prd`, `pmt execution plan-okrs` | PRD、OKR 計畫 |
| 👥 **使用者研究** | `pmt research persona`, `pmt research competitor` | 使用者角色、競品分析 |
| 📊 **指標度量** | `pmt metrics north-star` | 北極星指標框架 |
| 🚀 **專案初始化** | `pmt init` | 專案腳手架 |

- 🎨 **互動式提示** —— 引導式分步工作流程
- 📄 **結構化輸出** —— Markdown 與 JSON 格式
- 🧩 **內建模板** —— 可自定義 Mustache 模板
- ⚡ **無需 AI** —— 完全離線工作
- 🖥️ **跨平台** —— Linux、macOS、Windows

## 🚀 快速開始

```bash
# 全域安裝
npm install -g pm-toolkit-cli

# 或使用 npx（無需安裝）
npx pm-toolkit-cli <command>

# 初始化 PM 專案
pmt init

# 執行工作流程
pmt discover
pmt strategy
pmt execution write-prd
```

## 📖 詳細使用指南

### 產品發現

```bash
pmt discover --idea "AI 會議摘要工具"
```

生成內容：
- 多視角創意發散（產品經理 / 設計師 / 工程師）
- 高風險假設地圖
- 優先級排序的實驗設計
- 可執行的後續步驟

### 產品策略

```bash
pmt strategy
```

可選分析：
- 完整產品策略畫布（9 大模組）
- 精實畫布
- SWOT 分析
- 價值主張設計
- 波特五力模型

### 撰寫 PRD

```bash
pmt execution write-prd --feature "深色模式支援"
```

生成完整 PRD，包含：
- 概述與背景
- 目標與成功指標
- 使用者故事
- 功能性與非功能性需求
- 時間線與里程碑

### 定義北極星指標

```bash
pmt metrics north-star
```

建立指標框架：
- 北極星指標定義
- 輸入指標
- 護欄指標
- 覆盤週期

## 💡 設計思路

PM Toolkit CLI 將 Teresa Torres 的機會解決方案樹、Marty Cagan 的產品發現等經過驗證的 PM 框架編碼為可重現、可分享的工作流程。

**核心原則：**
1. **結構優於速度** —— 高品質決策需要框架，而不僅僅是更快的文件
2. **離線優先** —— 無需 API 金鑰、無速率限制、無供應商鎖定
3. **團隊友好** —— 輸出為標準 Markdown，支援版本控制

## 📦 打包與部署

```bash
git clone https://github.com/gitstq/pm-toolkit-cli.git
cd pm-toolkit-cli
npm install
npm test
npm link        # 開發環境全域連結
```

### 構建可執行檔

```bash
npm run build:all    # Linux、macOS、Windows
```

## 🤝 貢獻指南

詳見 [CONTRIBUTING.md](./CONTRIBUTING.md)。

快速開始：
```bash
git checkout -b feature/my-feature
# 修改程式碼
npm test
git commit -m "feat: 新增工作流程"
git push origin feature/my-feature
```

## 📄 開源協議

[MIT](./LICENSE) © gitstq
