import { Suspense } from "react";
import { DeckList } from "@/components/DeckList";
import { NewDeckForm } from "@/components/NewDeckForm";
import { ui } from "@/components/ui";

export default function HomePage() {
  return (
    <main className={ui.page}>
      <header className="flex flex-col gap-3">
        <h1 className="text-5xl font-bold tracking-tight md:text-8xl">StudySprint</h1>
        <p className="text-lg text-muted">Flashcards with Leitner boxes.</p>
      </header>

      <section className={ui.section}>
        <h2 className={ui.sectionHeading}>New deck</h2>
        <div className={ui.sectionBody}>
          <NewDeckForm />
        </div>
      </section>

      <section aria-labelledby="decks-heading" className={ui.section}>
        <h2 id="decks-heading" className={ui.sectionHeading}>
          Decks
        </h2>
        <div className={ui.sectionBody}>
          <Suspense fallback={<p className="text-muted">Loading decks…</p>}>
            <DeckList />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
