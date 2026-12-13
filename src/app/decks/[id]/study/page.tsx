import { Suspense } from "react";
import { StudyLoader } from "@/components/StudyLoader";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-10">
      <Suspense fallback={<p>Loading cards…</p>}>
        <StudyLoader params={params} />
      </Suspense>
    </main>
  );
}
