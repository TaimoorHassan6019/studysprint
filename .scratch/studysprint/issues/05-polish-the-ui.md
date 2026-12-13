# 05: Polish the UI

**What to build:** All three pages restyled in one visual direction from the `frontend-design` skill, the **Swiss** style: a white or `#F7F7F8` background, one Swiss sans-serif family, a single accent colour, hairline rules and a visible grid, and box numbers set as large numerals. Study mode shows one large card in the centre. Everything works on a phone. Screen tests are written *before* the restyle, so if the restyle breaks a button, a test fails.

**Blocked by:** 01 (Create and list decks), 03 (Add cards to a deck), 04 (Study a deck with Leitner boxes)

**Status:** ready-for-agent

- [ ] One style (Swiss) is used on all three pages; the plan names its palette, font and the one standout design touch
- [ ] Study mode shows one large card in the centre with clear Check, I was right and Next card buttons
- [ ] Works at 375 px phone width with no sideways scrolling
- [ ] Standard button and label text (no themed wording); no fabricated data
- [ ] No behaviour changes: `npm test`, `npm run lint` and `npm run build` all pass

## Tests (screen tests, written before the restyle)

- [ ] The study card shows the front and hides the back before Check
- [ ] After Check, the correct back is shown
- [ ] "I was right" appears only after a Not quite verdict
- [ ] On an empty deck the Study button is disabled and "Add a card to start studying" is shown
- [ ] The add-card form shows the error message the server returns
- [ ] Every input on the add-card and study screens has a label
