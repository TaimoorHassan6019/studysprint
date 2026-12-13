# StudySprint: PRD

**Status:** ready-for-agent

## Problem Statement

Students need to memorise question-and-answer facts: vocabulary, formulas, dates, definitions. Rereading notes is slow, and it treats every fact the same, so they waste time on facts they already know and don't review the ones they keep forgetting often enough. They need a quick way to write facts as flashcards and a study routine that shows the cards they're weakest on first.

**Users:** a student studying alone, on a laptop or phone. There are no accounts: everyone who opens the app uses the same shared set of decks.

## Solution

StudySprint is a small web app. A student creates a **deck** (e.g. "Spanish verbs") and adds **cards** to it, each with a question on the **front** and the answer on the **back**. In **study mode** the app shows each card's front once. The student types their answer, the app checks it against the back, and the card moves between five **Leitner boxes**: a right answer moves it up one box (to box 5 at most), and a wrong answer sends it back to box 1. Cards in lower boxes are always studied first, so the weakest cards come up first.

## User Stories

**Decks**
1. As a student, I want to create a deck with a name, so that I can group cards by subject.
2. As a student, I want to see all decks on the home page, so that I can pick one to work on.
3. As a student, I want to see how many cards each deck has, so that I know which decks are ready to study.
4. As a student, I want the newest deck at the top of the list, so that the deck I just created is easy to find.
5. As a student, I want a clear message when I leave the deck name blank, so that I know what to fix.
6. As a student, I want a clear message when a deck name is too long, so that I can shorten it.
7. As a student, I want spaces around a deck name removed automatically, so that names look tidy.

**Cards**
8. As a student, I want to open a deck and see all its cards, so that I can check what I've written.
9. As a student, I want to add a card with a front (question) and a back (answer), so that I can build up the deck.
10. As a student, I want each card to show which box it's in, so that I can see my progress.
11. As a student, I want a new card to start in box 1, so that new material comes up first.
12. As a student, I want a clear message when the front or back is empty, so that I don't save half a card.
13. As a student, I want a clear message when the front or back is too long, so that cards stay short enough to study.
14. As a student, I want to see every validation error at once, so that I can fix them all in one go.
15. As a student, I want my typed text kept when the form shows an error, so that I don't have to retype it.
16. As a student, I want a "Deck not found" page for a wrong or old link, so that I'm not shown a broken page.

**Study**
17. As a student, I want a Study button on the deck page, so that I can start a session.
18. As a student, I want the Study button disabled with "Add a card to start studying" when a deck has no cards, so that I don't open an empty session.
19. As a student, I want cards in lower boxes shown first, so that I practise my weakest cards first.
20. As a student, I want each card shown once per session, so that a session has a clear end.
21. As a student, I want to type my answer before seeing the back, so that I actually have to remember it.
22. As a student, I want capital letters, extra spaces and punctuation ignored when my answer is checked, so that "paris." counts as right for "Paris".
23. As a student, I want to see the correct answer after I check, so that I learn from mistakes.
24. As a student, I want an "I was right" button after a wrong verdict, so that a typo doesn't send a card I know back to box 1.
25. As a student, I want a right answer to move the card up one box, so that cards I know come up less often.
26. As a student, I want a wrong answer to send the card back to box 1, so that I practise it again soon.
27. As a student, I want each answer saved when I click Next card, so that leaving partway through keeps my progress.
28. As a student, I want a summary ("7 of 10 right") at the end, so that I know how the session went.
29. As a student, I want a Study again button, so that I can start a new session with the updated boxes.

**Running the app**
30. As a student, I want the app to work on my phone, so that I can study anywhere.
31. As the developer, I want the database reachable only from the server, so that nobody can read or change it straight from their browser.
32. As the developer, I want a clear setup message if the database keys are missing, so that a misconfigured deploy is easy to diagnose.

## Acceptance Criteria

**Decks**
- Saving a deck with an empty or spaces-only name shows "Deck name is required" and saves nothing.
- Saving an 81-character name shows "Deck name must be 80 characters or fewer"; an 80-character name is saved.
- `"  Spanish  "` is saved as `"Spanish"`.
- After a deck is saved it appears at the top of the home page list showing "0 cards".

**Cards**
- Saving a card with an empty or spaces-only front shows "Front is required".
- Saving a card with an empty or spaces-only back shows "Back is required".
- Saving a card with a 201-character front shows "Front must be 200 characters or fewer"; the same applies to the back ("Back must be 200 characters or fewer").
- A card with a 200-character front and a 200-character back is saved.
- When both fields are empty, both messages show.
- A saved card appears in the deck's list in box 1, and the deck's count on the home page goes up by one.
- Opening a deck link with an ID that doesn't exist, or isn't a valid ID, shows "Deck not found".

**Study**
- On a deck with 0 cards, the Study button is disabled and the page shows "Add a card to start studying".
- With cards in boxes 3, 1 and 2, the first card shown is the box-1 card.
- With two cards in the same box, the older card is shown first.
- The back is hidden until the student clicks Check.
- Typing `" paris "` or `"Paris."` for the back "Paris" shows **Correct**; `"Pariss"`, an empty answer or `"..."` shows **Not quite**.
- After Check, the correct back is shown.
- **I was right** appears only after a Not quite verdict, and clicking it changes the verdict to Correct.
- Clicking Next card saves the card's new box: a card in box 2 answered right moves to box 3, a card in box 5 answered right stays in box 5, and a card in box 4 answered wrong moves to box 1.
- After the last card the summary shows "X of Y right", counting overridden answers as right.
- Study again starts a new session, ordered by the newly saved boxes.

**Security and deploy**
- No `.env` file and no secret key is ever tracked by git.
- No browser-side code imports the database code, and the secret key is read only in server-only code.
- The live Vercel URL lets a student create a deck, add cards and study.

## Leitner Rules

1. There are 5 boxes, numbered 1 to 5. Every new card starts in box 1.
2. **Right answer:** the card moves up one box, to box 5 at most (`new box = min(box + 1, 5)`).
3. **Wrong answer:** the card goes back to box 1, from any box.
4. **Session order:** all cards in the deck, sorted by box (lowest first), then by creation time (oldest first). The order is worked out once, when the session starts.
5. **One pass:** every card is shown exactly once per session; a missed card doesn't come back in the same session.
6. **When the move is saved:** when the student clicks Next card (or See results), using the final verdict, including an "I was right" override. The server works out the new box from the card's saved box, so the browser never sends a box number.

## Answer Matching Rules

`normalize(text)`: make it lowercase → remove every character that isn't a letter, number or whitespace (Unicode-aware) → turn every run of whitespace into one space → trim.

An answer is **right** when `normalize(typed)` isn't empty and equals `normalize(back)`. There's no tolerance for typos; the "I was right" button covers those.

## Data Model

Postgres in Supabase. Row level security is on for both tables, with no policies, so only the server (using the secret key) can read or write.

**decks**

| Column | Type | Rules |
|---|---|---|
| id | uuid | primary key, generated |
| name | text | required, 1–80 characters |
| created_at | timestamptz | defaults to now |

**cards**

| Column | Type | Rules |
|---|---|---|
| id | uuid | primary key, generated |
| deck_id | uuid | required, references decks; deleting a deck deletes its cards |
| front | text | required, 1–200 characters |
| back | text | required, 1–200 characters |
| box | int | required, 1–5, defaults to 1 |
| created_at | timestamptz | defaults to now |

## Implementation Decisions

- **Stack:** Next.js App Router with TypeScript, Tailwind, Supabase Postgres via the official JavaScript client, Vitest. Deployed on Vercel.
- **Three pages:** the deck list with a "New deck" form; the deck page with its cards, an "Add card" form and the Study button; the study page.
- **Server-only data access:** every database read and write happens in server code (server components and server actions), using the project URL and secret key from environment variables. The database module is marked server-only, so the build fails if browser code imports it.
- **Validation on the server:** server actions trim and validate input with the same pure functions the tests cover, then save the trimmed values. Characters are counted by Unicode code point, the same way Postgres counts them, so the app and the database agree on lengths.
- **Saving study answers:** a server action takes a card ID and whether the answer was right, reads the card's saved box, applies the Leitner move and saves it.
- **Missing configuration:** if either environment variable is missing, pages show a setup message naming the missing variables instead of crashing.
- **Pages render on every request** (no build-time pre-rendering), so the build never needs database access.
- **UI:** a single visual direction (Swiss style from the `frontend-design` skill), mobile first.

## Testing Decisions

- A good test checks behaviour you can see from the outside (inputs and outputs, or what's on screen), never internal details, so the code can be refactored without breaking the tests.
- **Pure function tests**, the main test seam: deck name validation, card validation, the Leitner move, session order, answer matching, and the session summary. These cover every acceptance criterion above that doesn't need a database.
- **Secrets guard tests:** check the git-tracked files for `.env` files and real-looking secret keys, check that `.gitignore` covers `.env*`, and check that browser code never reaches the database module or the secret key.
- **Screen tests** (React Testing Library in jsdom): the study card hides the answer until Check, shows it after, shows "I was right" only after a wrong verdict, the empty-deck Study button, the add-card form showing server errors, and labelled inputs. Server actions are mocked in these tests.
- No database tests: the database work is thin and gets checked by hand on the live site.
- There are no earlier tests in the codebase to copy from (it's a new project).

## Out of Scope

- Login, accounts, sharing, or keeping one browser's data separate from another's
- Editing or deleting decks or cards (deleting a deck is a stretch goal)
- Images, rich text, import/export
- Statistics pages, charts, streaks, reminders
- Typo-tolerant answer matching beyond the rules above
- A time-based Leitner schedule (higher boxes reviewed every N sessions, or due dates)
- Any paid service or API key other than Supabase

## Further Notes

**Known limitations**
- All data is shared: anyone with the live URL can see and change every deck.
- Because punctuation is removed, "3.14" counts as a match for "314".
- A card whose back is only punctuation (e.g. `?!`) can only be counted right with "I was right".
- If the student leaves before clicking Next card, the answer on screen isn't saved.
- Supabase pauses free projects after a period with no activity; restore the project from the Supabase dashboard.

The decisions behind this PRD, including the grilling record, are in `docs/studysprint-decisions.md`.
