import { createHmac, timingSafeEqual, createHash } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "prakash_admin_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 8;

function getAdminConfig() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;

  if (
    !username ||
    !password ||
    password.length < 16 ||
    !sessionSecret ||
    sessionSecret.length < 32
  ) {
    return null;
  }

  return { username, password, sessionSecret };
}

function constantTimeEqual(left: string, right: string) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function isAdminConfigured() {
  return getAdminConfig() !== null;
}

export function verifyAdminCredentials(username: string, password: string) {
  const config = getAdminConfig();
  if (!config) return false;

  const usernameMatches = constantTimeEqual(username, config.username);
  const passwordMatches = constantTimeEqual(password, config.password);
  return usernameMatches && passwordMatches;
}

export function createAdminSession() {
  const config = getAdminConfig();
  if (!config) {
    throw new Error("Admin authentication is not configured.");
  }

  const payload = Buffer.from(
    JSON.stringify({ sub: "admin", exp: Date.now() + SESSION_DURATION_SECONDS * 1000 }),
  ).toString("base64url");
  const signature = createHmac("sha256", config.sessionSecret)
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export function isValidAdminSession(token: string | undefined) {
  const config = getAdminConfig();
  if (!config || !token) return false;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return false;

  const expectedSignature = createHmac("sha256", config.sessionSecret)
    .update(payload)
    .digest();
  let actualSignature: Buffer;

  try {
    actualSignature = Buffer.from(signature, "base64url");
  } catch {
    return false;
  }

  if (
    actualSignature.length !== expectedSignature.length ||
    !timingSafeEqual(actualSignature, expectedSignature)
  ) {
    return false;
  }

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { sub?: string; exp?: number };
    return session.sub === "admin" && typeof session.exp === "number" && session.exp > Date.now();
  } catch {
    return false;
  }
}

export const adminSessionCookieOptions = {
  httpOnly: true,
  sameSite: "strict" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_DURATION_SECONDS,
};
