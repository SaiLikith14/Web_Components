# Seat Stepper pricing section

Build the pricing section for Huddle, a team chat tool billed per seat. A large team-size stepper and a Monthly or Annual switch sit above three plans laid out as horizontal ledger rows, not cards. Every row shows the per-seat price and the real total for your team, and plans with a seat minimum say plainly how many seats they need. You type your headcount once and read the whole bill.

## Composition

- `<section class="ss" aria-labelledby="ss-title">` inside `<main>`, warm grey paper, content capped at 1120px and centred.
- Top block, two columns from 1024px: the h2 ("Pay per person, see the whole bill"), a lede and "Sample prices in US dollars, before tax." on the left; the controls bottom-aligned on the right: Team size (minus, number input, plus, "seats", a "From 1 to 500" hint with a talk-to-us link) and the Billing segmented radio group. A 3px ink rule closes the block.
- Desktop ledger: a quiet header line (Plan, Includes, Per seat, Your team, Choose), then three rows on a `1.2fr 1.5fr 1fr 1.1fr 14rem` grid: name, description and seat minimum; three features; per-seat price; team total with the saving under it; the action.
- Under 1024px each row becomes two lines (name, per seat, total; then features and a right-aligned action). Under 600px controls stack full width and rows stack, with per seat and total side by side and a full-width action.

## Art direction

- Tokens with the `ss` prefix: paper oklch(95.5% 0.007 75), page oklch(97.5% 0.004 75), band oklch(92.5% 0.01 75), ink oklch(23% 0.012 60), muted oklch(44% 0.012 60), rule oklch(83% 0.01 70), tangerine oklch(75% 0.16 55), deep tangerine oklch(50% 0.15 45).
- Urbanist 400 to 800. Heading 36 to 60px, weight 800, balanced. The seat number is the hero: 44px, weight 800, tabular figures, in a pill stepper with a 2px ink border. Team totals 40px; per-seat prices 28px.
- Tangerine fills only the Business action. Deep tangerine draws the feature dashes, the focus ring and an unmet minimum note.

## Interaction

- Seats: minus and plus step by one and repeat after a 420ms hold; the input takes typing, Arrow Up and Down, and Page Up and Down for steps of ten. Values clamp to 1 through 500 on blur or Enter; out-of-range typing marks the input invalid without re-pricing. Minus disables at 1, plus at 500.
- Billing: native radios styled as a segmented control, with arrow keys.
- Every change recomputes every row in cents. Monthly total = monthly rate x seats. Annual total = annual rate x seats x 12. Saving = (monthly - annual) x seats x 12, shown as "Annual saves $216 a year" or "Saving $216 a year".
- When the team is below a plan's minimum, the row dims, prices the minimum ("a month at the 50-seat minimum"), and the action becomes a dashed non-link "Needs 50 seats or more". It returns to "Choose Enterprise" once the count is high enough.
- Changed figures tick in with a 260ms fade and 4px rise.

## Accessibility and fallbacks

- Stepper buttons are labelled ("Add a seat", "Remove a seat") with `aria-controls`; the input has a visible label and `aria-describedby` for its unit and range.
- One `role="status"` region announces seats, billing and each plan's total, debounced by 300ms.
- Focus rings are 3px deep tangerine and instant; targets are at least 52px tall.
- Reduced motion: no tick, no hover lift.
- Without JavaScript the controls are hidden (gated by `[data-js]`), a line says "Prices shown for 12 seats, billed monthly", and the rows show correct 12-seat totals.

## Content

Huddle, the plans (Team, Business, Enterprise), their per-seat rates ($8 and $6.50, $14 and $11.50, $22 and $18), minimums (none, 10, 50), descriptions and features are placeholders, labelled as sample US dollars.

## Dependencies

Google Fonts: Urbanist (400, 500, 600, 700, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `seats` and `billing` in state, derive rows with the pure `quote(plan, seats, billing)` function, and debounce the announcement in an effect.
- Vue: a computed list of quotes from two refs.
- Plain HTML: paste the file and edit the `PLANS` object with the matching row markup.
- Map the `--ss-*` tokens onto your own tokens, keep every selector under `.ss`, and pass seats and billing to your checkout.

## Acceptance checks

- [ ] 12 seats monthly shows $96, $168 and $1,100 (Enterprise at its 50-seat minimum).
- [ ] 12 seats annual shows $936, $1,656 and $10,800, saving $216, $360 and $2,400.
- [ ] Below 10 seats Business reads "Needs 10 seats or more" and is not a link.
- [ ] Holding plus repeats; plus disables at 500, minus at 1.
- [ ] Typing 600 and leaving the field sets 500.
- [ ] A screen reader hears one summary after changes stop.
- [ ] No horizontal scroll from 320px to 1920px.
- [ ] With scripting off, the 12-seat monthly prices are complete.
