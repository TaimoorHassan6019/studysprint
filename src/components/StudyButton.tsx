import Link from "next/link";

/** Links to study mode, or shows a disabled button when the deck has no cards. */
export function StudyButton({ deckId, cardCount }: { deckId: string; cardCount: number }) {
  if (cardCount === 0) {
    return (
      <div className="flex flex-col items-start gap-1">
        <button type="button" disabled aria-describedby="study-hint" className="rounded border px-4 py-2 opacity-50">
          Study
        </button>
        <p id="study-hint">Add a card to start studying</p>
      </div>
    );
  }
  return (
    <Link href={`/decks/${deckId}/study`} className="rounded border px-4 py-2 font-medium">
      Study
    </Link>
  );
}
