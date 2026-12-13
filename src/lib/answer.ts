// Answer matching (see "Answer Matching Rules" in the PRD).

/**
 * Lowercase, drop everything except letters, numbers and spaces, squash
 * repeated spaces, trim. Accents count as part of their letter (\p{M}), and
 * NFC makes "é" typed two different ways compare equal.
 */
export function normalize(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Right when the normalized answer isn't empty and equals the normalized back. */
export function checkAnswer(typed: string, back: string): boolean {
  const answer = normalize(typed);
  return answer !== "" && answer === normalize(back);
}
