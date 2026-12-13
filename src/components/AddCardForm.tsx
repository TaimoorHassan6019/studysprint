"use client";
import { useActionState } from "react";
import { createCard, type CardFormState } from "@/app/actions";
import { ui } from "./ui";

const initialState: CardFormState = { front: "", back: "" };

function Field(props: { name: "front" | "back"; label: string; hint: string; value: string; error?: string }) {
  const { name, label, hint, value, error } = props;
  const errorId = `card-${name}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={`card-${name}`} className={ui.label}>
        {label}
      </label>
      <textarea
        id={`card-${name}`}
        name={name}
        rows={3}
        defaultValue={value}
        placeholder={hint}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${ui.input} resize-y`}
      />
      {error && (
        <p id={errorId} role="alert" className={ui.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(createCard.bind(null, deckId), initialState);

  return (
    <section className={ui.section}>
      <h2 className={ui.sectionHeading}>Add card</h2>
      <form action={formAction} noValidate className={`${ui.sectionBody} flex flex-col gap-4`}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="front" label="Front (question)" hint="Capital of France?" value={state.front} error={state.errors?.front} />
          <Field name="back" label="Back (answer)" hint="Paris" value={state.back} error={state.errors?.back} />
        </div>
        {state.formError && (
          <p role="alert" className={ui.error}>
            {state.formError}
          </p>
        )}
        <button type="submit" disabled={pending} className={`${ui.primary} self-start`}>
          {pending ? "Saving…" : "Add card"}
        </button>
      </form>
    </section>
  );
}
