import { timingSafeEqual } from "node:crypto";

/** Constant-time compare of a given secret with the expected one; false when the expected one is not set. */
export function secretMatches(given: string | null | undefined, expected: string | undefined): boolean {
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** "Bearer xyz" header, a custom header, or ?token= (for cameras that cannot set headers). */
export function requestSecret(req: Request, header: string): string | null {
  const auth = req.headers.get("authorization");
  if (auth?.toLowerCase().startsWith("bearer ")) return auth.slice(7).trim();
  return req.headers.get(header) ?? new URL(req.url).searchParams.get("token");
}

/**
 * Very small per-instance rate limit (best effort on serverless): max `limit` calls per `windowMs` per key.
 * Stops casual guessing of plate + phone pairs from one IP.
 */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit = 10, windowMs = 60_000): boolean {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > limit;
}

export const clientIp = (req: Request) =>
  req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
