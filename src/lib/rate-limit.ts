/**
 * Small fixed-window limiter held in module memory.
 *
 * On serverless this is per-instance rather than global, so treat it as a
 * speed bump against casual abuse — the real duplicate guard is the unique
 * index on the table. Swap in Upstash if the volume ever justifies it.
 */
type Entry = { count: number; resetAt: number };

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const buckets = new Map<string, Entry>();

export function rateLimit(key: string): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const entry = buckets.get(key);

  if (!entry || now > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, retryAfter: 0 };
  }

  entry.count += 1;

  if (entry.count > MAX_PER_WINDOW) {
    return { ok: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }

  return { ok: true, retryAfter: 0 };
}

/** Keeps the map from growing without bound on a long-lived instance. */
export function sweep() {
  const now = Date.now();
  for (const [key, entry] of buckets) {
    if (now > entry.resetAt) buckets.delete(key);
  }
}
