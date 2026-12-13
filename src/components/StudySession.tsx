"use client";
// One study session: every card once, in the order the server chose.
// For each card: type an answer -> Check -> verdict (+ "I was right") -> Next card (saves the box).
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { saveAnswer } from "@/app/actions";
import { checkAnswer } from "@/lib/answer";
import { finalVerdict, summarize, type Answer } from "@/lib/leitner";

export type StudyCard = { id: string; front: string; back: string; box: number };

type Props = { deckName: string; deckHref: string; cards: StudyCard[] };

export function StudySession({ deckName, deckHref, cards }: Props) {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [current, setCurrent] = useState<Answer | null>(null); // null until Check
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Session done</h1>
        <p className="text-xl">{summarize(answers)}</p>
        <div className="flex gap-3">
          {/* A full page load starts a fresh session ordered by the newly saved boxes. */}
          <a href={`${deckHref}/study`} className="rounded border px-4 py-2 font-medium">
            Study again
          </a>
          <Link href={deckHref} className="rounded border px-4 py-2">
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = cards[index];
  const isLast = index === cards.length - 1;

  function handleCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (current) return; // already checked
    setCurrent({ checkedRight: checkAnswer(typed, card.back), override: false });
  }

  async function handleNext() {
    if (!current) return;
    setSaving(true);
    setSaveError(null);
    const result = await saveAnswer(card.id, finalVerdict(current));
    setSaving(false);
    if (!result.ok) {
      setSaveError(result.error); // stay on this card so the student can retry
      return;
    }
    setAnswers((previous) => [...previous, current]);
    setIndex(index + 1);
    setTyped("");
    setCurrent(null);
  }

  return (
    <section className="flex flex-col gap-6">
      <header className="flex items-baseline justify-between gap-4">
        <Link href={deckHref} className="underline-offset-4 hover:underline">
          {deckName}
        </Link>
        <p className="tabular-nums">
          Card {index + 1} of {cards.length} · Box {card.box}
        </p>
      </header>

      <article aria-label="Card" className="flex flex-col gap-4 rounded border p-6">
        <p className="text-2xl font-semibold">{card.front}</p>
        {current && (
          <div className="flex flex-col gap-1">
            <p className="font-bold">{finalVerdict(current) ? "Correct" : "Not quite"}</p>
            <p>
              Answer: <span className="font-medium">{card.back}</span>
            </p>
          </div>
        )}
      </article>

      <form onSubmit={handleCheck} className="flex flex-col gap-2">
        <label htmlFor="study-answer" className="font-medium">
          Your answer
        </label>
        <input
          key={card.id}
          id="study-answer"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          readOnly={Boolean(current)}
          autoComplete="off"
          autoFocus
          className="rounded border px-3 py-2"
        />
        {!current && (
          <button type="submit" className="self-start rounded border px-4 py-2 font-medium">
            Check
          </button>
        )}
      </form>

      {current && (
        <div className="flex flex-wrap gap-3">
          {!current.checkedRight && !current.override && (
            <button type="button" onClick={() => setCurrent({ ...current, override: true })} className="rounded border px-4 py-2">
              I was right
            </button>
          )}
          <button type="button" onClick={handleNext} disabled={saving} className="rounded border px-4 py-2 font-medium">
            {saving ? "Saving…" : isLast ? "See results" : "Next card"}
          </button>
        </div>
      )}
      {saveError && (
        <p role="alert" className="text-red-700">
          {saveError}
        </p>
      )}
    </section>
  );
}
