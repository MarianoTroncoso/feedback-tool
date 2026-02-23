import { describe, it, expect } from "vitest";
import { encodePayload, decodePayload } from "../lib/codec";
import type { QuestionnairePayload } from "../lib/types";

describe("codec", () => {
  const minimalPayload: QuestionnairePayload = {
    n: "Test User",
    e: "test@example.com",
    q: [{ t: "r", x: "Communication?" }],
  };

  const fullPayload: QuestionnairePayload = {
    n: "Bongo McFluffington",
    e: "bongo@example.com",
    q: [
      { t: "r", x: "How would you rate this person's communication skills?" },
      { t: "r", x: "How would you rate this person's technical skills?" },
      { t: "r", x: "How would you rate this person's collaboration?" },
      { t: "o", x: "What does this person do well?" },
      { t: "o", x: "What could this person improve?" },
      { t: "r", x: "How proactive is this person in team discussions?" },
      { t: "o", x: "Any additional comments or suggestions?" },
      { t: "r", x: "How well does this person handle feedback?" },
      { t: "o", x: "Describe a situation where this person helped you" },
      { t: "r", x: "Overall, how would you rate working with this person?" },
    ],
  };

  it("should roundtrip a minimal payload", () => {
    const encoded = encodePayload(minimalPayload);
    const decoded = decodePayload(encoded);
    expect(decoded).toEqual(minimalPayload);
  });

  it("should roundtrip a full 10-question payload", () => {
    const encoded = encodePayload(fullPayload);
    const decoded = decodePayload(encoded);
    expect(decoded).toEqual(fullPayload);
  });

  it("should produce URL-safe output (no +, /, or =)", () => {
    const encoded = encodePayload(fullPayload);
    expect(encoded).not.toMatch(/[+/=]/);
  });

  it("should start with version prefix '1'", () => {
    const encoded = encodePayload(minimalPayload);
    expect(encoded[0]).toBe("1");
  });

  it("should keep minimal payload under 200 chars", () => {
    const encoded = encodePayload(minimalPayload);
    expect(encoded.length).toBeLessThan(200);
  });

  it("should keep 10-question payload under 1000 chars", () => {
    const encoded = encodePayload(fullPayload);
    expect(encoded.length).toBeLessThan(1000);
  });

  it("should handle unicode in names and questions", () => {
    const unicodePayload: QuestionnairePayload = {
      n: "José García",
      e: "jose@example.com",
      q: [{ t: "o", x: "¿Cómo describirías su rendimiento?" }],
    };
    const encoded = encodePayload(unicodePayload);
    const decoded = decodePayload(encoded);
    expect(decoded).toEqual(unicodePayload);
  });

  it("should throw on corrupted input", () => {
    expect(() => decodePayload("1corrupted-data!!")).toThrow();
  });

  it("should throw on wrong version prefix", () => {
    expect(() => decodePayload("9abcdef")).toThrow(
      "Unsupported payload version: 9"
    );
  });

  it("should throw on empty input", () => {
    expect(() => decodePayload("")).toThrow("Encoded data is too short");
  });

  it("should throw on single-char input", () => {
    expect(() => decodePayload("1")).toThrow();
  });
});
