# Review Ledger testimonials section

Build a product reviews section for Loam, a garden tools shop, kept like a ruled ledger: eight sample reviews of one trowel, each a row with its date in the margin, stars, a title, the text, the reviewer and a "Verified purchase" mark. Beside them, an average and breakdown computed from the rows. Chips filter and a select sorts. A shop's honest book, not a widget.

## Composition

- `<section class="rl" aria-labelledby="rl-title">` on white, content capped at 1200px.
- 900px and up: two columns, a 320px summary and the ledger, 72px apart. Summary, sticky at 32px: the product line, the h2 "What gardeners wrote about the trowel", the average block under a 4px soil rule (a large "4.1", five stars partly filled to the average, "Average of the 8 sample reviews shown, out of 5"), the breakdown list (5 to 1 stars, a bar, a count) and the sample label.
- Ledger: a filter form (Rating chips with counts, Topic chips, Sort select), the count line over a 4px soil rule, then the `<ol>` of rows separated by hairlines. Each row is a grid: a 104px date column, then the `<figure>`, itself a grid of the main text and a 200px reviewer column at 1100px and up.
- Under 1100px the reviewer drops under the text. Under 900px one column, summary first and not sticky. Under 600px the date sits above the stars and the legends stack above their chips.

## Art direction

- Tokens, `rl` prefix: paper oklch(99.4% 0.004 85), ink oklch(24% 0.02 60), soil oklch(36% 0.055 55), on-soil oklch(98.5% 0.008 85), muted oklch(45% 0.025 60), rule oklch(87% 0.018 70), track oklch(93.5% 0.014 75), leaf oklch(45% 0.11 142), leaf-tint oklch(95% 0.035 142), amber oklch(64% 0.15 62), star-off oklch(87% 0.025 75).
- Source Sans 3 400 to 800. Heading 32 to 44px, weight 800 in soil brown; review titles 19px bold; body 17px; dates in tabular figures.
- Stars are one SVG path reused with `<use>`, amber for on and pale for off. Verified purchase is a leaf green tick and label. Selected chips fill in soil brown.

## Interaction

- The script computes the tally, the average (`Intl.NumberFormat`, one decimal), the partial star fill (`clip-path` inset), the breakdown bars (`transform: scaleX(share)`) and the chip counts from the rows' `data-rating`, and disables any rating chip with no reviews.
- Rating and Topic are native radio groups (arrow keys work); Sort is a native select. Any change sorts the rows (newest by `data-date`, or highest rating then newest), hides the rows that don't match and updates the count line: "Showing 3 of 8 sample reviews for Durability, newest first".
- When nothing matches, the list hides and an empty state says "No sample reviews match 3 stars and Durability." with a "Clear filters" button that resets the form and focuses the first chip.

## Accessibility and fallbacks

- Each review is a `<figure>` with the text in a `<blockquote>` and the reviewer in a `<figcaption>`. Stars are `aria-hidden` with visually hidden text ("4 out of 5.").
- The count line is a polite status region, updated after a 120ms debounce and not on load.
- Chips are 44px tall with a 3px leaf focus ring; disabled chips are dashed and muted.
- Reduced motion: bars don't animate.
- Without JavaScript the form is hidden (`.rl:not([data-js]) .rl-tools`), all eight reviews and the static breakdown show, and the static numbers already match the rows.

## Content

Loam, the trowel, every review, reviewer, role and company, and the dates are samples for a fictional brand. Use only real, attributable reviews from customers who gave permission, show "Verified purchase" only when your order system confirms it, and keep the visible label ("Sample reviews for a fictional brand...") or adapt it until you have real reviews. Keep the average and breakdown computed from the reviews you show, and say so.

## Dependencies

Google Fonts: Source Sans 3 (400, 600, 700, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep reviews as data and derive the tally, average and visible list with `useMemo` from `{ rating, topic, sort }` state; never store derived numbers.
- Vue: computed properties for the same.
- Plain HTML: paste the file and edit the rows; the script recomputes everything from `data-rating`, `data-topic` and `data-date`.
- Map the `--rl-*` tokens to yours and keep selectors under `.rl`.

## Acceptance checks

- [ ] The average reads 4.1 and the breakdown reads 4, 2, 1, 1, 0 for the sample rows.
- [ ] The 1 star chip is disabled.
- [ ] 5 stars shows 4 rows and the count line says so.
- [ ] 3 stars with Durability shows the empty state; Clear filters restores all 8.
- [ ] Highest rated puts the 5 star rows first, newest first among them.
- [ ] Without scripting all reviews are readable and the filters are hidden.
- [ ] The sample label is visible beside the average.
- [ ] No horizontal scroll from 320px to 1920px.
