# 📚 快速参考

## 常用命令

### 开发
```bash
pnpm dev          # 启动开发服务器
pnpm build        # 构建项目
pnpm start        # 启动生产服务器
pnpm ts-check     # TypeScript 类型检查
```

### 数据库
```bash
pnpm db:push      # 推送数据库变更
pnpm db:studio    # 打开 Drizzle Studio
pnpm db:init      # 初始化数据库数据
```

### 依赖
```bash
pnpm install      # 安装依赖
pnpm add <pkg>    # 添加依赖
pnpm remove <pkg> # 移除依赖
```

## 环境变量

### 必须配置
```bash
DATABASE_URL=postgresql://user:password@host:5432/dbname
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket
NEXT_PUBLIC_APP_URL=http://localhost:5000
```

### 可选配置
```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASSWORD=your-password
```

## API 接口

### 认证
- `POST /api/auth/send-code` - 发送验证码
- `POST /api/auth/login` - 登录

### 生成
- `POST /api/generate-image` - 图片生成
- `POST /api/generate-document` - 文档生成
- `POST /api/generate-video` - 视频生成
- `POST /api/generate-music` - 音乐生成
- `POST /api/generate-miniprogram` - 小程序生成
- `POST /api/doctor-diagnosis` - AI 医生诊断
- `POST /api/generate-3d` - 3D 模型生成

### 用户
- `GET /api/user/me` - 获取用户信息
- `GET /api/user/quota` - 获取配额
- `GET /api/history` - 历史记录
- `GET /api/history/stats` - 历史统计

### 会员
- `GET /api/membership/plans` - 获取会员计划
- `POST /api/membership/subscribe` - 订阅会员

### 订单
- `POST /api/orders/create` - 创建订单
- `POST /api/orders/simulate-pay` - 模拟支付
- `GET /api/orders/check` - 检查订单

### 健康
- `GET /api/health-records` - 健康记录
- `GET /api/health-profile` - 健康档案

### 存储
- `POST /api/upload` - 文件上传
- `POST /api/storage/presigned-url` - 预签名 URL

## 数据库表

### 核心表
- `users` - 用户
- `usage_records` - 使用记录
- `user_memberships` - 用户会员
- `membership_plans` - 会员计划
- `payment_orders` - 支付订单

### 验证码
- `phone_verification_codes` - 手机验证码
- `email_verification_codes` - 邮箱验证码

### 健康
- `health_records` - 健康记录
- `user_profiles` - 用户档案

## 会员类型

| 类型 | 名称 | 价格 | 配额 |
|------|------|------|------|
| free | 普通会员 | ¥0 | 10次/天 |
| premium | 高级会员 | ¥9.9 | 200次/天 |
| pro | 专业会员 | ¥49 | 1000次/天 |
| lifetime | 终身会员 | ¥299 | 无限 |

## 生成类型

| 类型 | API | 特点 |
|------|-----|------|
| image | 图片 | 2K/4K，支持参考图 |
| document | 文档 | 流式输出 |
| video | 视频 | 5-15秒，支持首尾帧 |
| music | 音乐 | TTS 技术 |
| miniprogram | 小程序 | 流式输出 |
| doctor | AI 医生 | 中西医双视角 |
| 3d | 3D 模型 | 多视角，支持下载 |

## 错误代码

| 代码 | 说明 |
|------|------|
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 429 | 配额超限 |
| 500 | 服务器错误 |

## 常见问题

### 登录失败
1. 检查验证码是否正确
2. 检查网络连接
3. 查看浏览器控制台错误

### 生成失败
1. 检查配额是否充足
2. 检查描述是否有效
3. 查看服务器日志

### 上传失败
1. 检查 S3 配置
2. 检查文件大小限制
3. 检查网络连接

### 数据库错误
1. 检查数据库连接
2. 运行 `pnpm db:push`
3. 检查环境变量

## 开发技巧

### 1. 快速重启
```bash
# Ctrl+C 停止服务
pnpm dev
```

### 2. 查看日志
```bash
# 查看应用日志
tail -f /app/work/logs/bypass/app.log

# 查看开发日志
tail -f /app/work/logs/bypass/dev.log
```

### 3. 清理缓存
```bash
rm -rf .next
rm -rf node_modules/.cache
pnpm install
```

### 4. 重置数据库
```bash
# 警告：会删除所有数据！
psql $DATABASE_URL -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"
pnpm db:push
pnpm db:init
```

### 5. 测试 API
```bash
# 登录
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"13800138000","code":"123456"}'

# 生成图片
curl -X POST http://localhost:5000/api/generate-image \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"prompt":"a beautiful sunset"}'
```

## 浏览器快捷键

| 快捷键 | 功能 |
|--------|------|
| F12 | 打开开发者工具 |
| Ctrl+R | 刷新页面 |
| Ctrl+Shift+R | 强制刷新 |
| Ctrl+Shift+I | 打开控制台 |

## VS Code 快捷键

| 快捷键 | 功能 |
|--------|------|
| Ctrl+P | 快速打开文件 |
| Ctrl+Shift+F | 全局搜索 |
| Ctrl+` | 打开终端 |
| Ctrl+G | 跳转到行 |

## 有用的链接

- [Next.js 文档](https://nextjs.org/docs)
- [Drizzle ORM](https://orm.drizzle.team)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [React 文档](https://react.dev)

## 项目结构速查

```
src/
├── app/
│   ├── api/           # API 路由
│   ├── page.tsx       # 首页
│   └── layout.tsx     # 布局
├── components/
│   └── ui/            # UI 组件
├── lib/
│   └── translations.ts # 多语言
└── storage/
    └── database/      # 数据库
```

## 文档导航

- **README.md** - 项目概述
- **QUICK_START.md** - 快速开始
- **DEPLOYMENT.md** - 部署指南
- **CONTRIBUTING.md** - 贡献指南
- **CHANGELOG.md** - 更新日志
- **PROJECT.md** - 项目信息
- **CHECKLIST.md** - 检查清单
- **REFERENCE.md** - 本文档

---

**更新日期**: 2026-02-08
