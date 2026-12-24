# Plan Finder pricing section

Build the pricing section for Shelfwise, an inventory tool for small shops. Instead of a feature grid, it asks three short questions: how many locations, whether they sell online, and whether they need purchase orders. Beside them sits a column of three plans (Corner, Market, Chain). As answers come in, the plan that covers them lights up in deep green and says, in plain words, why it fits. A shop assistant, not a sales funnel.

## Composition

- `<section class="pf" aria-labelledby="pf-title">` on pale mint, content capped at 1160px.
- 960px and up: two columns, `5fr` and `6fr`. Left: h2 "Three questions, one plan that fits your shop", a lede, then a `<form>` of three fieldsets separated by hairlines, each legend led by a numbered circle, with pill radio options. Under them a result line ("Suggested: Market, from 2 of 3 answers.") and a "Clear answers" reset button. Right: "Sample prices in US dollars a month, billed monthly.", the plans as an `<ol>`, and a "Show all 3 plans" toggle.
- Each plan is a white rounded block: name (with a "Fits your answers" pill when lit) and tagline top left, price top right, three features and the action below, the "Why this plan" list across the bottom.
- Under 960px: one column, questions first. Under 600px: plan blocks stack and the action spans the width.

## Art direction

- Tokens with the `pf` prefix: mint oklch(95.5% 0.035 165), mint strong oklch(90% 0.07 163), white oklch(99.5% 0.003 165), ink oklch(24% 0.03 170), muted oklch(41% 0.03 170), rule oklch(84% 0.035 165), green oklch(42% 0.1 158), on-green oklch(99% 0.01 158).
- Inclusive Sans 400, 600 and 700. Heading 32 to 52px bold; plan names 24px; prices 36px tabular.
- Deep green is the decision colour: answered step numbers, chosen options, the lit plan's 3px edge over stronger mint, and its action, which becomes the one filled button. Options are 2px ink outlines on white.

## Interaction

- Answers are native radios with arrow keys; every change re-runs `recommend(answers)`.
- Logic: each answer sets a minimum level. One shop is 0, 2 or 3 shops is 1, 4 or more is 2. Selling online or needing purchase orders sets 1. The suggestion is the plan at the highest level required; unanswered questions don't count.
- The lit plan lists one reason per answer ("Market covers up to 3 shops", "You can skip purchase orders") plus the computed difference from Corner ("$30 a month more than Corner"), fading in over 260ms.
- With a suggestion, other plans hide; "Show all 3 plans" (`aria-expanded`) brings them back, slightly dimmed, and then reads "Show only the suggestion".
- With no answers, all plans show equally and the toggle is hidden. "Clear answers" resets and focuses the first option.
- The lit fill is a pseudo-element whose opacity transitions.

## Accessibility and fallbacks

- Fieldsets with legends; step numbers are `aria-hidden`.
- One polite status region announces the suggestion, price and reasons, debounced by 300ms, only when the suggestion changes.
- The result line links to the suggested plan, useful on phones.
- Focus rings are 3px green and instant; targets are at least 44px.
- Reduced motion: no fades, turns or presses.
- Without JavaScript the questions are hidden (gated by `[data-js]`), a one-sentence guide replaces them, and all plans show.

## Content

Shelfwise, the plan names, taglines, features, reasons and the $19, $49 and $119 sample prices are placeholders. Keep the reasons true to your plan limits.

## Dependencies

Google Fonts: Inclusive Sans (400, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: hold the three answers in state, derive the suggestion with the pure `recommend` function, and keep `showAll` separate so it resets with the form.
- Vue: a reactive answers object and a computed suggestion.
- Plain HTML: paste the file; edit `PLANS`, the reasons and the plan markup together.
- Map the `--pf-*` tokens to yours and keep selectors under `.pf`. Express each question as "minimum level required" so the rule stays one `Math.max`.

## Acceptance checks

- [ ] With no answers, all plans show equally and no toggle appears.
- [ ] One shop, no online, no orders suggests Corner, "The lowest price we offer".
- [ ] Selling online suggests Market, "$30 a month more than Corner".
- [ ] 4 or more locations suggests Chain, "$100 a month more than Corner".
- [ ] "Show all 3 plans" reveals the others and updates `aria-expanded`.
- [ ] "Clear answers" resets and focuses the first option.
- [ ] With scripting off the guide and all plans are readable.
- [ ] No horizontal scroll from 320px to 1920px.
