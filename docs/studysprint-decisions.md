# StudySprint: decisions from /grill-me

Recorded 2026-12-13. This is the input for `/mattpocock-skills:to-spec`. Every rule below is meant to be copied into the PRD exactly as written.

## Problem and users
Students need to memorise question-and-answer facts, and to review the ones they keep getting wrong more often than the ones they know. In StudySprint you create a deck, add cards (question on the front, answer on the back), and study the deck using Leitner boxes. Everyone uses one shared space, with no accounts. The MVP is kept tiny because it has to be built in 2 hours.

## Stack (fixed by the brief)
Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest, deployed on Vercel. Package manager: npm. No login, no AI, no paid APIs.

## Screens
1. **`/`** shows every deck with its name and number of cards, and has a "New deck" form at the top.
2. **`/decks/[id]`** shows the deck name and each card's front, back and current box, plus an "Add card" form and a "Study" button. When the deck has 0 cards, the Study button is disabled and the page shows "Add a card to start studying".
3. **`/decks/[id]/study`** shows one card at a time (rules below).

## Study session rules
1. When the study page opens, the order is worked out once: all cards in the deck, sorted by box (1 first, 5 last), and within the same box by `created_at`, oldest first.
2. A session shows every card exactly once. A missed card doesn't come back in the same session.
3. For each card the user sees the front, a text box and a **Check** button.
4. **Check** runs `checkAnswer(typed, back)`. The app then shows **Correct** or **Not quite**, along with the card's back (the correct answer).
5. If the answer was marked wrong, an **I was right** button appears. Clicking it changes the verdict to right.
6. **Next card** (on the last card, **See results**) saves the card's new box through a server action using the final verdict, then moves on.
7. How the box changes: right → `min(box + 1, 5)`; wrong → `1`.
8. After the last card, a summary says "X of Y right" (overridden answers count as right) and offers a **Study again** button. Study again starts a new session ordered by the boxes just saved.
9. If the user leaves partway through, every card already moved past with Next card is saved. The answer to the card on screen is not.

## Answer matching
`normalize(s)`: make everything lowercase → remove every character that isn't a letter, number or whitespace (Unicode-aware) → turn every run of whitespace into one space → trim.

An answer is **right** when `normalize(typed)` isn't empty and equals `normalize(back)`. There's no tolerance for typos; the **I was right** button handles those.

| Typed | Back | Result |
|---|---|---|
| `Paris` | `Paris` | right |
| ` paris ` | `Paris` | right |
| `Paris.` | `Paris` | right |
| `Pariss` | `Paris` | wrong (the user can override) |
| *(empty)* | `Paris` | wrong |
| `...` | `Paris` | wrong (normalizes to empty) |

## Validation (on the server)
Trim spaces before checking, and save the trimmed value. Characters are counted the same way Postgres `char_length` counts them (`[...s].length`), so the app and the database always agree.

| Field | Empty after trim | Too long |
|---|---|---|
| Card front (max 200) | "Front is required" | "Front must be 200 characters or fewer" |
| Card back (max 200) | "Back is required" | "Back must be 200 characters or fewer" |
| Deck name (max 80) | "Deck name is required" | "Deck name must be 80 characters or fewer" |

Exactly 200 characters (80 for a deck name) is accepted, and one more is rejected. Decks with the same name and identical cards are both allowed.

## Data model (from the brief)
```sql
create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz default now()
);

alter table decks enable row level security;
alter table cards enable row level security;
```

## Data access
Every read and write goes through server code (server actions) using `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`. RLS is on with no policies, so the browser never talks to Supabase directly.

## Out of scope
- Login, accounts, sharing, or keeping one browser's data separate from another's
- Editing or deleting decks or cards (deleting a deck is a stretch goal)
- Images, rich text, import/export
- Statistics pages, charts, streaks, reminders
- Typo-tolerant answer matching (anything beyond the rules above)
- A time-based Leitner schedule (higher boxes reviewed every N sessions, due dates)
- Any paid service or API key other than Supabase

## Known limitations
- All data is shared: anyone with the live URL can see and change every deck.
- Punctuation is removed when answers are checked, so "3.14" matches "314".
- A card whose back is only punctuation (e.g. `?!`) can only be counted right with **I was right**.
- If the user leaves before clicking Next card, the answer on screen isn't saved.
- Supabase pauses free projects after a period with no activity.

## Test seams (pure functions)
- `moveCard(box, isRight) → box`
- `orderForSession(cards) → cards`
- `checkAnswer(typed, back) → boolean`
- `validateCard({ front, back }) → errors`
- `validateDeckName(name) → error | null`

Minimum tests (the first 6 are required by the brief):
1. A card in box 2 answered right moves to box 3
2. A card in box 5 answered right stays in box 5
3. A card in box 4 answered wrong moves to box 1
4. Given cards in boxes 3, 1, 2, the first card is the box-1 card
5. A card with an empty front is rejected with "Front is required"
6. A card with a 201-character back is rejected
7. Two cards in the same box: the older one comes first
8. `" paris "` and `"Paris."` both match `"Paris"`
9. An empty typed answer is wrong
10. A front of only spaces is rejected with "Front is required"
11. A front of exactly 200 characters is accepted

## Note for ticket 4 (UI)
The installed `frontend-design` skill (from Ilm-Alan) makes you pick one of 8 fixed styles and bans cream backgrounds, so the brief's "warm off-white" prompt doesn't fit it. Swiss is the closest match to "calm study app, one strong accent colour": a white or `#F7F7F8` background, one accent colour, one sans-serif font. Name that style in the ticket 4 prompt.

## Grilling record
| # | Question | Recommended | Chosen |
|---|---|---|---|
| 1 | What is one study session? | One pass, lowest box first | One pass ✔ |
| 2 | How is right/wrong decided? | User grades themselves (flip, then Got it / Missed it) | **Typed answer, checked by the app** ✘ |
| 3 | Shared data with no login? | Accept, list as a limitation | Accept ✔ |
| 4 | Validation edge cases | Trim, exact messages, 80-char deck names, duplicates allowed | All four ✔ |
| 5 | Screens | Three pages | Three pages ✔ |
| 6 | How strict is answer matching? | Ignore case, spaces, punctuation | Same ✔ |
| 7 | Can a wrong verdict be overridden? | Show answer + I was right | Same ✔ |
| 8 | When is progress saved? | After each answer | Same ✔ |

**Disagreement (reflection question 1):** I recommended letting students grade themselves, and I chose typed answers checked by the app instead, because: _write your reason here_.
