import { Suspense } from "react";
import { DeckList } from "@/components/DeckList";
import { NewDeckForm } from "@/components/NewDeckForm";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-10">
      <header>
        <h1 className="text-3xl font-bold">StudySprint</h1>
        <p>Flashcards with Leitner boxes.</p>
      </header>
      <NewDeckForm />
      <section aria-labelledby="decks-heading" className="flex flex-col gap-3">
        <h2 id="decks-heading" className="text-xl font-semibold">
          Decks
        </h2>
        <Suspense fallback={<p>Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
