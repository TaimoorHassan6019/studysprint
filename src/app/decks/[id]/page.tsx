import Link from "next/link";
import { Suspense } from "react";
import { DeckDetails } from "@/components/DeckDetails";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-10">
      <Link href="/" className="self-start underline-offset-4 hover:underline">
        All decks
      </Link>
      {/* params is passed down unread, so the page shell can render instantly */}
      <Suspense fallback={<p>Loading deck…</p>}>
        <DeckDetails params={params} />
      </Suspense>
    </main>
  );
}
