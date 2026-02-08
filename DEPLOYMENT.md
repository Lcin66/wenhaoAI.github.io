# AI创意生成中心 - 部署指南

## 📋 项目概述

这是一个基于 Next.js 16 + React 19 + TypeScript + PostgreSQL 的全栈 AI 生成平台，支持：
- 图片生成
- 文档生成（流式）
- 视频生成
- 音乐生成
- 小程序生成（流式）
- AI 医生诊断（流式）
- 3D 模型生成

### 技术栈
- **前端框架**: Next.js 16 (App Router)
- **UI 组件**: shadcn/ui + Radix UI
- **样式**: Tailwind CSS 4
- **数据库**: PostgreSQL + Drizzle ORM
- **包管理器**: pnpm
- **AI 集成**: coze-coding-dev-sdk

---

## ⚠️ 重要提示：GitHub Pages 限制

### ❌ **无法部署到 GitHub Pages**

**原因：**
1. GitHub Pages **只支持静态网站**（纯 HTML/CSS/JS）
2. 不支持以下功能：
   - ❌ Next.js API Routes（后端 API）
   - ❌ 服务器端渲染（SSR）
   - ❌ 数据库连接（PostgreSQL）
   - ❌ 服务器端功能
   - ❌ AI 服务集成
   - ❌ 文件上传（对象存储）

**当前项目需要：**
- ✅ Next.js 全栈运行环境
- ✅ PostgreSQL 数据库
- ✅ AI 服务集成（图片、视频、音乐、文档等生成）
- ✅ 文件上传和对象存储
- ✅ 用户认证系统
- ✅ 配额管理系统

---

## ✅ 推荐部署方案

### 🥇 方案 1: Vercel（强烈推荐）

**优势：**
- ✅ Next.js 官方推荐平台
- ✅ 零配置部署
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 免费额度足够使用
- ✅ 原生支持 PostgreSQL（Neon）
- ✅ 原生支持对象存储（Vercel Blob）

**部署步骤：**

#### 1. 准备代码仓库
```bash
# 初始化 Git 仓库
git init
git add .
git commit -m "Initial commit"

# 推送到 GitHub
git branch -M main
git remote add origin https://github.com/your-username/your-repo.git
git push -u origin main
```

#### 2. 配置 Vercel
创建 `vercel.json` 文件：

```json
{
  "buildCommand": "pnpm install && pnpm build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["hkg1"],
  "env": {
    "DATABASE_URL": "@database-url",
    "AWS_ACCESS_KEY_ID": "@aws-access-key-id",
    "AWS_SECRET_ACCESS_KEY": "@aws-secret-access-key",
    "AWS_REGION": "@aws-region",
    "AWS_S3_BUCKET": "@aws-s3-bucket"
  }
}
```

#### 3. 部署到 Vercel
1. 访问 [vercel.com](https://vercel.com)
2. 连接 GitHub 账号
3. 导入你的仓库
4. Vercel 会自动检测 Next.js 项目
5. 配置环境变量
6. 点击部署

#### 4. 配置数据库（Neon）
1. 在 Vercel 项目中，进入 Storage
2. 创建新的 PostgreSQL 数据库（Neon）
3. 复制 DATABASE_URL
4. 添加到 Vercel 环境变量

#### 5. 配置对象存储（可选）
如果使用对象存储：
1. 添加 AWS 环境变量到 Vercel
2. 或者使用 Vercel Blob（推荐）

#### 6. 数据库迁移
部署后执行：
```bash
# 在 Vercel 项目控制台 -> Terminal
npx drizzle-kit push:pg
```

---

### 🥈 方案 2: Netlify

**优势：**
- ✅ 支持 Next.js
- ✅ 免费额度
- ✅ CI/CD 自动部署
- ⚠️ 需要配置数据库

**部署步骤：**

#### 1. 配置 Netlify
创建 `netlify.toml`：

```toml
[build]
  command = "pnpm install && pnpm build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### 2. 部署
1. 访问 [netlify.com](https://netlify.com)
2. 连接 GitHub
3. 导入仓库
4. 配置环境变量
5. 部署

---

### 🥉 方案 3: 自己的服务器

**适用场景：**
- 完全控制服务器
- 需要定制配置
- 数据量较大

**部署步骤：**

#### 1. 准备服务器
- Ubuntu 20.04+
- Node.js 18+
- PostgreSQL 14+
- Nginx（可选）

#### 2. 部署脚本
```bash
# 克隆代码
git clone https://github.com/your-username/your-repo.git
cd your-repo

# 安装依赖
pnpm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件

# 初始化数据库
npx drizzle-kit push:pg

# 构建
pnpm build

# 启动
pnpm start

# 使用 PM2 管理进程
pnpm add -g pm2
pm2 start npm --name "ai-center" -- start
pm2 save
pm2 startup
```

#### 3. 配置 Nginx（可选）
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 🔧 环境变量配置

### 必需环境变量
```bash
# 数据库
DATABASE_URL=postgresql://user:password@host:5432/dbname

# AWS S3（对象存储）
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name

# 应用配置
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### 可选环境变量
```bash
# AI 服务配置（如果需要自定义）
# coze-coding-dev-sdk 会自动处理大部分配置

# 邮件服务（如果需要）
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASSWORD=your-password
```

---

## 📊 数据库初始化

### 1. 创建数据库
```sql
CREATE DATABASE ai_center;
```

### 2. 运行迁移
```bash
npx drizzle-kit push:pg
```

### 3. 初始化会员计划（可选）
```bash
# 创建默认会员计划
# 可以通过 API 或直接在数据库中插入
```

---

## 🚀 快速开始（本地开发）

### 1. 克隆项目
```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

### 2. 安装依赖
```bash
pnpm install
```

### 3. 配置环境变量
```bash
cp .env.example .env
# 编辑 .env 文件
```

### 4. 初始化数据库
```bash
npx drizzle-kit push:pg
```

### 5. 启动开发服务器
```bash
pnpm dev
```

访问：http://localhost:5000

---

## 📦 生产构建

### 1. 构建
```bash
pnpm build
```

### 2. 启动
```bash
pnpm start
```

### 3. 使用 PM2（推荐）
```bash
pnpm add -g pm2
pm2 start npm --name "ai-center" -- start
pm2 save
pm2 startup
```

---

## 🔍 常见问题

### Q: 为什么不能部署到 GitHub Pages？
A: GitHub Pages 只支持静态网站，而这个项目需要：
- Next.js API Routes（后端）
- PostgreSQL 数据库
- AI 服务集成
- 文件上传功能

### Q: 哪个部署方案最好？
A: **Vercel** 是最佳选择，因为：
- Next.js 官方推荐
- 零配置部署
- 免费额度充足
- 内置 PostgreSQL 支持
- 全球 CDN 加速

### Q: 需要多少钱？
A: 
- Vercel 免费版：$0/月（足够个人使用）
- Vercel Pro：$20/月（适合商业项目）
- 服务器：$5-10/月（如 DigitalOcean）

### Q: 数据库怎么处理？
A: 推荐使用 Vercel Neon（免费），或者：
- Supabase（免费额度）
- Railway（免费额度）
- 自己的 PostgreSQL 服务器

---

## 📝 开发规范

### 提交代码
```bash
git add .
git commit -m "feat: 添加新功能"
git push
```

### 代码检查
```bash
pnpm lint
pnpm ts-check
```

### 构建测试
```bash
pnpm build
```

---

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

---

## 📄 许可证

MIT License

---

## 💡 建议

### 对于个人项目
- ✅ 使用 **Vercel** + **Neon**（免费）
- 足够满足大部分需求

### 对于商业项目
- ✅ 使用 Vercel Pro + Neon Pro
- 或者使用自己的服务器 + PostgreSQL

### 对于演示/展示
- ⚠️ 可以创建纯静态版本（移除所有后端功能）
- 只保留 UI 界面，使用 Mock 数据

---

## 📞 支持

如有问题，请：
1. 查看本文档
2. 查看项目 Issues
3. 提交新的 Issue

---

**最后更新**: 2026-02-08
