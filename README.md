# 🎨 AI 创意生成中心

> 一站式智能生成平台：图片、文档、视频、音乐、小程序、AI医生、3D模型，只需输入你的想法

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791)](https://www.postgresql.org/)

## ✨ 功能特性

### 🖼️ 图片生成
- AI 驱动的智能图片生成
- 支持多种风格（写实、动漫、3D、绘画等）
- 支持参考图片上传
- 每次生成 4 张图片
- 支持高分辨率输出（2K/4K）

### 📄 文档生成（流式）
- 智能文档写作
- 支持多种风格（正式、轻松、创意、技术、故事、营销）
- 支持多种场景（专业、游戏、Vlog、电影、动画等）
- 流式输出，实时预览

### 🎬 视频生成
- 文本生成视频
- 支持首帧/尾帧图片上传
- 逐帧动画生成
- 多种时长、比例、分辨率选择
- 多种风格（电影、艺术、写实、动漫等）

### 🎵 音乐生成
- AI 文本转音乐
- 多种音色选择
- 支持语速和音量调节
- 支持背景音乐
- 多种风格和场景预设

### 📱 小程序生成（流式）
- 智能小程序代码生成
- 支持多平台（微信、支付宝、QQ、小游戏）
- 流式输出，实时预览
- 支持参考图片

### 🏥 AI 医生诊断（流式）
- 模仿蚂蚁阿福的专业风格
- 支持西医和中医双重视角
- 支持患者照片上传
- 详细的患者信息采集
- 紧急程度评估
- 完整的健康档案管理
- 用药安全提示

### 🎮 3D 模型生成
- 多视角 3D 模型生成
- 支持参考图片
- 高级设置（面数、面类型、贴图、骨骼）
- 动作预览（待机、招手、行走、奔跑）
- 支持 OBJ/FBX 下载

### 👤 用户系统
- 手机号/邮箱验证码登录
- 多语言支持（中文/英文）
- 自动语言检测
- 健康档案管理
- 历史记录查看

### 💎 会员体系
- 普通会员：9.9元/月（200次/天）
- 高级会员：49元/月（1000次/天）
- 终身会员：299元（无限）
- 支付宝/微信支付

## 🚀 快速开始

### 环境要求
- Node.js 18+
- pnpm 8+
- PostgreSQL 14+

### 安装
```bash
# 克隆项目
git clone https://github.com/your-username/your-repo.git
cd your-repo

# 安装依赖
pnpm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件

# 初始化数据库
npx drizzle-kit push:pg

# 启动开发服务器
pnpm dev
```

访问 http://localhost:5000

## 📦 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript 5
- **UI**: React 19 + shadcn/ui + Radix UI
- **样式**: Tailwind CSS 4
- **数据库**: PostgreSQL + Drizzle ORM
- **AI 集成**: coze-coding-dev-sdk
- **包管理器**: pnpm
- **存储**: AWS S3

## 📁 项目结构

```
.
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   ├── auth/          # 认证相关
│   │   │   ├── generate-*/    # 生成功能
│   │   │   ├── user/          # 用户相关
│   │   │   ├── membership/    # 会员相关
│   │   │   ├── orders/        # 订单相关
│   │   │   ├── upload/        # 文件上传
│   │   │   ├── storage/       # 对象存储
│   │   │   ├── health-*/      # 健康档案
│   │   │   ├── doctor-*/      # AI医生
│   │   │   └── history/       # 历史记录
│   │   ├── page.tsx           # 首页
│   │   └── layout.tsx         # 布局
│   ├── components/
│   │   └── ui/                # shadcn/ui 组件
│   ├── lib/
│   │   └── translations.ts    # 多语言
│   └── storage/
│       └── database/          # 数据库相关
├── public/                    # 静态资源
├── scripts/                   # 构建脚本
├── .coze                      # Coze CLI 配置
├── package.json
├── tsconfig.json
└── DEPLOYMENT.md              # 部署指南
```

## 🌐 部署

**重要提示：本项目无法部署到 GitHub Pages**

原因：
- GitHub Pages 只支持静态网站
- 本项目需要后端 API、数据库、AI 服务等

**推荐部署方案：**

1. **Vercel**（强烈推荐）
   - Next.js 官方平台
   - 零配置部署
   - 免费额度充足
   - 详见 [DEPLOYMENT.md](DEPLOYMENT.md)

2. **Netlify**
   - 支持 Next.js
   - 免费额度

3. **自己的服务器**
   - 完全控制
   - 适合商业项目

详见 [DEPLOYMENT.md](DEPLOYMENT.md)

## 📚 文档导航

- **[最终总结](FINAL_SUMMARY.md)** ⭐ - 项目完成情况总览（推荐首先阅读）
- **[文档索引](DOCS_INDEX.md)** - 快速找到所需文档
- **[快速开始](QUICK_START.md)** - 5分钟快速上手
- **[部署指南](DEPLOYMENT.md)** - Vercel 部署教程
- **[API 参考](REFERENCE.md)** - API 接口文档
- **[项目信息](PROJECT.md)** - 详细项目信息
- **[项目总结](PROJECT_SUMMARY.md)** - 项目完成情况
- **[检查清单](CHECKLIST.md)** - 部署前检查
- **[贡献指南](CONTRIBUTING.md)** - 如何参与贡献
- **[更新日志](CHANGELOG.md)** - 版本历史

## 🔧 环境变量

```bash
# 数据库
DATABASE_URL=postgresql://user:password@host:5432/dbname

# AWS S3
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket

# 应用
NEXT_PUBLIC_APP_URL=http://localhost:5000
```

## 📊 数据库表

- `users` - 用户表
- `usage_records` - 使用记录
- `user_memberships` - 用户会员
- `membership_plans` - 会员计划
- `payment_orders` - 支付订单
- `phone_verification_codes` - 手机验证码
- `email_verification_codes` - 邮箱验证码
- `health_records` - 健康记录
- `user_profiles` - 用户健康档案

## 🎯 功能演示

### 登录流程
1. 输入手机号或邮箱
2. 获取验证码（开发环境直接返回）
3. 输入验证码登录
4. 开始使用

### 生成流程
1. 选择功能类型（图片/文档/视频等）
2. 输入描述或上传参考图片
3. 调整参数（可选）
4. 点击生成
5. 等待结果
6. 查看/下载/复制

### 历史记录
- 点击顶部刷新图标
- 查看所有生成记录
- 按类型筛选
- 删除不需要的记录

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 💬 支持

如有问题，请查看：
- [DEPLOYMENT.md](DEPLOYMENT.md) - 部署指南
- 提交 Issue
- 联系维护者

---

**开发团队**: Vibe Coding
**最后更新**: 2026-02-08
