import { getOptionalEnv } from "@/lib/env";

const HERO_SMS_STUB_URL = "https://hero-sms.com/stubs/handler_api.php";

export async function fetchHeroSmsBalance(apiKey?: string) {
  const resolvedApiKey = apiKey ?? getOptionalEnv("HERO_SMS_API_KEY");

  if (!resolvedApiKey) {
    throw new Error("Missing HERO_SMS_API_KEY");
  }

  const url = new URL(HERO_SMS_STUB_URL);
  url.searchParams.set("action", "getBalance");
  url.searchParams.set("api_key", resolvedApiKey);

  const response = await fetch(url, {
    cache: "no-store",
    headers: {
      Accept: "text/plain, application/json;q=0.9, */*;q=0.8",
    },
  });

  const body = await response.text();

  if (!response.ok) {
    throw new Error(`HeroSMS error ${response.status}: ${body}`);
  }

  return {
    endpoint: url.origin + url.pathname,
    action: "getBalance",
    raw: body,
  };
}
