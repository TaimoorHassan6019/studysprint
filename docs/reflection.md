# StudySprint: Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**
Claude recommended self-grading (flip the card, then click "Got it" or "Missed it"). I chose typed answers that the app checks instead, because [write your reason here]. That choice led to two extra decisions: the answer check ignores case, extra spaces and punctuation, and an "I was right" button lets a typo be overridden.

**2. What did you cut from scope, and why?**
I cut login and accounts (all data is shared, and the PRD lists this as a known limitation), editing and deleting, images, statistics, and a time-based Leitner schedule. A session is one pass through the deck, lowest box first, which gives an exact rule I can test without extra database columns and fits the 2-hour budget.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**
The secrets-guard test: when a file containing a fake `sb_secret_` key was added to the repo, `npm test` failed and named the file. That's the exact mistake that zeroes the Git marks, and the test catches it before the file is committed.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**
CLAUDE.md holds this project's own rules (stack, commands, "the secret key is server-only", "tests first") and Claude reads them at the start of every session. A skill like tdd is a reusable recipe for one kind of job (red, green, refactor) that works in any project and only loads when the task needs it.

**5. Why must .env.local never be committed, and where do the keys live in production?**
It holds `SUPABASE_SECRET_KEY`, which bypasses row level security and gives full read and write access to the database, and anything pushed to a public GitHub repo should be treated as leaked. In production the keys live in Vercel → Project → Settings → Environment Variables, and only server code reads them.
