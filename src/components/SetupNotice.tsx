// Shown instead of data when the database can't be used, so a missing key or
// table gives a clear message rather than a crash.

export function SetupNotice({ missing }: { missing: string[] }) {
  return (
    <div role="alert" className="rounded border p-4">
      <p className="font-medium">The database isn&apos;t connected yet.</p>
      <p>
        Missing environment variables: <code>{missing.join(", ")}</code>. Add them to{" "}
        <code>.env.local</code> (on your computer) or Vercel → Settings → Environment Variables,
        then restart or redeploy.
      </p>
    </div>
  );
}

export function LoadError({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded border p-4">
      <p className="font-medium">Couldn&apos;t load data from the database.</p>
      <p>{message}</p>
      <p>
        If this says a table doesn&apos;t exist, run <code>supabase/schema.sql</code> in the
        Supabase SQL Editor.
      </p>
    </div>
  );
}
