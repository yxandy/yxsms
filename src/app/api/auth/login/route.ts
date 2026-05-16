import { NextResponse } from "next/server";
import { createAdminSession } from "@/lib/auth/session";
import { verifyPassword } from "@/lib/auth/password";
import { getEnv } from "@/lib/env";

export async function POST(request: Request) {
  const formData = await request.formData();
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  const isValid =
    username === getEnv("ADMIN_USERNAME") &&
    verifyPassword(password, getEnv("ADMIN_PASSWORD_HASH"));

  if (!isValid) {
    return NextResponse.redirect(
      new URL("/admin/login?error=invalid_credentials", request.url),
      { status: 303 },
    );
  }

  await createAdminSession();

  return NextResponse.redirect(new URL("/admin", request.url), { status: 303 });
}
