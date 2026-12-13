import { MAX_BOX } from "@/lib/leitner";

const BOXES = Array.from({ length: MAX_BOX }, (_, i) => i + 1);

/**
 * The five Leitner boxes as a row of large numerals; the current card's box
 * is filled in the accent colour. Purely visual: the same information is
 * written as text ("Box 2") next to it, so screen readers skip this.
 */
export function BoxLadder({ box }: { box: number }) {
  return (
    <div aria-hidden="true" className="grid grid-cols-5 border border-ink">
      {BOXES.map((n) => (
        <div
          key={n}
          className={`numeral border-l border-ink px-2 pb-2 pt-8 text-5xl first:border-l-0 md:pt-12 md:text-7xl ${
            n === box ? "bg-accent text-paper" : "text-rule"
          }`}
        >
          {n}
        </div>
      ))}
    </div>
  );
}
