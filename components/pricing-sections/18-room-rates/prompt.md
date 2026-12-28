# Room Rates pricing section

Build the rooms and rates section for The Larch Inn, a country inn. Three rooms (Cosy double, Garden room, Loft suite) are vertical tabs with a small photo each. The chosen room shows a large photo, a sentence and its two rates. Below it, choose any arrival date up to a year ahead on a seven-night strip, set the nights, add breakfast: the stay lights up in brass and the total adds itself up beside the Book button. It suits inns, guest houses, campsites, boats and holiday homes. Warm and clear, with rates labelled as samples, not live availability.

## Composition

- `<section class="rr" aria-labelledby="rr-title">` inside `<main>`, content capped at 1200px.
- 1024px and up: a `4fr 7fr` grid. Left: the `h2`, a lede, the tablist (80px rows: a 96px photo, the name, “from $145”, 1px rules), then the sample note with the photo credits. Right: the room panel, then the planner. At 1280x800 the photo, the strip, the total and the Book button are all visible.
- Under 1024px: one column. The tabs stay a vertical list of 72px rows.
- Room panel: the photo (8:3 from 768px, 3:2 on phones, `object-fit: cover`), then the room name (`h3`) and one sentence beside a `<dl>` with the Sunday to Thursday and Friday and Saturday rates.
- Planner: “Arrive on” with a native date field and two buttons for a week earlier or later, the 7-night strip (one bordered row of 7 cells, at least 46px each, scrolling sideways only below 322px), the controls row (nights stepper, breakfast checkbox), then the summary. From 768px the summary puts the dates and lines on the left, then the total, then the Book button.

## Art direction

- Tokens: `--rr-birch` oklch(97% 0.008 95), `--rr-birch-2` oklch(93.5% 0.014 95), `--rr-forest` oklch(32% 0.065 155), `--rr-forest-2`, `--rr-ink` oklch(24% 0.035 155), `--rr-ink-soft` oklch(42% 0.03 155), `--rr-rule` oklch(80% 0.02 120), `--rr-brass` oklch(70% 0.11 78), `--rr-brass-wash` oklch(90% 0.055 85), with forest-safe text tokens.
- DM Serif Display for the h2 (40 to 68px), room names, tab names, strip dates and the total. DM Sans 400, 500 and 700 for text.
- The selected tab is forest green. In the strip, the check-in night is forest, the following nights of the stay are a brass wash, and both carry a 4px brass underline.
- The forest Book button is the only primary button. Room-level links (shown only without the script) are outline buttons.

## Interaction

- Tabs: automatic activation; all four arrows wrap, Home and End jump. Hidden panels use `hidden`, backed by `.rr-room[hidden] { display: none }`. A new panel fades up 6px in 300ms.
- Names, photos, rates, the currency sign and the breakfast price are read from the page. The nights that cost the second rate are in `data-weekend` (0 is Sunday).
- Strip: native radios, one per night, starting tonight, with `Intl.DateTimeFormat`. Rates switch with the room.
- Later dates: the date field takes any day up to a year ahead and moves the strip to it. The two arrow buttons turn the strip a week at a time without changing the stay.
- Nights: a stepper from 1 to 14. A stay may run past the end of the strip.
- Breakfast: $36 a morning for two, one morning per night.
- Summary: dates from check-in to check-out, one line per rate, the breakfast line, and the total. The Book button names the room.

## Accessibility and fallbacks

- Each strip radio has a full label ("Tonight, Tuesday, December 22, $145").
- Every change is announced once through a single polite live region, debounced 300ms.
- Focus rings are 2px forest, instant. Stepper and week buttons are 44px and disable at their limits.
- Reduced motion: no panel or total fade, no press.
- Without JavaScript all three rooms show with their photos, rates and their own Book links. The tabs and the planner are gated by `[data-js]`.

## Content

The inn's name, the rooms, the rates and the `#book-*` anchors are placeholders. Keep "Sample rates in US dollars, not live availability" until real availability is wired in.

To make it yours: type over the heading and, in each `<article>`, the room name, the sentence and the two rates (any currency sign works), and change the `src` and `alt` of its photo. The tabs, the small photos and the sums follow. Add or remove an `<article>` to change the number of rooms.

## Dependencies

Google Fonts: DM Serif Display (400) and DM Sans (400, 500, 700). Three photos linked from `images.unsplash.com`, credited on the page. No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `{ room, week, start, nights, breakfast }` in state and derive the summary with the pure `stay()`. Build the strip on the client, or pass "today" from the server in the inn's time zone. Keep the sample label until real availability is wired in.
- Vue: the same, with computed properties. Plain HTML: paste and edit the words.
- Map the `--rr-*` tokens onto your own and keep every selector under `.rr`.

## Acceptance checks

- [ ] Garden room from a Thursday for 3 nights with breakfast totals $748 ($180 + $230 + $230 + $108).
- [ ] Loft suite for any 7 nights totals $1,940.
- [ ] A date three months ahead can be chosen, and the strip shows it.
- [ ] A stay that crosses a month or year end gets the right check-out date.
- [ ] The tabs work with arrows, Home and End, and only one panel shows.
- [ ] One announcement per change.
- [ ] No horizontal page scroll at 320px or 390px.
- [ ] With scripting off, every room and rate is readable.
