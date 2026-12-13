import { Suspense } from "react";
import { StudyLoader } from "@/components/StudyLoader";
import { ui } from "@/components/ui";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className={`${ui.page} max-w-3xl`}>
      <Suspense fallback={<p className="text-muted">Loading cards…</p>}>
        <StudyLoader params={params} />
      </Suspense>
    </main>
  );
}
