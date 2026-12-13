"use server";
// Server actions: the browser calls these, but they run on the server, so
// they can validate input and talk to the database with the secret key.
import { refresh } from "next/cache";
import { getCardBox, insertCard, insertDeck, isId, updateCardBox } from "@/lib/db";
import { moveCard } from "@/lib/leitner";
import { validateCard, validateDeckName, type CardErrors } from "@/lib/validation";

export type DeckFormState = { name: string; error?: string };

export async function createDeck(_prev: DeckFormState, formData: FormData): Promise<DeckFormState> {
  const raw = String(formData.get("name") ?? "");
  const result = validateDeckName(raw);
  // Send the typed text back so the form keeps it when there's an error.
  if (!result.ok) return { name: raw, error: result.error };

  try {
    await insertDeck(result.value);
  } catch (err) {
    console.error(err);
    return { name: raw, error: "Couldn't save the deck. Please try again." };
  }
  refresh(); // reload the deck list with the new deck
  return { name: "" };
}

export type CardFormState = { front: string; back: string; errors?: CardErrors; formError?: string };

// deckId is bound in the form (createCard.bind(null, deckId)); it still comes
// from the browser, so it's checked here before use.
export async function createCard(
  deckId: string,
  _prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");
  if (!isId(deckId)) return { front, back, formError: "Deck not found" };

  const result = validateCard({ front, back });
  if (!result.ok) return { front, back, errors: result.errors };

  try {
    await insertCard(deckId, result.value.front, result.value.back);
  } catch (err) {
    console.error(err);
    return { front, back, formError: "Couldn't save the card. Please try again." };
  }
  refresh(); // reload the card list and counts
  return { front: "", back: "" };
}

export type SaveAnswerResult = { ok: true; box: number } | { ok: false; error: string };

// Called by study mode when the student clicks Next card. The browser only says
// which card and whether the final verdict was right; the server reads the
// saved box and applies the Leitner move, so a browser can't set any box it likes.
export async function saveAnswer(cardId: string, isRight: boolean): Promise<SaveAnswerResult> {
  if (!isId(cardId) || typeof isRight !== "boolean") return { ok: false, error: "Invalid answer." };
  try {
    const box = await getCardBox(cardId);
    if (box === null) return { ok: false, error: "This card no longer exists." };
    const newBox = moveCard(box, isRight);
    await updateCardBox(cardId, newBox);
    return { ok: true, box: newBox };
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Couldn't save your answer. Please try again." };
  }
}
