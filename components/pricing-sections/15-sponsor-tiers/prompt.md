# Sponsor Tiers pricing section

Build the sponsorship section for Tessera, a fictional open source charting library. Four sample monthly tiers ($5, $25, $100, $500) climb a vertical ladder, each rung saying what the sponsor gets. Beside it, a panel takes a custom amount and shows how each dollar splits between maintainer time, docs and test runs. Choosing a rung or typing an amount lights coral rungs from the bottom up to your level: you see what your money buys and where it goes.

## Composition

- `<section class="sp" aria-labelledby="sp-title">` on dark slate, content capped at 1120px.
- 900px and up: two columns, `7fr` and `5fr`. Left: h2 "Keep Tessera drawing charts", a lede, "Sample tiers in US dollars. Each rung includes the perks below it.", the How often radio group (Monthly, One time), then the ladder. Right: a sticky rounded panel with the custom amount field, "Where $25 goes" with a "Sample split" note, a three-part bar, a definition list of the parts, a summary sentence and the action.
- The ladder is a fieldset with two 4px rails on its left edge. Each tier is a full-width label: mono amount (with "a month" under it), tier name and perk. A 6px rung joins the rails level with each row. $500 sits at the top and $5 at the bottom, so arrow keys move the way they look.
- Under 900px: one column, the panel follows the ladder and is not sticky. Under 600px: rails tighten and each rung stacks.

## Art direction

- Tokens with the `sp` prefix: page oklch(20% 0.018 255), slate oklch(24% 0.02 255), panel oklch(28.5% 0.022 255), raised oklch(33% 0.024 255), rail oklch(46% 0.02 255), text oklch(95.5% 0.008 90), muted oklch(79% 0.012 250), coral oklch(73% 0.15 33), ink on coral oklch(22% 0.035 30), docs oklch(86% 0.02 90).
- Overpass 400, 600 and 800 for text; Overpass Mono 500 and 700 for every amount. Heading 32 to 52px, weight 800; rung amounts 32px.
- Coral is rationed: lit rungs, the reached tier's name and edge, the maintainer-time segment, focus, errors and the action.

## Interaction

- Tiers are native radios with arrow keys. Choosing one clears the custom field.
- The custom field is a text input (`inputmode="decimal"`, "$" prefix). Valid input (up to two decimals, $1 to $100,000; "$" and commas allowed) unchecks the tiers and takes over. Invalid input shows an inline error with `aria-invalid`, and the action becomes a non-link "Choose an amount first". Clearing the field falls back to the checked tier.
- Every tier at or below the amount is lit: its coral rung scales in from the left with a 70ms stagger, bottom first. The highest reached tier gets a raised background and coral name.
- The split uses largest-remainder rounding in cents, so the parts always add up ($7.33 splits into $4.76, $1.47 and $1.10).
- Monthly: "$25 a month comes to $300 a year, with Supporter perks." One time: "A one-time $25 gift, with Supporter perks for a month." Under $5 there are no perks. The action reads "Sponsor $25 a month" or "Give $25 once".

## Accessibility and fallbacks

- The ladder fieldset has a visually hidden legend; each rung is one label, so the whole row is the target, with a coral outline when its radio has keyboard focus.
- The input has a visible label and `aria-describedby` for the hint and error.
- One polite status region announces amount, perks and split, debounced by 300ms.
- Focus rings are 3px coral and instant; targets are at least 44px.
- Reduced motion: rungs light instantly, no fades or presses.
- Without JavaScript the frequency control, custom field and radios are hidden (gated by `[data-js]`), a line says "Showing the Supporter tier at $25 a month", and the $25 split is complete.

## Content

Tessera, tier names, perks, amounts and the 65, 20 and 15 percent split are sample content. Keep the split labelled sample until it reflects real accounts.

## Dependencies

Google Fonts: Overpass (400, 600, 800) and Overpass Mono (500, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `cents`, `monthly` and the raw input in state; use the pure `tierFor`, `splitCents` and `parseAmount` functions; build the checkout link from amount and frequency.
- Vue: the same with refs and computed values.
- Plain HTML: paste and edit `TIERS`, `SPLIT` and the rung markup together.
- Map the `--sp-*` tokens to yours and keep selectors under `.sp`. Never show a sponsor count you cannot verify.

## Acceptance checks

- [ ] Default shows $25 monthly: $16.25, $5.00 and $3.75, and "$300 a year".
- [ ] Choosing $100 lights three rungs and names Sustainer.
- [ ] Typing 7.33 lights the $5 rung and splits to $4.76, $1.47 and $1.10.
- [ ] Typing 0.50 shows "The minimum is $1." and disables the action.
- [ ] One time changes "a month" to "once" on every rung and the action.
- [ ] Arrow keys move between rungs in the direction they appear.
- [ ] With scripting off the $25 tier, split and summary are readable.
- [ ] No horizontal scroll from 320px to 1920px.
