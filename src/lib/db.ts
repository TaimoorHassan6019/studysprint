// All database reads and writes. Server-only: called from server components
// and server actions, never from the browser.
import "server-only";
import { getSupabase } from "./supabase";

export type DeckSummary = { id: string; name: string; cardCount: number };

type DeckRow = { id: string; name: string; cards: { count: number }[] };

/** Every deck, newest first, with how many cards it has. */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load decks: ${error.message}`);
  return (data as DeckRow[]).map((deck) => ({
    id: deck.id,
    name: deck.name,
    cardCount: deck.cards[0]?.count ?? 0,
  }));
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Could not save deck: ${error.message}`);
}
