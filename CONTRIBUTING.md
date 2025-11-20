# 贡献指南

感谢你对本项目的关注！我们欢迎各种形式的贡献。

## 开发流程

1. **Fork 项目**
   - 点击页面右上角的 Fork 按钮

2. **克隆仓库**
   ```bash
   git clone https://github.com/your-username/monorepo.git
   cd monorepo
   ```

3. **安装依赖**
   ```bash
   pnpm install
   ```

4. **创建分支**
   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **开发和测试**
   ```bash
   # 启动开发服务器
   pnpm dev
   
   # 运行代码检查
   pnpm lint
   
   # 类型检查
   pnpm type-check
   ```

6. **提交代码**
   ```bash
   git add .
   git commit -m "feat: 添加新功能"
   ```

7. **推送到远程**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **创建 Pull Request**
   - 在 GitHub 上创建 PR
   - 详细描述你的改动

## 提交信息规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat`: 新功能
- `fix`: 修复 Bug
- `docs`: 文档更新
- `style`: 代码格式调整（不影响代码逻辑）
- `refactor`: 代码重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建/工具相关

示例：
```
feat: 添加用户登录功能
fix: 修复按钮点击无响应的问题
docs: 更新 README 安装说明
```

## 代码规范

- 遵循 ESLint 和 Prettier 配置
- 保持代码简洁易读
- 添加必要的注释
- 确保 TypeScript 类型正确

## Pull Request 检查清单

- [ ] 代码通过 ESLint 检查
- [ ] 代码通过 TypeScript 类型检查
- [ ] 代码符合项目规范
- [ ] 添加了必要的注释
- [ ] 更新了相关文档

## 问题反馈

如果你发现了 Bug 或有功能建议，请：

1. 搜索已有的 Issues，避免重复
2. 创建新的 Issue，详细描述问题或建议
3. 提供复现步骤（如果是 Bug）

感谢你的贡献！🎉

