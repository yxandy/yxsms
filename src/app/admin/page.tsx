import { BalanceTestForm } from "@/components/balance-test-form";
import { LogoutButton } from "@/components/logout-button";
import { requireAdminSession } from "@/lib/auth/session";
import { getMissingRequiredEnv } from "@/lib/env";

export default async function AdminPage() {
  await requireAdminSession();

  const missingEnv = getMissingRequiredEnv();

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-10 md:px-10">
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-border bg-panel p-8 shadow-[0_18px_48px_rgba(23,33,38,0.07)] md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
              Protected Admin Area
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              HeroSMS 最小测试后台
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
              这里先只做最小链路验证：管理员登录成功后，通过服务端 Route Handler 请求 HeroSMS 的余额接口。
            </p>
          </div>
          <LogoutButton />
        </header>

        {missingEnv.length > 0 ? (
          <section className="rounded-[1.75rem] border border-danger/30 bg-danger/10 p-6 text-sm leading-7 text-danger">
            <p className="font-semibold">还有环境变量未配置：</p>
            <p>{missingEnv.join(", ")}</p>
          </section>
        ) : null}

        <BalanceTestForm />
      </div>
    </main>
  );
}
