"use client";

import { useState, useTransition } from "react";

type BalanceResponse = {
  ok: boolean;
  endpoint?: string;
  action?: string;
  raw?: string;
  usedFallbackEnvKey?: boolean;
  error?: string;
};

export function BalanceTestForm() {
  const [apiKey, setApiKey] = useState("");
  const [result, setResult] = useState<BalanceResponse | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <section className="rounded-[1.75rem] border border-border bg-panel p-6 shadow-[0_18px_48px_rgba(23,33,38,0.07)]">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
          HeroSMS API Test
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">测试 `getBalance`</h2>
        <p className="text-sm leading-7 text-muted">
          这是最小联通测试。你可以临时粘贴 API Key，或者把 `HERO_SMS_API_KEY`
          配到环境变量后直接点击测试。
        </p>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();

          startTransition(async () => {
            setResult(null);

            const response = await fetch("/api/herosms/balance", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                apiKey: apiKey.trim() || undefined,
              }),
            });

            const data = (await response.json()) as BalanceResponse;
            setResult(data);
          });
        }}
      >
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">
            API Key
          </span>
          <input
            type="password"
            value={apiKey}
            onChange={(event) => setApiKey(event.target.value)}
            placeholder="可留空，改用环境变量 HERO_SMS_API_KEY"
            className="w-full rounded-2xl border border-border bg-panel-strong px-4 py-3 text-sm outline-none transition focus:border-accent"
          />
        </label>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "测试中..." : "请求余额"}
        </button>
      </form>

      <div className="mt-6 rounded-2xl border border-border bg-[#101316] px-4 py-4 text-sm text-[#f7f4ee]">
        <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono">
          {JSON.stringify(
            result ?? {
              ok: true,
              hint: "提交后这里会显示接口响应。",
            },
            null,
            2,
          )}
        </pre>
      </div>
    </section>
  );
}
