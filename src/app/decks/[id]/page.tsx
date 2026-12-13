import Link from "next/link";
import { Suspense } from "react";
import { DeckDetails } from "@/components/DeckDetails";
import { ui } from "@/components/ui";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className={ui.page}>
      <Link href="/" className={`${ui.link} self-start`}>
        All decks
      </Link>
      {/* params is passed down unread, so the page shell can render instantly */}
      <Suspense fallback={<p className="text-muted">Loading deck…</p>}>
        <DeckDetails params={params} />
      </Suspense>
    </main>
  );
}
