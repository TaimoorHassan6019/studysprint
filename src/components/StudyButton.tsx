import Link from "next/link";
import { ui } from "./ui";

/** Links to study mode, or shows a disabled button when the deck has no cards. */
export function StudyButton({ deckId, cardCount }: { deckId: string; cardCount: number }) {
  if (cardCount === 0) {
    return (
      <div className="flex flex-col items-start gap-2 md:items-end">
        <button type="button" disabled aria-describedby="study-hint" className={`${ui.primary} px-8`}>
          Study
        </button>
        <p id="study-hint" className="text-sm text-muted">
          Add a card to start studying
        </p>
      </div>
    );
  }
  return (
    <Link href={`/decks/${deckId}/study`} className={`${ui.primary} px-8`}>
      Study
    </Link>
  );
}
