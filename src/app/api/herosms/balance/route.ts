import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth/session";
import { fetchHeroSmsBalance } from "@/lib/herosms";

type RequestBody = {
  apiKey?: string;
};

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unauthorized",
      },
      { status: 401 },
    );
  }

  try {
    const body = (await request.json()) as RequestBody;
    const apiKey = body.apiKey?.trim() || undefined;
    const result = await fetchHeroSmsBalance(apiKey);

    return NextResponse.json({
      ok: true,
      ...result,
      usedFallbackEnvKey: !apiKey,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
