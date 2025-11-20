# 🚀 Monorepo 多前端项目

一个现代化的 Monorepo 项目架构，使用 pnpm workspace + Turborepo 构建多个前端应用。

## 📁 项目结构

```
Monorepo/
├── apps/                      # 应用目录
│   ├── web-app/              # Web 应用 (端口: 3000)
│   └── admin-app/            # 管理后台应用 (端口: 3001)
├── packages/                  # 共享包目录
│   ├── ui/                   # 共享 UI 组件库
│   └── utils/                # 共享工具函数库
├── package.json              # 根 package.json
├── pnpm-workspace.yaml       # pnpm 工作空间配置
├── turbo.json                # Turborepo 配置
├── tsconfig.json             # TypeScript 基础配置
└── .eslintrc.json           # ESLint 配置
```

## ✨ 技术栈

- **包管理器**: [pnpm](https://pnpm.io/) - 快速、节省磁盘空间
- **构建系统**: [Turborepo](https://turbo.build/) - 高性能构建工具
- **前端框架**: [React 18](https://react.dev/)
- **构建工具**: [Vite](https://vitejs.dev/) - 极速的开发体验
- **类型检查**: [TypeScript](https://www.typescriptlang.org/)
- **代码规范**: ESLint + Prettier

## 🎯 特性

- ✅ **Monorepo 架构** - 统一管理多个项目
- ✅ **共享组件库** - 跨项目复用 UI 组件
- ✅ **共享工具库** - 统一的工具函数
- ✅ **类型安全** - 完整的 TypeScript 支持
- ✅ **快速构建** - Turborepo 并行构建优化
- ✅ **热更新** - Vite 提供极速的 HMR
- ✅ **代码规范** - 统一的 ESLint 和 Prettier 配置

## 📦 项目组成

### Apps (应用)

#### 1. Web App
- **端口**: 3000
- **功能**: 
  - 计数器示例
  - 本地存储演示
  - 共享组件和工具函数的使用
  - 现代化的渐变紫色主题

#### 2. Admin App
- **端口**: 3001
- **功能**: 
  - 用户管理表格
  - 表单验证工具
  - 系统信息展示
  - 现代化的渐变粉色主题

### Packages (共享包)

#### 1. @monorepo/ui
共享的 UI 组件库，包含：
- `Button` - 多种样式和尺寸的按钮组件
- `Card` - 卡片容器组件

#### 2. @monorepo/utils
共享的工具函数库，包含：
- **格式化工具** (`format.ts`)
  - `formatDate` - 日期格式化
  - `formatCurrency` - 货币格式化
  - `formatFileSize` - 文件大小格式化
- **验证工具** (`validate.ts`)
  - `isValidEmail` - 邮箱验证
  - `isValidPhone` - 手机号验证
  - `isValidURL` - URL 验证
  - `isValidIdCard` - 身份证号验证
- **存储工具** (`storage.ts`)
  - `Storage` 类 - 本地存储操作封装

## 🚀 快速开始

### 安装依赖

```bash
# 确保已安装 pnpm (推荐使用 8.0.0+)
npm install -g pnpm

# 安装所有依赖
pnpm install
```

### 开发

```bash
# 启动所有应用
pnpm dev

# 启动特定应用
pnpm --filter @monorepo/web-app dev
pnpm --filter @monorepo/admin-app dev
```

### 构建

```bash
# 构建所有应用
pnpm build

# 构建特定应用
pnpm --filter @monorepo/web-app build
pnpm --filter @monorepo/admin-app build
```

### 代码检查

```bash
# 运行 ESLint
pnpm lint

# 类型检查
pnpm type-check
```

## 🔧 添加新应用

1. 在 `apps/` 目录下创建新应用
2. 配置 `package.json`，使用 workspace 协议引用共享包：
   ```json
   {
     "dependencies": {
       "@monorepo/ui": "workspace:*",
       "@monorepo/utils": "workspace:*"
     }
   }
   ```
3. 运行 `pnpm install` 安装依赖

## 📦 添加新的共享包

1. 在 `packages/` 目录下创建新包
2. 配置包的 `package.json`，设置 `name` 为 `@monorepo/包名`
3. 在需要使用的应用中添加依赖
4. 运行 `pnpm install`

## 🛠 常用命令

```bash
# 安装依赖
pnpm install

# 启动所有应用的开发服务器
pnpm dev

# 构建所有应用
pnpm build

# 运行代码检查
pnpm lint

# 类型检查
pnpm type-check

# 清理构建产物
pnpm clean

# 在特定包中运行命令
pnpm --filter <package-name> <command>
```

## 📚 工作空间协议

本项目使用 pnpm 的 [workspace 协议](https://pnpm.io/workspaces#workspace-protocol-workspace)：

- `workspace:*` - 使用工作空间中的任意版本
- `workspace:^` - 使用工作空间中的兼容版本
- `workspace:~` - 使用工作空间中的近似版本

## 🎨 自定义配置

### 修改端口

在各应用的 `vite.config.ts` 中修改 `server.port` 配置。

### 添加新组件

在 `packages/ui/src/` 中创建新组件，并在 `index.ts` 中导出。

### 添加新工具函数

在 `packages/utils/src/` 中创建新的工具函数文件，并在 `index.ts` 中导出。

## 📝 代码规范

项目已配置：
- **ESLint** - JavaScript/TypeScript 代码检查
- **Prettier** - 代码格式化
- **EditorConfig** - 编辑器配置统一

建议在 IDE 中安装对应插件以获得最佳开发体验。

## 🔥 性能优化

Turborepo 提供以下优化：
- **并行执行** - 多个任务同时运行
- **增量构建** - 只构建改变的部分
- **远程缓存** - 可配置远程缓存加速团队协作
- **任务管道** - 智能的任务依赖管理

## 📄 许可证

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Happy Coding! 🎉**

