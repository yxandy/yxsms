# HeroSMS Test Console

最小可运行的 HeroSMS 测试后台，技术栈为：

- Next.js 16 + React 19 + TypeScript
- App Router (`src/app`)
- Tailwind CSS v4
- Next.js Route Handlers
- Supabase 服务端客户端
- 自建管理员登录与 Cookie 会话
- `node:test`
- 面向 Vercel 部署

## 本地启动

1. 安装依赖

```bash
npm install
```

2. 复制环境变量模板

```bash
cp .env.example .env.local
```

3. 生成管理员密码哈希

```bash
node scripts/generate-password-hash.mjs 你的密码
```

4. 将输出填入 `.env.local` 的 `ADMIN_PASSWORD_HASH`

5. 启动开发服务器

```bash
npm run dev
```

## 当前已实现

- `/` 首页
- `/admin/login` 管理员登录
- `/admin` 受保护后台
- `POST /api/herosms/balance` 服务端调用 HeroSMS `getBalance`

## Supabase

数据库结构文件位于：

- `supabase/schema.sql`
- `supabase/migrations/20260516_000001_init.sql`

当前先放了一个最小审计表示例，后面可以继续扩展为号码购买、请求日志、管理员操作记录等。
