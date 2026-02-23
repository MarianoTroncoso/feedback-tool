import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  createVerification,
  verifyCode,
  _clearStore,
} from "../lib/verification";

describe("verification", () => {
  beforeEach(() => {
    _clearStore();
  });

  const questions = [{ t: "r" as const, x: "Communication?" }];

  it("should create a verification and return session + code", () => {
    const { session, code } = createVerification(
      "test@example.com",
      "Test",
      questions
    );
    expect(session).toHaveLength(32);
    expect(code).toMatch(/^\d{6}$/);
  });

  it("should verify a correct code", () => {
    const { session, code } = createVerification(
      "test@example.com",
      "Test",
      questions
    );
    const result = verifyCode(session, code);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.entry.email).toBe("test@example.com");
      expect(result.entry.name).toBe("Test");
      expect(result.entry.questions).toEqual(questions);
    }
  });

  it("should reject a wrong code", () => {
    const { session } = createVerification(
      "test@example.com",
      "Test",
      questions
    );
    const result = verifyCode(session, "000000");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.reason).toBe("wrong-code");
    }
  });

  it("should reject a nonexistent session", () => {
    const result = verifyCode("nonexistent-session-id-padding!", "123456");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.reason).toBe("not-found");
    }
  });

  it("should reject after max attempts (5)", () => {
    const { session } = createVerification(
      "test@example.com",
      "Test",
      questions
    );

    // Use up all 5 attempts
    for (let i = 0; i < 5; i++) {
      verifyCode(session, "000000");
    }

    // 6th attempt should fail with too-many-attempts
    const result = verifyCode(session, "000000");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.reason).toBe("too-many-attempts");
    }
  });

  it("should reject an expired code", () => {
    const { session, code } = createVerification(
      "test@example.com",
      "Test",
      questions
    );

    // Advance time past TTL (10 minutes)
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 11 * 60 * 1000);

    const result = verifyCode(session, code);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.reason).toBe("expired");
    }

    vi.restoreAllMocks();
  });

  it("should consume the entry after successful verification", () => {
    const { session, code } = createVerification(
      "test@example.com",
      "Test",
      questions
    );

    // First verify succeeds
    expect(verifyCode(session, code).success).toBe(true);

    // Second verify fails (entry consumed)
    const result = verifyCode(session, code);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.reason).toBe("not-found");
    }
  });
});
