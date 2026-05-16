import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getEnv } from "@/lib/env";

const SESSION_COOKIE_NAME = "herosms_admin_session";
const SESSION_VALUE = "admin";

function signSessionValue(value: string) {
  return createHmac("sha256", getEnv("SESSION_SECRET")).update(value).digest("hex");
}

function serializeSession(value: string) {
  return `${value}.${signSessionValue(value)}`;
}

function isValidSessionToken(token: string | undefined) {
  if (!token) {
    return false;
  }

  const [value, signature] = token.split(".");

  if (!value || !signature) {
    return false;
  }

  const expected = signSessionValue(value);

  return timingSafeEqual(Buffer.from(signature), Buffer.from(expected)) && value === SESSION_VALUE;
}

export async function createAdminSession() {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, serializeSession(SESSION_VALUE), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();

  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();

  return isValidSessionToken(cookieStore.get(SESSION_COOKIE_NAME)?.value);
}

export async function requireAdminSession() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }
}
