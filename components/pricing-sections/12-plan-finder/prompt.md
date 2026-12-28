# Plan Finder pricing section

Build the pricing section for Shelfwise, an inventory tool for small shops. Instead of a feature grid, it asks three short questions: how many shops, whether they sell online, and whether they send orders to suppliers. Beside them sits a column of three plans (Corner, Market, Chain). As answers come in, the plan that covers them lights up in deep green and says, in plain words, why it fits. The other two stay in view with their prices and buttons. A shop assistant, not a sales funnel. Insurance, gyms, agencies and tutors only need other questions.

## Composition

- `<section class="pf" aria-labelledby="pf-title">` on pale mint, content capped at 1160px.
- 960px and up: two columns, `5fr` and `6fr`. Left: h2 "Three questions, one plan that fits your shop", a lede, then a `<form>` of three fieldsets separated by hairlines, each legend led by a numbered circle, with pill radio options. Under them a result line ("Fits so far: Market, from 2 of 3 answers.", then "Your plan is Market.") and a "Clear answers" reset button. Right: "Sample prices in US dollars a month, billed monthly.", and the plans as an `<ol>`. At 1280x800 all three buttons are visible before any answer.
- Each plan is a white rounded block: name (with a "Fits your answers" pill when lit) and tagline top left, price top right, three features and the action below, the reasons across the bottom once it is lit.
- Under 960px: one column, questions first. Under 600px: plan blocks stack and the action spans the width.

## Art direction

- Tokens with the `pf` prefix: mint oklch(95.5% 0.035 165), mint strong oklch(90% 0.07 163), white oklch(99.5% 0.003 165), ink oklch(24% 0.03 170), muted oklch(41% 0.03 170), rule oklch(84% 0.035 165), green oklch(42% 0.1 158), on-green oklch(99% 0.01 158).
- Inclusive Sans 400, 600 and 700. Heading 32 to 52px bold; plan names 24px; prices 44px tabular.
- Deep green is the decision colour: answered step numbers, chosen options, the lit plan's 3px edge over stronger mint, and its action, which becomes the one filled button. Options are 2px ink outlines on white.

## Interaction

- Answers are native radios with arrow keys; every change works out the plan again.
- Logic: each answer's `value` is the first plan that covers it, counted from 0 (one shop 0, 2 or 3 shops 1, 4 or more 2, selling online 1, supplier orders 1). The plan that fits is the highest value given; unanswered questions don't count.
- The lit plan lists one reason per answer, taken from `data-why` ("Covers up to 3 shops", "You can skip supplier orders"), plus the computed difference from Corner ("$30 a month more than Corner"), fading in over 260ms.
- No plan ever hides or fades. "Clear answers" resets and focuses the first option.
- The lit fill is a pseudo-element whose opacity transitions.

## Accessibility and fallbacks

- Fieldsets with legends; step numbers are `aria-hidden`.
- One polite status region announces the suggestion, price and reasons, debounced by 300ms, only when the suggestion changes.
- The result line links to the suggested plan, useful on phones.
- Focus rings are 3px green and instant; targets are at least 44px.
- Reduced motion: no fades or presses.
- Without JavaScript the questions are hidden (gated by `[data-js]`), a one-sentence guide replaces them, and all plans show.

## Content

Shelfwise, the plan names, taglines, features, reasons and the $19, $49 and $119 sample prices are placeholders. Keep the reasons true to your plan limits.

To make it yours: type over the heading, the questions, the answers with their `value` and `data-why`, and the plans (any currency sign works). You can add or remove whole questions and plans; keep the smallest plan first. There is no photo.

## Dependencies

Google Fonts: Inclusive Sans (400, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: hold the three answers in state, and derive the plan with one `Math.max`.
- Vue: a reactive answers object and a computed plan.
- Plain HTML: paste the file; edit the words.
- Map the `--pf-*` tokens to yours and keep selectors under `.pf`.

## Acceptance checks

- [ ] With no answers, all plans show equally; with one answer all three still show.
- [ ] One shop, no online, no orders suggests Corner, "The lowest price we offer".
- [ ] Selling online suggests Market, "$30 a month more than Corner".
- [ ] 4 or more shops suggests Chain, "$100 a month more than Corner".
- [ ] "Clear answers" resets and focuses the first option.
- [ ] With scripting off the guide and all plans are readable.
- [ ] No horizontal scroll from 320px to 1920px.
