import { describe, expect, it } from "vitest";
import { moveCard, orderForSession, summarize } from "./leitner";

describe("moveCard", () => {
  it("moves a card in box 2 answered right to box 3", () => {
    expect(moveCard(2, true)).toBe(3);
  });

  it("keeps a card in box 5 answered right in box 5", () => {
    expect(moveCard(5, true)).toBe(5);
  });

  it("sends a card in box 4 answered wrong to box 1", () => {
    expect(moveCard(4, false)).toBe(1);
  });

  it("keeps a card in box 1 answered wrong in box 1", () => {
    expect(moveCard(1, false)).toBe(1);
  });
});

describe("orderForSession", () => {
  const card = (id: string, box: number, created_at: string) => ({ id, box, created_at });

  it("puts the box-1 card first when cards are in boxes 3, 1 and 2", () => {
    const cards = [
      card("c3", 3, "2026-01-01T00:00:00Z"),
      card("c1", 1, "2026-01-02T00:00:00Z"),
      card("c2", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(orderForSession(cards).map((c) => c.id)).toEqual(["c1", "c2", "c3"]);
  });

  it("puts the older card first when two cards share a box", () => {
    const cards = [card("newer", 2, "2026-03-01T00:00:00Z"), card("older", 2, "2026-01-01T00:00:00Z")];
    expect(orderForSession(cards).map((c) => c.id)).toEqual(["older", "newer"]);
  });

  it("returns an empty session for an empty deck", () => {
    expect(orderForSession([])).toEqual([]);
  });
});

describe("summarize", () => {
  it('counts an "I was right" override as right', () => {
    const answers = [
      { checkedRight: false, override: true }, // overridden: counts as right
      { checkedRight: false, override: false },
      { checkedRight: true, override: false },
    ];
    expect(summarize(answers)).toBe("2 of 3 right");
  });
});
