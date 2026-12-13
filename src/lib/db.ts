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

export type Deck = { id: string; name: string };
export type Card = { id: string; front: string; back: string; box: number; created_at: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** True when the text is shaped like a database ID (so bad links never reach Postgres). */
export function isId(value: string): boolean {
  return UUID.test(value);
}

/** The deck, or null if the ID is invalid or no such deck exists. */
export async function getDeck(id: string): Promise<Deck | null> {
  if (!isId(id)) return null;
  const { data, error } = await getSupabase().from("decks").select("id, name").eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data as Deck | null;
}

/** A deck's cards, oldest first. */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return data as Card[];
}

export async function insertCard(deckId: string, front: string, back: string): Promise<void> {
  const { error } = await getSupabase().from("cards").insert({ deck_id: deckId, front, back });
  if (error) throw new Error(`Could not save card: ${error.message}`);
}

/** The card's saved box, or null if there's no such card. */
export async function getCardBox(cardId: string): Promise<number | null> {
  if (!isId(cardId)) return null;
  const { data, error } = await getSupabase().from("cards").select("box").eq("id", cardId).maybeSingle();
  if (error) throw new Error(`Could not load card: ${error.message}`);
  return data ? (data as { box: number }).box : null;
}

export async function updateCardBox(cardId: string, box: number): Promise<void> {
  const { error } = await getSupabase().from("cards").update({ box }).eq("id", cardId);
  if (error) throw new Error(`Could not save card: ${error.message}`);
}
