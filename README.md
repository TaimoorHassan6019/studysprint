# StudySprint

A small flashcard app. Create decks, add cards (question on the front, answer on the back), and study them with **Leitner boxes**: a right answer moves a card up a box (to box 5 at most), a wrong answer sends it back to box 1, and lower boxes are studied first.

**Live:** https://studysprint-ashy.vercel.app

Built with Next.js (App Router, TypeScript), Tailwind, Supabase Postgres and Vitest, and deployed on Vercel. No login, no AI, no paid services.

- PRD: [`.scratch/studysprint/PRDandTickets/PRD.md`](.scratch/studysprint/PRDandTickets/PRD.md)
- Tickets: [`.scratch/studysprint/PRDandTickets/`](.scratch/studysprint/PRDandTickets/) (files `01-` to `05-`)
- Reflection: [`docs/reflection.md`](docs/reflection.md)
- Decisions from the planning interview: [`docs/studysprint-decisions.md`](docs/studysprint-decisions.md)

## Run it on your computer

1. Install Node.js 22 or later.
2. Install the packages: `npm install`
3. Create the database tables: in Supabase, open **SQL Editor → New query**, paste [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
4. Fill in `.env.local` (it's git-ignored; create it if it's missing):

   ```
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_SECRET_KEY=your secret key from Supabase → Project Settings → API Keys
   ```

5. Start the app with `npm run dev` and open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app locally |
| `npm test` | Runs every test once |
| `npm run lint` | Checks code style |
| `npm run build` | Builds for production (what Vercel runs) |

## Deploy to Vercel

1. On vercel.com: **Add New… → Project**, then import this GitHub repo (the Next.js preset is picked automatically).
2. Before clicking Deploy, open **Environment Variables** and add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` with the same values as `.env.local`.
3. Click **Deploy**. Every push to `main` redeploys automatically.

If you change an environment variable later, redeploy (Deployments → ⋯ → Redeploy), because a running deployment doesn't pick up the change.

## Security

- The Supabase secret key is read in exactly one server-only file. The build fails if browser code imports it.
- Both tables have row level security on and no policies, so the browser can't read or write them directly.
- `npm test` includes a **secrets guard** that fails if a `.env` file or a real-looking key is ever about to be committed.
