"use client";
import { useActionState } from "react";
import { createCard, type CardFormState } from "@/app/actions";

const initialState: CardFormState = { front: "", back: "" };

function Field(props: { name: "front" | "back"; label: string; hint: string; value: string; error?: string }) {
  const { name, label, hint, value, error } = props;
  const errorId = `card-${name}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={`card-${name}`} className="font-medium">
        {label}
      </label>
      <textarea
        id={`card-${name}`}
        name={name}
        rows={2}
        defaultValue={value}
        placeholder={hint}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="rounded border px-3 py-2"
      />
      {error && (
        <p id={errorId} role="alert" className="text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(createCard.bind(null, deckId), initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold">Add card</h2>
      <Field name="front" label="Front (question)" hint="Capital of France?" value={state.front} error={state.errors?.front} />
      <Field name="back" label="Back (answer)" hint="Paris" value={state.back} error={state.errors?.back} />
      {state.formError && (
        <p role="alert" className="text-red-700">
          {state.formError}
        </p>
      )}
      <button type="submit" disabled={pending} className="self-start rounded border px-4 py-2">
        {pending ? "Saving…" : "Add card"}
      </button>
    </form>
  );
}
