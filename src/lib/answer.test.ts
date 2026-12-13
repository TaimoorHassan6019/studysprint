import { describe, expect, it } from "vitest";
import { checkAnswer } from "./answer";

describe("checkAnswer", () => {
  it('matches " paris " to "Paris" (ignores case and extra spaces)', () => {
    expect(checkAnswer(" paris ", "Paris")).toBe(true);
  });

  it('matches "Paris." to "Paris" (ignores punctuation)', () => {
    expect(checkAnswer("Paris.", "Paris")).toBe(true);
  });

  it("treats an empty answer as wrong", () => {
    expect(checkAnswer("", "Paris")).toBe(false);
  });

  it('treats "..." as wrong, because it normalizes to nothing', () => {
    expect(checkAnswer("...", "Paris")).toBe(false);
  });

  it('treats a typo like "Pariss" as wrong', () => {
    expect(checkAnswer("Pariss", "Paris")).toBe(false);
  });
});
