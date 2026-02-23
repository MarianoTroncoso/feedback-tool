import { describe, it, expect } from "vitest";
import {
  sendCodeSchema,
  verifyCodeSchema,
  submitFeedbackSchema,
} from "../lib/validation";

describe("sendCodeSchema", () => {
  const validInput = {
    email: "test@example.com",
    name: "Test User",
    questions: [
      { t: "r" as const, x: "Rate communication?" },
      { t: "o" as const, x: "What do they do well?" },
    ],
  };

  it("should accept valid input", () => {
    expect(sendCodeSchema.safeParse(validInput).success).toBe(true);
  });

  it("should reject invalid email", () => {
    expect(
      sendCodeSchema.safeParse({ ...validInput, email: "not-an-email" }).success
    ).toBe(false);
  });

  it("should reject empty name", () => {
    expect(
      sendCodeSchema.safeParse({ ...validInput, name: "" }).success
    ).toBe(false);
  });

  it("should reject empty questions array", () => {
    expect(
      sendCodeSchema.safeParse({ ...validInput, questions: [] }).success
    ).toBe(false);
  });

  it("should reject more than 10 questions", () => {
    const tooMany = Array.from({ length: 11 }, (_, i) => ({
      t: "r" as const,
      x: `Question ${i}`,
    }));
    expect(
      sendCodeSchema.safeParse({ ...validInput, questions: tooMany }).success
    ).toBe(false);
  });

  it("should reject question text over 200 chars", () => {
    const longQ = [{ t: "r" as const, x: "a".repeat(201) }];
    expect(
      sendCodeSchema.safeParse({ ...validInput, questions: longQ }).success
    ).toBe(false);
  });

  it("should reject invalid question type", () => {
    const badType = [{ t: "x", x: "Some question" }];
    expect(
      sendCodeSchema.safeParse({ ...validInput, questions: badType }).success
    ).toBe(false);
  });
});

describe("verifyCodeSchema", () => {
  it("should accept valid session and code", () => {
    expect(
      verifyCodeSchema.safeParse({
        session: "a".repeat(32),
        code: "123456",
      }).success
    ).toBe(true);
  });

  it("should reject session with wrong length", () => {
    expect(
      verifyCodeSchema.safeParse({ session: "short", code: "123456" }).success
    ).toBe(false);
  });

  it("should reject non-numeric code", () => {
    expect(
      verifyCodeSchema.safeParse({ session: "a".repeat(32), code: "abcdef" })
        .success
    ).toBe(false);
  });

  it("should reject code with wrong length", () => {
    expect(
      verifyCodeSchema.safeParse({ session: "a".repeat(32), code: "12345" })
        .success
    ).toBe(false);
  });
});

describe("submitFeedbackSchema", () => {
  const validSubmission = {
    encodedData: "1some-encoded-data",
    firstName: "Jane",
    lastName: "Doe",
    answers: [
      { type: "rating" as const, questionIndex: 0, value: 4 },
      {
        type: "open-ended" as const,
        questionIndex: 1,
        value: "Great communicator",
      },
    ],
  };

  it("should accept valid submission", () => {
    expect(submitFeedbackSchema.safeParse(validSubmission).success).toBe(true);
  });

  it("should reject rating value outside 1-5", () => {
    const bad = {
      ...validSubmission,
      answers: [{ type: "rating" as const, questionIndex: 0, value: 6 }],
    };
    expect(submitFeedbackSchema.safeParse(bad).success).toBe(false);
  });

  it("should reject empty first name", () => {
    expect(
      submitFeedbackSchema.safeParse({ ...validSubmission, firstName: "" })
        .success
    ).toBe(false);
  });

  it("should reject empty open-ended answer", () => {
    const bad = {
      ...validSubmission,
      answers: [
        { type: "open-ended" as const, questionIndex: 0, value: "" },
      ],
    };
    expect(submitFeedbackSchema.safeParse(bad).success).toBe(false);
  });
});
