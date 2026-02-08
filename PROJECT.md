# 项目信息

## 基本信息

- **项目名称**: AI 创意生成中心
- **版本**: 1.0.0
- **开发团队**: Vibe Coding
- **许可证**: MIT
- **发布日期**: 2026-02-08

## 技术栈

### 前端
- Next.js 16 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui

### 后端
- Next.js API Routes
- PostgreSQL 16
- Drizzle ORM
- AWS S3

### AI 集成
- coze-coding-dev-sdk

## 功能模块

### 生成功能
1. 图片生成
2. 文档生成
3. 视频生成
4. 音乐生成
5. 小程序生成
6. AI 医生诊断
7. 3D 模型生成

### 用户系统
1. 用户认证
2. 多语言支持
3. 配额管理
4. 历史记录
5. 健康档案

### 商业化
1. 会员体系
2. 支付集成
3. 订单管理

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── page.tsx           # 首页
│   └── layout.tsx         # 布局
├── components/
│   └── ui/                # shadcn/ui 组件
├── lib/
│   └── translations.ts    # 多语言
└── storage/
    └── database/          # 数据库
```

## 数据库

- **数据库**: PostgreSQL
- **ORM**: Drizzle
- **表数量**: 9
- **关系**: 用户-会员-订单-记录

## API 接口

- **认证**: 2 个接口
- **生成**: 7 个接口
- **用户**: 3 个接口
- **会员**: 2 个接口
- **订单**: 2 个接口
- **健康**: 2 个接口
- **历史**: 3 个接口
- **存储**: 2 个接口

**总计**: 23 个 API 接口

## 依赖包

### 运行时依赖
- next: 16.1.1
- react: 19.2.3
- drizzle-orm: 0.45.1
- @aws-sdk/client-s3: 3.958.0
- coze-coding-dev-sdk: 0.7.15
- axios: 1.13.2

### 开发依赖
- typescript: 5
- tailwindcss: 4
- drizzle-kit: 0.31.8
- eslint: 9

## 部署要求

### 最低要求
- Node.js: 18+
- PostgreSQL: 14+
- 内存: 1GB+
- 存储: 10GB+

### 推荐配置
- Node.js: 20+
- PostgreSQL: 16+
- 内存: 2GB+
- 存储: 50GB+
- 带宽: 10Mbps+

## 性能指标

### 预期响应时间
- 登录: < 1s
- 验证码: < 1s
- 图片生成: 5-30s
- 文档生成: 10-60s
- 视频生成: 30-120s
- 音乐生成: 10-30s
- 小程序生成: 10-30s
- AI 医生: 20-60s
- 3D 模型: 60-300s

### 并发支持
- 同时在线: 100+
- 每秒请求: 50+
- 每日生成: 10000+

## 安全特性

- ✅ 环境变量隔离
- ✅ 数据库连接池
- ✅ CORS 配置
- ✅ 输入验证
- ✅ 错误处理
- ✅ 日志记录

## 支持的语言

- 🇨🇳 中文（简体）
- 🇺🇸 English
- 🇯🇵 日本語（计划中）
- 🇰🇷 한국어（计划中）

## 支持的浏览器

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 已知限制

- 当前为开发阶段，部分功能为模拟
- 支付功能为模拟，未集成真实支付
- AI 生成依赖第三方服务，可能不稳定
- 3D 模型生成耗时较长

## 后续计划

- [ ] v1.1.0: 真实支付集成
- [ ] v1.2.0: 更多 AI 模型支持
- [ ] v1.3.0: 批量生成功能
- [ ] v1.4.0: 用户作品展示
- [ ] v1.5.0: 社区分享功能
- [ ] v2.0.0: API 开放平台

## 联系方式

- Issues: [GitHub Issues](https://github.com/your-username/your-repo/issues)
- Email: support@example.com
- Website: https://example.com

## 致谢

感谢以下开源项目：
- Next.js
- React
- shadcn/ui
- Drizzle ORM
- coze-coding-dev-sdk

---

**最后更新**: 2026-02-08
