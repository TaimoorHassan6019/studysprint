// Input rules shared by the server actions and the tests.
// Every function trims first, then checks, and returns the trimmed value to save.

export const DECK_NAME_MAX = 80;

export type Validated = { ok: true; value: string } | { ok: false; error: string };

/** Count characters the way Postgres char_length() does (Unicode code points, so 📚 is 1). */
export function countChars(text: string): number {
  return [...text].length;
}

function checkText(raw: string, label: string, max: number): Validated {
  const value = raw.trim();
  if (value === "") return { ok: false, error: `${label} is required` };
  if (countChars(value) > max) {
    return { ok: false, error: `${label} must be ${max} characters or fewer` };
  }
  return { ok: true, value };
}

export function validateDeckName(raw: string): Validated {
  return checkText(raw, "Deck name", DECK_NAME_MAX);
}

export const CARD_TEXT_MAX = 200;

export type CardInput = { front: string; back: string };
export type CardErrors = { front?: string; back?: string };
export type ValidatedCard = { ok: true; value: CardInput } | { ok: false; errors: CardErrors };

/** Checks front and back together, so the form can show every error at once. */
export function validateCard(input: CardInput): ValidatedCard {
  const front = checkText(input.front, "Front", CARD_TEXT_MAX);
  const back = checkText(input.back, "Back", CARD_TEXT_MAX);
  if (front.ok && back.ok) return { ok: true, value: { front: front.value, back: back.value } };

  const errors: CardErrors = {};
  if (!front.ok) errors.front = front.error;
  if (!back.ok) errors.back = back.error;
  return { ok: false, errors };
}
