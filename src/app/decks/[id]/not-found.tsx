import Link from "next/link";

export default function DeckNotFound() {
  return (
    <section className="flex flex-col gap-2">
      <h1 className="text-3xl font-bold">Deck not found</h1>
      <p>This deck doesn&apos;t exist. The link may be wrong or out of date.</p>
      <Link href="/" className="self-start underline underline-offset-4">
        Back to all decks
      </Link>
    </section>
  );
}
