"use client";
import { useActionState } from "react";
import { createDeck, type DeckFormState } from "@/app/actions";
import { ui } from "./ui";

const initialState: DeckFormState = { name: "" };

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-2">
      <label htmlFor="deck-name" className={ui.label}>
        Deck name
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className={ui.input}
        />
        <button type="submit" disabled={pending} className={`${ui.primary} shrink-0`}>
          {pending ? "Saving…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className={ui.error}>
          {state.error}
        </p>
      )}
    </form>
  );
}
