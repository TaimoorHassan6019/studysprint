import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

describe("validateCard", () => {
  it('rejects an empty front with "Front is required"', () => {
    expect(validateCard({ front: "", back: "Paris" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it('rejects a spaces-only front with "Front is required"', () => {
    expect(validateCard({ front: "   ", back: "Paris" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it('rejects an empty back with "Back is required"', () => {
    expect(validateCard({ front: "Capital of France?", back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "Q", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "f".repeat(201), back: "A" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("accepts a 200-character front and a 200-character back", () => {
    const card = { front: "f".repeat(200), back: "b".repeat(200) };
    expect(validateCard(card)).toEqual({ ok: true, value: card });
  });

  it("returns both errors when front and back are empty", () => {
    expect(validateCard({ front: "", back: " " })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("returns the trimmed front and back", () => {
    expect(validateCard({ front: "  Capital of France?  ", back: " Paris " })).toEqual({
      ok: true,
      value: { front: "Capital of France?", back: "Paris" },
    });
  });
});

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
