// Server component: loads the decks from Supabase on every request.
// It's wrapped in <Suspense> on the home page, so the page shell shows instantly.
import Link from "next/link";
import { connection } from "next/server";
import { listDecks, type DeckSummary } from "@/lib/db";
import { missingEnvVars } from "@/lib/supabase";
import { formatCardCount } from "@/lib/format";
import { LoadError, SetupNotice } from "./SetupNotice";

export async function DeckList() {
  await connection(); // wait for a real request: never run this at build time

  const missing = missingEnvVars();
  if (missing.length > 0) return <SetupNotice missing={missing} />;

  let decks: DeckSummary[];
  try {
    decks = await listDecks();
  } catch (err) {
    return <LoadError message={(err as Error).message} />;
  }

  if (decks.length === 0) return <p className="text-muted">No decks yet. Create your first one above.</p>;

  return (
    <ul className="border-b border-rule">
      {decks.map((deck) => (
        <li key={deck.id} className="border-t border-rule first:border-t-0">
          <Link
            href={`/decks/${deck.id}`}
            className="group grid grid-cols-[1fr_auto] items-baseline gap-4 py-4"
          >
            <span className="break-words text-2xl font-bold tracking-tight group-hover:text-accent">
              {deck.name}
            </span>
            <span className="tabular-nums text-muted">{formatCardCount(deck.cardCount)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
