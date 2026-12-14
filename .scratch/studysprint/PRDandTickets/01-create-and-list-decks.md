# 01: Create and list decks

**What to build:** A working StudySprint app where the student opens the home page, sees every deck (newest first) with its card count, and creates a new deck with the "New deck" form. Decks are saved in Supabase. This ticket also sets up the app (Next.js, Tailwind, Vitest), the server-only database access, and the setup message shown when the database keys are missing.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Home page lists every deck, newest first, with its name and card count ("0 cards", "1 card", "3 cards")
- [ ] A valid deck name is trimmed, saved in Supabase, and appears at the top of the list
- [ ] Invalid names show the exact error message next to the form, the typed text is kept, and nothing is saved
- [ ] Database access happens only in server code, using `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from the environment
- [ ] If either environment variable is missing, the page shows a setup message naming the missing variables instead of crashing
- [ ] `npm test`, `npm run lint` and `npm run build` all pass (the build doesn't need database access)

## Tests (deck name validation)

- [ ] An empty name is rejected with "Deck name is required"
- [ ] A spaces-only name is rejected with "Deck name is required"
- [ ] An 80-character name is accepted
- [ ] An 81-character name is rejected with "Deck name must be 80 characters or fewer"
- [ ] `"  Spanish  "` is accepted and returned as `"Spanish"`
- [ ] 80 emoji count as 80 characters and are accepted (characters are counted the way Postgres counts them)
