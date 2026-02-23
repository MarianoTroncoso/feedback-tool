interface RateLimitEntry {
  count: number;
  resetAt: number;
}

/**
 * Simple fixed-window rate limiter using an in-memory Map.
 *
 * Built from scratch as a learning exercise — no external Redis needed.
 * Same serverless caveat as the verification store: works well for warm
 * instances. Each cold start resets the counts.
 */
export function createRateLimiter(opts: {
  windowMs: number;
  maxRequests: number;
}) {
  const store = new Map<string, RateLimitEntry>();

  return function check(key: string): {
    allowed: boolean;
    remaining: number;
    resetAt: number;
  } {
    const now = Date.now();
    const entry = store.get(key);

    // New window or expired window
    if (!entry || now > entry.resetAt) {
      store.set(key, { count: 1, resetAt: now + opts.windowMs });
      return {
        allowed: true,
        remaining: opts.maxRequests - 1,
        resetAt: now + opts.windowMs,
      };
    }

    // Window active, check limit
    if (entry.count >= opts.maxRequests) {
      return { allowed: false, remaining: 0, resetAt: entry.resetAt };
    }

    entry.count += 1;
    return {
      allowed: true,
      remaining: opts.maxRequests - entry.count,
      resetAt: entry.resetAt,
    };
  };
}
