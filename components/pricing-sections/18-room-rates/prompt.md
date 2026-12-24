# Room Rates pricing section

Build the rooms and rates section for The Larch Inn, a country inn. Three room types (Cosy double, Garden room, Loft suite) are vertical serif tabs, like entries in a register. For the selected room, a strip shows sample nightly rates for tonight and the next six nights, with Friday and Saturday higher. Pick an arrival night, set the nights, add breakfast: the stay lights up in brass and the total adds itself up. Warm and clear, with rates labelled as samples, not live availability.

## Composition

- `<section class="rr" aria-labelledby="rr-title">` inside `<main>`, content capped at 1200px.
- 1024px and up: a `5fr 7fr` grid. The left side is sticky: a brass larch-sprig line drawing, the `h2`, a lede, the sample note, then the tablist (72px rows, name left and "from $145 a night" right, 1px rules). The right side holds the room panel, then the planner.
- Under 1024px: one column. The tabs stay a vertical list of 56px rows.
- Room panel: 1px ink rule above, the room name (`h3`), one descriptive sentence, and a `<dl>` with the Sunday to Thursday and Friday and Saturday rates.
- Planner: a heading naming the room, a note, the 7-night strip (one bordered row of 7 cells, at least 46px each, scrolling sideways only below 322px), the controls row (nights stepper, breakfast checkbox), then the summary. From 768px the summary puts the dates and lines on the left, and the total and Book button on the right.

## Art direction

- Tokens: `--rr-birch` oklch(97% 0.008 95), `--rr-birch-2` oklch(93.5% 0.014 95), `--rr-forest` oklch(32% 0.065 155), `--rr-forest-2`, `--rr-ink` oklch(24% 0.035 155), `--rr-ink-soft` oklch(42% 0.03 155), `--rr-rule` oklch(80% 0.02 120), `--rr-brass` oklch(70% 0.11 78), `--rr-brass-wash` oklch(90% 0.055 85), with forest-safe text tokens.
- DM Serif Display for the h2 (40 to 68px), room names, tab names, strip dates and the total. DM Sans 400, 500 and 700 for text.
- The selected tab is forest green with a 4px brass edge. In the strip, the check-in night is forest, the following nights of the stay are a brass wash, and both carry a 4px brass underline.
- The forest Book button is the only primary button. Room-level links (shown only without the script) are outline buttons.

## Interaction

- Tabs: automatic activation; all four arrows wrap, Home and End jump. Hidden panels use `hidden`, backed by `.rr-room[hidden] { display: none }`. A new panel fades up 6px in 300ms.
- Strip: native radios, one per night, built from today with `Intl.DateTimeFormat`. Rates switch with the room.
- Nights: a stepper from 1 to 7, capped at the nights left in the sample week from the chosen check-in (check in on the 5th night and you can stay 3). The note says so when the cap applies.
- Breakfast: $18 per person for two guests, so $36 a morning, one morning per night.
- Summary: dates from check-in to check-out, weeknights at the weekday rate, weekend nights at the weekend rate, the breakfast line, and the total. The Book button names the room.

## Accessibility and fallbacks

- Each strip radio has a full label ("Tonight, Tuesday, December 22, $145"), and weekend nights add "weekend rate".
- Every change is announced once through a single polite live region, debounced 300ms.
- Focus rings are 2px forest, instant. Stepper buttons are 44px and disable at their limits.
- Reduced motion: no panel or total fade, no press.
- Without JavaScript all three rooms show with their rates and their own Book links. The tabs and the planner are gated by `[data-js]`.

## Content

`ROOMS`, `WEEKEND_NIGHTS`, `BREAKFAST_PER_PERSON` and `GUESTS` are sample data. The inn's name, the room copy and the `#book-*` anchors are placeholders. Keep "Sample rates in US dollars, not live availability".

## Dependencies

Google Fonts: DM Serif Display (400) and DM Sans (400, 500, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `{ room, start, nights, breakfast }` in state and derive the summary with the pure `stay()`. Build the strip on the client, or pass "today" from the server in the inn's time zone. Keep the sample label until real availability is wired in.
- Vue: the same, with computed properties. Plain HTML: paste and edit the constants.
- Map the `--rr-*` tokens onto your own and keep every selector under `.rr`.

## Acceptance checks

- [ ] Garden room from Thursday, Dec 24, 2026 for 3 nights with breakfast totals $748 ($180 + $230 + $230 + $108).
- [ ] Loft suite for 7 nights from Tuesday, Dec 22 totals $1,940.
- [ ] A stay that crosses a month or year end gets the right check-out date.
- [ ] Choosing a late check-in lowers the nights cap and clamps the nights.
- [ ] The tabs work with arrows, Home and End, and only one panel shows.
- [ ] One announcement per change.
- [ ] No horizontal page scroll at 320px or 390px.
- [ ] With scripting off, every room and rate is readable.
