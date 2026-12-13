// Shared Tailwind class strings, so every screen uses the same Swiss tokens.

export const ui = {
  page: "mx-auto flex w-full max-w-5xl flex-col gap-12 px-5 py-10 md:px-10 md:py-14",
  /** A 12-column row: heading on the left (3 columns), content on the right (9). */
  section: "grid gap-4 border-t border-ink pt-4 md:grid-cols-12 md:gap-8",
  sectionHeading: "text-sm font-bold md:col-span-3",
  sectionBody: "md:col-span-9",
  primary:
    "inline-flex items-center justify-center bg-ink px-5 py-3 font-bold text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:bg-ink/40",
  secondary:
    "inline-flex items-center justify-center border border-ink px-5 py-3 font-bold transition-colors hover:border-accent hover:text-accent",
  input:
    "w-full border border-ink bg-paper px-3 py-3 text-lg placeholder:text-muted/60 aria-invalid:border-accent",
  label: "text-sm font-bold",
  error: "text-sm font-bold text-accent",
  link: "text-sm font-bold underline-offset-4 hover:text-accent hover:underline",
} as const;
