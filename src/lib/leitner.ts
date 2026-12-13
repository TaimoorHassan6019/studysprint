// Leitner box rules (see "Leitner Rules" in the PRD). Pure functions: no database, no UI.

export const MAX_BOX = 5;

/** Right: up one box (max 5). Wrong: back to box 1. */
export function moveCard(box: number, isRight: boolean): number {
  return isRight ? Math.min(box + 1, MAX_BOX) : 1;
}

type Orderable = { id: string; box: number; created_at: string };

/** Session order: lowest box first, then oldest first (id breaks exact ties). */
export function orderForSession<T extends Orderable>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      Date.parse(a.created_at) - Date.parse(b.created_at) ||
      a.id.localeCompare(b.id),
  );
}

export type Answer = { checkedRight: boolean; override: boolean };

/** The verdict that counts: an "I was right" override turns a wrong check into right. */
export function finalVerdict(answer: Answer): boolean {
  return answer.checkedRight || answer.override;
}

/** "X of Y right" for the end-of-session summary. */
export function summarize(answers: Answer[]): string {
  const right = answers.filter(finalVerdict).length;
  return `${right} of ${answers.length} right`;
}
