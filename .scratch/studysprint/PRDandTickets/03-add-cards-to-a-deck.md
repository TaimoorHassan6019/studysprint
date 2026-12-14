# 03: Add cards to a deck

**What to build:** Clicking a deck on the home page opens its deck page, showing the deck name, every card (front, back and current box, oldest first), an "Add card" form, and a Study button. New cards are validated on the server, saved in box 1, and appear straight away. Bad or old deck links show "Deck not found".

**Blocked by:** 01 (Create and list decks)

**Status:** ready-for-agent

- [ ] Each deck on the home page links to its deck page
- [ ] The deck page lists every card with its front, back and box number, oldest first
- [ ] A valid card is trimmed, saved in box 1, and appears in the list; the home page count goes up by one
- [ ] Invalid cards show the exact error message under each field, the typed text is kept, and nothing is saved
- [ ] A deck ID that doesn't exist, or isn't a valid ID, shows "Deck not found"
- [ ] The Study button links to the study page; with 0 cards it's disabled and the page shows "Add a card to start studying"

## Tests (card validation)

- [ ] An empty front is rejected with "Front is required"
- [ ] A spaces-only front is rejected with "Front is required"
- [ ] An empty back is rejected with "Back is required"
- [ ] A 201-character back is rejected with "Back must be 200 characters or fewer"
- [ ] A 201-character front is rejected with "Front must be 200 characters or fewer"
- [ ] A 200-character front and a 200-character back are accepted
- [ ] When both fields are empty, both errors are returned
- [ ] Accepted values come back trimmed
