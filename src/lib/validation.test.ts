import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it('rejects an empty name with "Deck name is required"', () => {
    expect(validateDeckName("")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it('rejects a spaces-only name with "Deck name is required"', () => {
    expect(validateDeckName("    ")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("accepts an 80-character name", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("rejects an 81-character name", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });

  it("trims spaces around the name", () => {
    expect(validateDeckName("  Spanish  ")).toEqual({ ok: true, value: "Spanish" });
  });

  it("counts each emoji as one character, like Postgres does", () => {
    const name = "📚".repeat(80); // 80 characters, but 160 JavaScript string units
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });
});
