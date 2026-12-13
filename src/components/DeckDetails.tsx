// Server component for the deck page: loads the deck and its cards on every
// request. Wrapped in <Suspense> by the page.
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDeck, listCards, type Card, type Deck } from "@/lib/db";
import { formatCardCount } from "@/lib/format";
import { missingEnvVars } from "@/lib/supabase";
import { AddCardForm } from "./AddCardForm";
import { LoadError, SetupNotice } from "./SetupNotice";
import { StudyButton } from "./StudyButton";

export async function DeckDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connection();

  const missing = missingEnvVars();
  if (missing.length > 0) return <SetupNotice missing={missing} />;

  let deck: Deck | null;
  let cards: Card[] = [];
  try {
    deck = await getDeck(id);
    if (deck) cards = await listCards(deck.id);
  } catch (err) {
    return <LoadError message={(err as Error).message} />;
  }
  if (!deck) notFound(); // shows not-found.tsx: "Deck not found"

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{deck.name}</h1>
          <p>{formatCardCount(cards.length)}</p>
        </div>
        <StudyButton deckId={deck.id} cardCount={cards.length} />
      </header>
      <AddCardForm deckId={deck.id} />
      <CardList cards={cards} />
    </>
  );
}

function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) return <p>No cards yet.</p>;
  return (
    <section aria-labelledby="cards-heading" className="flex flex-col gap-2">
      <h2 id="cards-heading" className="text-xl font-semibold">
        Cards
      </h2>
      <ul className="flex flex-col divide-y border-y">
        {cards.map((card) => (
          <li key={card.id} className="grid grid-cols-[1fr_1fr_auto] gap-4 py-3">
            <span>{card.front}</span>
            <span>{card.back}</span>
            <span className="tabular-nums">Box {card.box}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
