import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  adminSessionCookieOptions,
  createAdminSession,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase-admin";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
  }

  if (!isAdminConfigured() || !isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Admin login or persistent storage is not configured on the server yet." },
      { status: 503 },
    );
  }

  const sessionSecret = process.env.ADMIN_SESSION_SECRET;
  if (!sessionSecret) {
    return NextResponse.json({ error: "Admin login is not configured." }, { status: 503 });
  }

  const clientAddress =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const rateLimitKey = createHmac("sha256", sessionSecret)
    .update(clientAddress)
    .digest("hex");

  try {
    const { data: allowed, error } = await getSupabaseAdminClient().rpc(
      "consume_admin_login_attempt",
      { p_ip_hash: rateLimitKey },
    );
    if (error) throw error;
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many sign-in attempts. Try again in 15 minutes." },
        { status: 429, headers: { "Retry-After": "900" } },
      );
    }
  } catch (error) {
    console.error("Could not enforce admin login rate limits:", error);
    return NextResponse.json(
      { error: "Admin login is temporarily unavailable." },
      { status: 503 },
    );
  }

  let credentials: { username?: unknown; password?: unknown } | null;
  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (
    typeof credentials !== "object" ||
    credentials === null ||
    typeof credentials.username !== "string" ||
    typeof credentials.password !== "string" ||
    credentials.username.length > 128 ||
    credentials.password.length > 1024
  ) {
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }

  if (!verifyAdminCredentials(credentials.username, credentials.password)) {
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }

  try {
    const { error } = await getSupabaseAdminClient().rpc(
      "clear_admin_login_attempts",
      { p_ip_hash: rateLimitKey },
    );
    if (error) throw error;
  } catch (error) {
    console.error("Could not clear admin login rate limits:", error);
    return NextResponse.json(
      { error: "Admin login is temporarily unavailable." },
      { status: 503 },
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    createAdminSession(),
    adminSessionCookieOptions,
  );
  return response;
}
