"use client";
// One study session: every card once, in the order the server chose.
// For each card: type an answer -> Check -> verdict (+ "I was right") -> Next card (saves the box).
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { saveAnswer } from "@/app/actions";
import { checkAnswer } from "@/lib/answer";
import { finalVerdict, summarize, type Answer } from "@/lib/leitner";
import { BoxLadder } from "./BoxLadder";
import { ui } from "./ui";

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
      <section className="flex flex-col gap-8 border-t border-ink pt-4">
        <h1 className="text-sm font-bold">Session done</h1>
        <p className="numeral text-6xl md:text-8xl">{summarize(answers)}</p>
        <div className="flex flex-wrap gap-3">
          {/* A full page load starts a fresh session ordered by the newly saved boxes. */}
          <a href={`${deckHref}/study`} className={ui.primary}>
            Study again
          </a>
          <Link href={deckHref} className={ui.secondary}>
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

  const right = current ? finalVerdict(current) : false;

  return (
    <section className="flex flex-col gap-6">
      <header className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <Link href={deckHref} className={`${ui.link} truncate`}>
          {deckName}
        </Link>
        <p className="shrink-0 text-sm tabular-nums text-muted">
          Card {index + 1} of {cards.length}, Box {card.box}
        </p>
      </header>

      <BoxLadder box={card.box} />

      <article aria-label="Card" className="flex min-h-56 flex-col justify-between gap-8 border border-ink bg-panel p-6 md:p-10">
        <p className="break-words text-3xl font-bold tracking-tight md:text-5xl">{card.front}</p>
        {current && (
          <div className="flex flex-col gap-1 border-t border-ink pt-4">
            <p className={`text-xl font-bold ${right ? "text-ink" : "text-accent"}`}>
              {right ? "Correct" : "Not quite"}
            </p>
            <p className="break-words text-lg">
              Answer: <span className="font-bold">{card.back}</span>
            </p>
          </div>
        )}
      </article>

      <form onSubmit={handleCheck} className="flex flex-col gap-2">
        <label htmlFor="study-answer" className={ui.label}>
          Your answer
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            key={card.id}
            id="study-answer"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            readOnly={Boolean(current)}
            autoComplete="off"
            autoFocus
            className={`${ui.input} read-only:bg-panel`}
          />
          {!current && (
            <button type="submit" className={`${ui.primary} shrink-0 px-8`}>
              Check
            </button>
          )}
        </div>
      </form>

      {current && (
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={handleNext} disabled={saving} className={`${ui.primary} px-8`}>
            {saving ? "Saving…" : isLast ? "See results" : "Next card"}
          </button>
          {!current.checkedRight && !current.override && (
            <button type="button" onClick={() => setCurrent({ ...current, override: true })} className={ui.secondary}>
              I was right
            </button>
          )}
        </div>
      )}
      {saveError && (
        <p role="alert" className={ui.error}>
          {saveError}
        </p>
      )}
    </section>
  );
}
