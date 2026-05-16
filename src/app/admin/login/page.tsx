import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth/session";

type SearchParams = Promise<{
  error?: string;
}>;

export default async function AdminLoginPage(props: {
  searchParams: SearchParams;
}) {
  if (await isAdminAuthenticated()) {
    redirect("/admin");
  }

  const searchParams = await props.searchParams;
  const hasError = searchParams.error === "invalid_credentials";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-16 md:px-10">
      <section className="grid w-full gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-border bg-panel p-8 md:p-10">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
            Admin Access
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            登录后台测试 HeroSMS
          </h1>
          <p className="mt-4 text-sm leading-7 text-muted">
            当前使用自建管理员登录：用户名 + 密码，密码通过 scrypt 哈希校验，登录成功后写入签名 Cookie 会话。
          </p>
          <div className="mt-8 text-sm text-muted">
            <Link href="/" className="font-medium text-foreground hover:text-accent">
              返回首页
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-border bg-panel-strong p-8 shadow-[0_18px_48px_rgba(23,33,38,0.07)] md:p-10">
          <form action="/api/auth/login" method="POST" className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium">用户名</span>
              <input
                name="username"
                type="text"
                required
                className="w-full rounded-2xl border border-border bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-accent dark:bg-white/5"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">密码</span>
              <input
                name="password"
                type="password"
                required
                className="w-full rounded-2xl border border-border bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-accent dark:bg-white/5"
              />
            </label>

            {hasError ? (
              <p className="rounded-2xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                用户名或密码不正确。
              </p>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong"
            >
              登录
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
