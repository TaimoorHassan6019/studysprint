"use server";
// Server actions: the browser calls these, but they run on the server, so
// they can validate input and talk to the database with the secret key.
import { refresh } from "next/cache";
import { insertDeck } from "@/lib/db";
import { validateDeckName } from "@/lib/validation";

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
