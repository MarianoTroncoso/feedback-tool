import { randomBytes } from "crypto";
import type { VerificationEntry, CompactQuestion } from "./types";

const CODE_LENGTH = 6;
const CODE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_ATTEMPTS = 5;

/**
 * In-memory store for verification codes.
 *
 * Codes are ephemeral (10-minute TTL) so an in-memory store is fine.
 * On Vercel serverless, the send-code and verify-code calls happen
 * within seconds, so the same warm instance handles both.
 *
 * Caveat: a cold start between send and verify loses the code.
 * Production fix: use Vercel KV or Upstash Redis.
 */
const store = new Map<string, VerificationEntry>();

/** Generate a cryptographically random 6-digit numeric code */
function generateCode(): string {
  // 3 bytes = 16M possibilities, mod 1M for 6 digits (minimal bias)
  const num = randomBytes(3).readUIntBE(0, 3) % 1_000_000;
  return num.toString().padStart(CODE_LENGTH, "0");
}

/** Generate an opaque session token (32 hex chars) */
function generateSession(): string {
  return randomBytes(16).toString("hex");
}

export function createVerification(
  email: string,
  name: string,
  questions: CompactQuestion[]
): { session: string; code: string } {
  const session = generateSession();
  const code = generateCode();

  store.set(session, {
    code,
    email,
    name,
    questions,
    attempts: 0,
    createdAt: Date.now(),
    expiresAt: Date.now() + CODE_TTL_MS,
  });

  return { session, code };
}

export type VerifyResult =
  | { success: true; entry: VerificationEntry }
  | {
      success: false;
      reason: "not-found" | "expired" | "wrong-code" | "too-many-attempts";
    };

export function verifyCode(session: string, code: string): VerifyResult {
  const entry = store.get(session);

  if (!entry) {
    return { success: false, reason: "not-found" };
  }

  if (Date.now() > entry.expiresAt) {
    store.delete(session);
    return { success: false, reason: "expired" };
  }

  if (entry.attempts >= MAX_ATTEMPTS) {
    store.delete(session);
    return { success: false, reason: "too-many-attempts" };
  }

  entry.attempts += 1;

  if (entry.code !== code) {
    return { success: false, reason: "wrong-code" };
  }

  // Consume the entry so it can't be reused
  store.delete(session);
  return { success: true, entry };
}

/** Remove expired entries. Exported for testing. */
export function cleanup(): void {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (now > entry.expiresAt) store.delete(key);
  }
}

/** Clear the entire store. Exported for testing only. */
export function _clearStore(): void {
  store.clear();
}
