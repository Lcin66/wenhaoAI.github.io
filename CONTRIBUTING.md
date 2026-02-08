# 贡献指南

感谢你考虑为 AI 创意生成中心做出贡献！

## 如何贡献

### 1. 报告 Bug

如果你发现了 Bug，请提交 Issue，包含以下信息：

- 问题描述
- 复现步骤
- 期望行为
- 实际行为
- 环境信息（操作系统、Node.js 版本、浏览器版本）
- 相关日志或截图

### 2. 提出新功能

如果你有新功能建议，请提交 Issue，包含以下信息：

- 功能描述
- 使用场景
- 预期效果
- 可能的实现方案

### 3. 提交代码

如果你想贡献代码，请按照以下流程：

#### 3.1 Fork 项目

点击项目页面右上角的 "Fork" 按钮。

#### 3.2 克隆你的 Fork

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

#### 3.3 创建分支

```bash
git checkout -b feature/your-feature-name
```

#### 3.4 安装依赖

```bash
pnpm install
```

#### 3.5 进行开发

- 遵循现有的代码风格
- 使用 TypeScript 类型
- 添加必要的注释
- 确保代码通过类型检查

```bash
pnpm ts-check
```

#### 3.6 提交代码

```bash
git add .
git commit -m "feat: 添加新功能描述"
```

#### 3.7 推送到你的 Fork

```bash
git push origin feature/your-feature-name
```

#### 3.8 创建 Pull Request

1. 访问你的 Fork 页面
2. 点击 "New Pull Request"
3. 填写 PR 描述
4. 等待审核

## 代码规范

### TypeScript

- 使用 TypeScript 编写所有代码
- 避免使用 `any` 类型
- 使用明确的类型定义
- 使用 `readonly` 标记不可变数据

### React

- 使用函数组件
- 使用 Hooks
- 避免不必要的 `useEffect`
- 使用 `useMemo` 和 `useCallback` 优化性能

### 样式

- 使用 Tailwind CSS
- 遵循 shadcn/ui 组件风格
- 使用响应式设计
- 确保无障碍访问

### 数据库

- 使用 Drizzle ORM
- 遵循 Schema-Manager 分层架构
- 使用事务处理多个操作
- 做好错误处理

## 提交信息规范

使用 Conventional Commits 规范：

- `feat:` 新功能
- `fix:` 修复 Bug
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建/工具链相关

示例：
```
feat: 添加图片生成功能
fix: 修复登录验证码问题
docs: 更新 README
```

## 测试

在提交代码前，请确保：

1. ✅ 代码通过类型检查：`pnpm ts-check`
2. ✅ 应用可以正常启动：`pnpm dev`
3. ✅ 功能正常工作
4. ✅ 没有控制台错误
5. ✅ 样式在不同设备上正常显示

## 代码审查

所有的 Pull Request 都需要通过代码审查：

- 至少一名维护者审查通过
- 通过所有检查
- 没有冲突

## 行为准则

- 尊重他人
- 建设性的反馈
- 专注于技术讨论
- 遵守开源协议

## 获取帮助

如果你需要帮助：

- 提交 Issue
- 加入讨论区
- 联系维护者

## 许可证

提交代码即表示你同意你的代码将使用 MIT 许可证发布。

---

感谢你的贡献！🎉
