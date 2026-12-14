# 04: Study a deck with Leitner boxes

**What to build:** The study page runs one session over a deck. Each card is shown once, lowest box first, then oldest first. For each card the student types an answer and clicks Check, sees **Correct** or **Not quite** plus the correct back, can click **I was right** to override a wrong verdict, and clicks **Next card**, which saves the card's new box. After the last card a summary shows "X of Y right", with a **Study again** button. The PRD's "Leitner Rules" and "Answer Matching Rules" sections define every rule exactly.

**Blocked by:** 03 (Add cards to a deck)

**Status:** ready-for-agent

- [ ] The session order is worked out once at the start: box ascending, then oldest first
- [ ] The back stays hidden until Check; after Check the verdict and the correct back are shown
- [ ] "I was right" shows only after Not quite and changes the verdict to Correct
- [ ] Next card (See results on the last card) saves the move through a server action that takes the card ID and whether the answer was right; the server works out the new box from the saved box
- [ ] If saving fails, an error shows and the student stays on the card to try again
- [ ] The summary shows "X of Y right" (overrides count as right); Study again starts a new session from the newly saved boxes
- [ ] After a session, the deck page shows the updated boxes

## Tests (Leitner move)

- [ ] Box 2, answered right → box 3
- [ ] Box 5, answered right → stays in box 5
- [ ] Box 4, answered wrong → box 1
- [ ] Box 1, answered wrong → stays in box 1

## Tests (session order)

- [ ] Cards in boxes 3, 1, 2 → the box-1 card comes first
- [ ] Two cards in the same box → the older one comes first
- [ ] An empty deck → an empty session

## Tests (answer matching)

- [ ] `" paris "` matches "Paris"
- [ ] `"Paris."` matches "Paris"
- [ ] An empty answer is wrong
- [ ] `"..."` is wrong (it normalizes to empty)
- [ ] `"Pariss"` is wrong

## Tests (summary)

- [ ] An overridden answer counts as right in "X of Y right"
