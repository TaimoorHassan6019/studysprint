# 02: Deploy to Vercel

**What to build:** StudySprint running at a public Vercel URL, where a student can create a deck and still see it after a refresh. Every push to `main` redeploys automatically. Automated tests guard against the one mistake that zeroes the Git marks: a secret reaching GitHub.

**Blocked by:** 01 (Create and list decks)

**Status:** ready-for-human (needs the project owner's Vercel and GitHub accounts)

- [ ] The GitHub repo is imported into Vercel with the Next.js preset
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel → Settings → Environment Variables (never in the repo)
- [ ] The live URL loads the deck list
- [ ] A deck created on the live site is still there after a refresh
- [ ] Pushing to `main` triggers a new deploy

## Tests (secrets guard)

- [ ] No file git tracks or would commit is named `.env` or `.env.*`
- [ ] No file git tracks or would commit contains a real-looking Supabase secret key (`sb_secret_` followed by a long token) or a legacy service-role JWT
- [ ] `.gitignore` has a line that ignores `.env*`
- [ ] No client component (a file starting with `"use client"`) imports the database module
- [ ] Every source file that reads `SUPABASE_SECRET_KEY` is marked server-only
