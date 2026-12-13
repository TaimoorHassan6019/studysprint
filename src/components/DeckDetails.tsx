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
import { ui } from "./ui";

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
      <header className="grid gap-6 border-b border-ink pb-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h1 className="break-words text-4xl font-bold tracking-tight md:text-6xl">{deck.name}</h1>
          <p className="mt-2 tabular-nums text-muted">{formatCardCount(cards.length)}</p>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <StudyButton deckId={deck.id} cardCount={cards.length} />
        </div>
      </header>
      <AddCardForm deckId={deck.id} />
      <CardList cards={cards} />
    </>
  );
}

/** The deck's cards as a table; the box number is set as a large numeral. */
function CardList({ cards }: { cards: Card[] }) {
  return (
    <section aria-labelledby="cards-heading" className={ui.section}>
      <h2 id="cards-heading" className={ui.sectionHeading}>
        Cards
      </h2>
      <div className={ui.sectionBody}>
        {cards.length === 0 ? (
          <p className="text-muted">No cards yet.</p>
        ) : (
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-ink text-sm">
                <th scope="col" className="w-[45%] pb-2 pr-3 font-bold">Front</th>
                <th scope="col" className="pb-2 pr-3 font-bold">Back</th>
                <th scope="col" className="w-14 pb-2 text-right font-bold">Box</th>
              </tr>
            </thead>
            <tbody>
              {cards.map((card) => (
                <tr key={card.id} className="border-b border-rule align-top">
                  <td className="break-words py-3 pr-3 font-bold">{card.front}</td>
                  <td className="break-words py-3 pr-3">{card.back}</td>
                  <td className="numeral py-3 text-right text-4xl">{card.box}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
