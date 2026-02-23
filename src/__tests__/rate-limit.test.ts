import { describe, it, expect, vi } from "vitest";
import { createRateLimiter } from "../lib/rate-limit";

describe("rate-limit", () => {
  it("should allow requests under the limit", () => {
    const check = createRateLimiter({ windowMs: 60_000, maxRequests: 3 });

    expect(check("user-1").allowed).toBe(true);
    expect(check("user-1").allowed).toBe(true);
    expect(check("user-1").allowed).toBe(true);
  });

  it("should block requests over the limit", () => {
    const check = createRateLimiter({ windowMs: 60_000, maxRequests: 2 });

    expect(check("user-1").allowed).toBe(true);
    expect(check("user-1").allowed).toBe(true);
    expect(check("user-1").allowed).toBe(false);
  });

  it("should track remaining requests", () => {
    const check = createRateLimiter({ windowMs: 60_000, maxRequests: 3 });

    expect(check("user-1").remaining).toBe(2);
    expect(check("user-1").remaining).toBe(1);
    expect(check("user-1").remaining).toBe(0);
  });

  it("should track different keys independently", () => {
    const check = createRateLimiter({ windowMs: 60_000, maxRequests: 1 });

    expect(check("user-1").allowed).toBe(true);
    expect(check("user-1").allowed).toBe(false);
    // Different key should still be allowed
    expect(check("user-2").allowed).toBe(true);
  });

  it("should reset after the window expires", () => {
    const check = createRateLimiter({ windowMs: 1_000, maxRequests: 1 });

    expect(check("user-1").allowed).toBe(true);
    expect(check("user-1").allowed).toBe(false);

    // Advance time past the window
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 2_000);

    expect(check("user-1").allowed).toBe(true);

    vi.restoreAllMocks();
  });

  it("should return resetAt timestamp", () => {
    const check = createRateLimiter({ windowMs: 60_000, maxRequests: 3 });
    const result = check("user-1");
    expect(result.resetAt).toBeGreaterThan(Date.now());
  });
});
