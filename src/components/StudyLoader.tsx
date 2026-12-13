// Server component: loads the deck's cards and fixes the session order once,
// then hands the cards to the interactive StudySession.
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDeck, listCards, type Card, type Deck } from "@/lib/db";
import { orderForSession } from "@/lib/leitner";
import { missingEnvVars } from "@/lib/supabase";
import { LoadError, SetupNotice } from "./SetupNotice";
import { StudySession, type StudyCard } from "./StudySession";
import { ui } from "./ui";

export async function StudyLoader({ params }: { params: Promise<{ id: string }> }) {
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
  if (!deck) notFound();

  const deckHref = `/decks/${deck.id}`;
  if (cards.length === 0) {
    return (
      <section className="flex flex-col gap-4 border-t border-ink pt-4">
        <h1 className="break-words text-4xl font-bold tracking-tight">{deck.name}</h1>
        <p className="text-lg text-muted">Add a card to start studying</p>
        <Link href={deckHref} className={`${ui.secondary} self-start`}>
          Back to deck
        </Link>
      </section>
    );
  }

  // Only what the study screen needs, in session order.
  const session: StudyCard[] = orderForSession(cards).map(({ id, front, back, box }) => ({ id, front, back, box }));
  return <StudySession deckName={deck.name} deckHref={deckHref} cards={session} />;
}
