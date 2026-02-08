# 📁 项目文件树

```
ai-creative-hub/
│
├── 📄 核心文档
│   ├── README.md                 # 项目概述（英文）
│   ├── README_zh.md              # 项目概述（中文）
│   ├── QUICK_START.md            # 快速开始指南
│   ├── DEPLOYMENT.md             # 部署指南
│   ├── CONTRIBUTING.md           # 贡献指南
│   ├── CHANGELOG.md              # 更新日志
│   ├── PROJECT.md                # 项目信息
│   ├── PROJECT_SUMMARY.md        # 项目总结
│   ├── CHECKLIST.md              # 检查清单
│   ├── REFERENCE.md              # 快速参考
│   ├── DOCS_INDEX.md             # 文档索引
│   ├── PROJECT_STATUS.md         # 项目状态
│   ├── LICENSE                   # MIT 许可证
│   └── .env.example              # 环境变量模板
│
├── 🔧 配置文件
│   ├── .coze                     # Coze CLI 配置
│   ├── .gitignore                # Git 忽略文件
│   ├── drizzle.config.ts         # Drizzle ORM 配置
│   ├── next.config.ts            # Next.js 配置
│   ├── package.json              # 项目依赖
│   ├── pnpm-lock.yaml            # pnpm 锁文件
│   ├── tailwind.config.ts        # Tailwind CSS 配置
│   ├── tsconfig.json             # TypeScript 配置
│   └── vercel.json               # Vercel 配置
│
├── 📂 src/
│   │
│   ├── 🎨 组件
│   │   └── components/
│   │       ├── ui/               # shadcn/ui 组件
│   │       │   ├── accordion.tsx
│   │       │   ├── alert-dialog.tsx
│   │       │   ├── avatar.tsx
│   │       │   ├── badge.tsx
│   │       │   ├── button.tsx
│   │       │   ├── card.tsx
│   │       │   ├── dialog.tsx
│   │       │   ├── dropdown-menu.tsx
│   │       │   ├── input.tsx
│   │       │   ├── label.tsx
│   │       │   ├── select.tsx
│   │       │   ├── slider.tsx
│   │       │   ├── switch.tsx
│   │       │   ├── tabs.tsx
│   │       │   ├── textarea.tsx
│   │       │   └── ...
│   │       │
│   │       └── 功能组件
│   │           ├── FeatureTabs.tsx       # 功能选项卡
│   │           ├── ImageGeneration.tsx   # 图片生成
│   │           ├── DocumentGeneration.tsx # 文档生成
│   │           ├── VideoGeneration.tsx   # 视频生成
│   │           ├── MusicGeneration.tsx   # 音乐生成
│   │           ├── MiniprogramGeneration.tsx # 小程序生成
│   │           ├── DoctorDiagnosis.tsx   # AI 医生
│   │           ├── ThreeDGeneration.tsx  # 3D 模型
│   │           ├── HistoryDialog.tsx     # 历史记录
│   │           ├── MembershipDialog.tsx  # 会员升级
│   │           └── ...
│   │
│   ├── 🌐 页面
│   │   └── app/
│   │       ├── api/              # API 路由
│   │       │   ├── auth/
│   │       │   │   ├── send-code/route.ts
│   │       │   │   └── login/route.ts
│   │       │   ├── generate-*
│   │       │   │   ├── image/route.ts
│   │       │   │   ├── document/route.ts
│   │       │   │   ├── video/route.ts
│   │       │   │   ├── music/route.ts
│   │       │   │   ├── miniprogram/route.ts
│   │       │   │   ├── 3d/route.ts
│   │       │   │   └── download/route.ts
│   │       │   ├── doctor-diagnosis/route.ts
│   │       │   ├── user/
│   │       │   │   ├── me/route.ts
│   │       │   │   └── quota/route.ts
│   │       │   ├── membership/
│   │       │   │   ├── plans/route.ts
│   │       │   │   └── subscribe/route.ts
│   │       │   ├── orders/
│   │       │   │   ├── create/route.ts
│   │       │   │   ├── simulate-pay/route.ts
│   │       │   │   └── check/route.ts
│   │       │   ├── health-records/route.ts
│   │       │   ├── health-profile/route.ts
│   │       │   ├── history/
│   │       │   │   ├── route.ts
│   │       │   │   ├── [id]/route.ts
│   │       │   │   └── stats/route.ts
│   │       │   ├── upload/route.ts
│   │       │   └── storage/
│   │       │       └── presigned-url/route.ts
│   │       │
│   │       ├── layout.tsx        # 根布局
│   │       ├── page.tsx          # 首页
│   │       └── globals.css       # 全局样式
│   │
│   ├── 💾 数据库
│   │   └── storage/
│   │       └── database/
│   │           ├── shared/
│   │           │   ├── schema.ts # 数据库表定义
│   │           │   └── relations.ts # 表关系
│   │           ├── quotaManager.ts    # 配额管理
│   │           ├── userManager.ts     # 用户管理
│   │           ├── membershipManager.ts # 会员管理
│   │           └── historyManager.ts  # 历史记录管理
│   │
│   ├── 🔧 工具
│   │   └── lib/
│   │       ├── translations.ts   # 多语言
│   │       └── utils.ts          # 工具函数
│   │
│   └── 📦 类型
│       └── types/
│           └── index.ts          # TypeScript 类型定义
│
├── 📂 scripts/
│   ├── build.sh                  # 构建脚本
│   ├── dev.sh                    # 开发脚本
│   ├── start.sh                  # 启动脚本
│   ├── init-db.ts                # 数据库初始化
│   └── deploy-vercel.sh          # Vercel 部署
│
├── 📂 public/
│   ├── assets/                   # 静态资源
│   │   ├── images/               # 图片
│   │   └── ...
│   └── icons/                    # 图标
│
├── 📂 drizzle/                   # Drizzle 生成的文件
│   └── ...
│
├── 📂 .next/                     # Next.js 构建输出（自动生成）
├── 📂 node_modules/              # 依赖包（自动生成）
│
└── 📄 其他文件
    ├── next-env.d.ts             # Next.js 类型定义
    ├── postcss.config.mjs        # PostCSS 配置
    └── ...
```

## 📊 文件统计

### 核心文件
- **文档文件**: 12 个
- **配置文件**: 9 个
- **脚本文件**: 5 个
- **API 路由**: 28 个
- **数据库表**: 9 个
- **UI 组件**: 20+ 个

### 目录结构
- `src/app/` - Next.js 页面和 API
- `src/components/` - React 组件
- `src/storage/database/` - 数据库相关
- `src/lib/` - 工具函数
- `scripts/` - 构建和部署脚本
- `public/` - 静态资源

## 🎯 快速定位

### 查找功能
- **图片生成**: `src/app/api/generate-image/route.ts`
- **文档生成**: `src/app/api/generate-document/route.ts`
- **视频生成**: `src/app/api/generate-video/route.ts`
- **音乐生成**: `src/app/api/generate-music/route.ts`
- **小程序生成**: `src/app/api/generate-miniprogram/route.ts`
- **AI 医生**: `src/app/api/doctor-diagnosis/route.ts`
- **3D 模型**: `src/app/api/generate-3d/route.ts`

### 查找管理
- **配额管理**: `src/storage/database/quotaManager.ts`
- **用户管理**: `src/storage/database/userManager.ts`
- **会员管理**: `src/storage/database/membershipManager.ts`
- **历史记录**: `src/storage/database/historyManager.ts`

### 查找配置
- **环境变量**: `.env.example`
- **数据库**: `drizzle.config.ts`
- **部署**: `vercel.json`
- **Next.js**: `next.config.ts`

### 查找文档
- **快速开始**: `QUICK_START.md`
- **部署指南**: `DEPLOYMENT.md`
- **API 参考**: `REFERENCE.md`
- **文档索引**: `DOCS_INDEX.md`

---

**最后更新**: 2026-02-08
