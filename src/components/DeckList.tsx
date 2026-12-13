// Server component: loads the decks from Supabase on every request.
// It's wrapped in <Suspense> on the home page, so the page shell shows instantly.
import Link from "next/link";
import { connection } from "next/server";
import { listDecks, type DeckSummary } from "@/lib/db";
import { missingEnvVars } from "@/lib/supabase";
import { LoadError, SetupNotice } from "./SetupNotice";

export function formatCardCount(count: number): string {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}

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

  if (decks.length === 0) return <p>No decks yet. Create your first one above.</p>;

  return (
    <ul className="flex flex-col divide-y border-y">
      {decks.map((deck) => (
        <li key={deck.id} className="flex items-baseline justify-between gap-4 py-3">
          <Link href={`/decks/${deck.id}`} className="font-medium underline-offset-4 hover:underline">
            {deck.name}
          </Link>
          <span className="shrink-0 tabular-nums">{formatCardCount(deck.cardCount)}</span>
        </li>
      ))}
    </ul>
  );
}
