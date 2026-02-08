# 🚀 快速启动指南

## 前置要求

在开始之前，请确保你已经安装了以下工具：

- **Node.js**: 18 或更高版本
- **pnpm**: 9.0.0 或更高版本
- **PostgreSQL**: 14 或更高版本

## 1. 安装依赖

```bash
pnpm install
```

## 2. 配置环境变量

复制 `.env.example` 文件为 `.env`：

```bash
cp .env.example .env
```

编辑 `.env` 文件，配置你的数据库连接：

```bash
# 数据库配置
DATABASE_URL=postgresql://username:password@localhost:5432/database_name

# AWS S3 配置（用于图片上传）
AWS_ACCESS_KEY_ID=your-access-key-id
AWS_SECRET_ACCESS_KEY=your-secret-access-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name

# 应用配置
NEXT_PUBLIC_APP_URL=http://localhost:5000
```

### 2.1 数据库设置

创建一个 PostgreSQL 数据库：

```sql
CREATE DATABASE ai_creative_hub;
```

### 2.2 AWS S3 设置（可选）

如果你需要使用图片上传功能，需要配置 AWS S3：

1. 登录 AWS 控制台
2. 创建 S3 存储桶
3. 创建 IAM 用户并获取访问密钥
4. 配置 `.env` 文件

**注意**：如果没有 AWS S3，图片上传功能将无法使用。

## 3. 初始化数据库

### 3.1 创建数据库表结构

```bash
pnpm db:push
```

### 3.2 初始化默认数据

```bash
pnpm db:init
```

这将创建：
- 4 个会员计划（普通、高级、专业、终身）
- 必要的数据库表

## 4. 启动开发服务器

```bash
pnpm dev
```

服务器将运行在 http://localhost:5000

## 5. 测试功能

### 5.1 登录测试

1. 访问 http://localhost:5000
2. 点击登录按钮
3. 输入手机号或邮箱
4. 点击"获取验证码"
5. 在浏览器控制台查看返回的验证码（开发环境）
6. 输入验证码登录

### 5.2 生成功能测试

1. 登录后，选择任意生成功能
2. 输入描述或上传参考图片
3. 调整参数
4. 点击生成
5. 等待结果

## 6. 数据库管理

### 查看数据库表

```bash
pnpm db:studio
```

这会启动 Drizzle Studio，可视化管理数据库。

### 重置数据库

```bash
# 删除所有表
psql $DATABASE_URL -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"

# 重新创建表
pnpm db:push

# 初始化数据
pnpm db:init
```

## 7. 常见问题

### Q: 登录后提示"服务器错误"

**A**: 检查数据库连接是否正常，运行 `pnpm db:push` 确保表结构正确。

### Q: 图片上传失败

**A**: 检查 AWS S3 配置是否正确，确保有足够的权限。

### Q: 配额限制不生效

**A**: 确保会员计划已初始化，运行 `pnpm db:init`。

### Q: 端口被占用

**A**: 修改 `.coze` 文件中的端口配置，或停止占用 5000 端口的进程。

### Q: 验证码收不到

**A**: 开发环境验证码直接返回到浏览器控制台，不会发送短信/邮件。

## 8. 部署

详见 [DEPLOYMENT.md](DEPLOYMENT.md)

**重要提示**：
- ❌ 不支持 GitHub Pages（需要后端）
- ✅ 推荐 Vercel
- ✅ 支持 Netlify
- ✅ 支持自己的服务器

## 9. 技术支持

如遇到问题：
1. 查看浏览器控制台错误
2. 查看服务器日志
3. 查看 [DEPLOYMENT.md](DEPLOYMENT.md)
4. 提交 Issue

## 10. 下一步

完成初始化后，你可以：

1. ✨ 尝试所有生成功能
2. 👤 创建用户账户
3. 💎 升级会员（模拟支付）
4. 📊 查看历史记录
5. 🏥 创建健康档案
6. 🎨 自定义 UI

祝使用愉快！🎉
