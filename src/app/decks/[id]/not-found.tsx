import Link from "next/link";
import { ui } from "@/components/ui";

export default function DeckNotFound() {
  return (
    <section className="flex flex-col gap-4 border-t border-ink pt-4">
      <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Deck not found</h1>
      <p className="text-lg text-muted">This deck doesn&apos;t exist. The link may be wrong or out of date.</p>
      <Link href="/" className={`${ui.secondary} self-start`}>
        Back to all decks
      </Link>
    </section>
  );
}
