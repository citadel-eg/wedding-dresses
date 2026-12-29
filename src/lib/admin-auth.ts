import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "wd_admin_session";

function getAdminCredentials() {
  return {
    email: (process.env.ADMIN_EMAIL || "admin@weddingdresses.com")
      .trim()
      .toLowerCase(),
    password: process.env.ADMIN_PASSWORD || "Admin@2026",
  };
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "wd-admin-secret-change-in-production-2026"
  );
}

export function verifyAdminCredentials(
  email: string,
  password: string,
): boolean {
  const expected = getAdminCredentials();
  const normalizedEmail = email.trim().toLowerCase();

  const emailMatch =
    normalizedEmail.length === expected.email.length &&
    crypto.timingSafeEqual(
      Buffer.from(normalizedEmail),
      Buffer.from(expected.email),
    );

  const passwordMatch =
    password.length === expected.password.length &&
    crypto.timingSafeEqual(
      Buffer.from(password),
      Buffer.from(expected.password),
    );

  return emailMatch && passwordMatch;
}

export function createAdminSessionToken(email: string): string {
  const payload = `${email.trim().toLowerCase()}|${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}|${sig}`).toString("base64url");
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split("|");
    if (parts.length !== 3) return false;
    const [email, issuedAtStr, sig] = parts;
    const expectedPayload = `${email}|${issuedAtStr}`;
    const expectedSig = crypto
      .createHmac("sha256", getSessionSecret())
      .update(expectedPayload)
      .digest("hex");

    if (sig.length !== expectedSig.length) return false;
    const sigValid = crypto.timingSafeEqual(
      Buffer.from(sig),
      Buffer.from(expectedSig),
    );
    if (!sigValid) return false;

    const issuedAt = Number(issuedAtStr);
    const maxAgeMs = 7 * 24 * 60 * 60 * 1000; // 7 days
    if (!Number.isFinite(issuedAt) || Date.now() - issuedAt > maxAgeMs) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
