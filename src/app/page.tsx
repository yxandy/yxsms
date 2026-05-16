import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-16 md:px-10">
      <section className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
        <div className="rounded-[2rem] border border-border bg-panel p-8 shadow-[0_30px_80px_rgba(23,33,38,0.08)] backdrop-blur md:p-12">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-accent">
            HeroSMS Test Console
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
            先把最小测试链路跑通，再接真实业务。
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted md:text-lg">
            这个项目已经按你指定的技术栈起好骨架，管理员登录后即可在后台测试
            HeroSMS 的 API 连通性。第一步默认验证 `getBalance`，最适合确认密钥是否可用。
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/admin"
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong"
            >
              打开管理后台
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex items-center justify-center rounded-full border border-border bg-panel-strong px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
            >
              管理员登录
            </Link>
          </div>
        </div>

        <aside className="rounded-[2rem] border border-border bg-panel-strong p-8 shadow-[0_18px_48px_rgba(23,33,38,0.08)]">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            当前内置能力
          </p>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-foreground/90">
            <li>Next.js 16 + React 19 + TypeScript + App Router</li>
            <li>Tailwind CSS v4 全局主题变量</li>
            <li>管理员登录骨架与 Cookie 会话</li>
            <li>HeroSMS `getBalance` 测试接口</li>
            <li>Supabase 服务端客户端与 SQL 迁移目录</li>
            <li>Node 内置 `node:test` 示例</li>
          </ul>
        </aside>
      </section>
    </main>
  );
}
