// Shown instead of data when the database can't be used, so a missing key or
// table gives a clear message rather than a crash.

const box = "flex flex-col gap-2 border-l-4 border-accent bg-panel p-4";

export function SetupNotice({ missing }: { missing: string[] }) {
  return (
    <div role="alert" className={box}>
      <p className="font-bold">The database isn&apos;t connected yet.</p>
      <p>
        Missing environment variables: <code className="break-all font-bold">{missing.join(", ")}</code>. Add
        them to <code className="break-all">.env.local</code> (on your computer) or Vercel → Settings → Environment
        Variables, then restart or redeploy.
      </p>
    </div>
  );
}

export function LoadError({ message }: { message: string }) {
  return (
    <div role="alert" className={box}>
      <p className="font-bold">Couldn&apos;t load data from the database.</p>
      <p>{message}</p>
      <p>
        If this says a table doesn&apos;t exist, run <code className="break-all">supabase/schema.sql</code> in the
        Supabase SQL Editor.
      </p>
    </div>
  );
}
