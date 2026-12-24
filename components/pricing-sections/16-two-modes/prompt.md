# Two Modes pricing section

Build a split-identity pricing section for Inkwell, a writing app. One big two-position switch, Personal or Business, flips the whole section. Personal is warm yellow and ink, with one plan, a giant price and a ruled sheet of what you get. Business is deep navy and paper white, with Team and Company plans and their admin features. The heading changes between "Write for yourself" and "Write as a team". One product, two personalities, with the switch as the hinge.

## Composition

- Root: `<section class="tm" data-mode="personal" data-pick="personal" aria-labelledby="tm-title">` inside `<main>`, content capped at 1200px. Two absolutely positioned colour layers (`.tm-bg`) sit behind the content.
- Top row (flex, wraps): the h2 grows (`flex: 1 1 0`, at least 12ch) and the switch pill (up to 400px) sits right. Both headings break to two lines at desktop, so the row height holds when the text changes.
- Personal, 900px and up: two columns. Left: plan name, pitch, a 96 to 176px price, the yearly line, the action. Right: a ruled paper sheet (40px rules, a margin line) rotated -2deg, listing four features; it straightens on hover.
- Business, 900px and up: `minmax(0, 1fr) minmax(0, 1.2fr)`. Team is an outlined block with a 2px paper border; Company is a filled paper-white block with navy text. Each holds name, audience, price per writer, the computed minimum, one action and features.
- Under 900px both panels stack; under 600px the pill fills the width.

## Art direction

- Tokens: `--tm-yellow` oklch(88% 0.15 90), `--tm-ink` oklch(21% 0.03 70), `--tm-ink-soft` oklch(36% 0.04 70), `--tm-sheet` oklch(98.5% 0.012 95), `--tm-sheet-rule`, `--tm-navy` oklch(26% 0.075 262), `--tm-navy-raise`, `--tm-paper` oklch(97.5% 0.008 90), `--tm-paper-soft` oklch(84% 0.025 262), `--tm-shadow`.
- Mode variables `--tm-fg`, `--tm-fg-soft` and `--tm-bgc` switch with `data-mode`, so borders, buttons and focus rings follow the mode. The Company block sets its own navy-on-paper values.
- Type: Epilogue 400 to 900. The h2 is 44 to 88px at 900, -0.045em; prices 900 with tight tracking; switch labels 20px at 800.
- One primary style: a solid pill in the foreground colour with background-coloured text. Secondary: the same pill outlined.

## Interaction

- The switch is a native radio group in a fieldset, so arrow keys flip it. The thumb slides under the choice (320ms, slight overshoot). It clips a second copy of the labels in the background colour and counter-slides it, so the chosen label reads even mid-slide.
- On change: heading and panel fade and slide out (180ms, 24px), the mode flips, the yellow and navy layers crossfade (opacity, 420ms), and the new content slides in from 32px the other way.
- Figures come from `PLANS`: Personal $6 a month or $60 a year, saving $12 (6 x 12 - 60). Team $10 per writer, minimum 3, from $30 a month. Company $18 per writer, minimum 10, from $180 a month.

## Accessibility and fallbacks

- The legend "Show plans for" is visually hidden; the focus ring wraps the whole pill (`:has(input:focus-visible)`), 3px and instant.
- One `aria-live="polite"` region, debounced 300ms, announces the plans now shown. The inactive panel uses `hidden`, backed by `.tm-panel[hidden] { display: none }`.
- Reduced motion: no slide, crossfade, overshoot or tilt animation.
- Without JavaScript the switch hides through `.tm:not([data-js])`, both panels show, and Business sits on its own navy band with a visible "Write as a team" heading.
- Contrast: ink on yellow about 12:1, paper on navy and navy on paper about 14:1.

## Content

Headings, pitches, features, plan names and prices are placeholders. "Sample prices in US dollars." shows in both modes. Recommendations give reasons ("Recommended once you need single sign-on or more than 50 writers").

## Dependencies

Google Fonts: Epilogue (400 to 900). No libraries.

## Integrating into an existing codebase

- Keep `PLANS` and its helpers (between `// <calc>` and `// </calc>`) beside your billing config so the computed lines stay true.
- React or Next.js: keep `mode` in state, render both panels with the inactive one `hidden`, and drive a small `idle`, `out`, `in` phase machine that only animates opacity and transform. Mirror the mode in the URL (`?for=business`) if campaigns link to it.
- Vue: a `ref` and `<Transition mode="out-in">` with opacity and transform classes.
- Plain HTML: paste as is. Map `--tm-*` onto your tokens and keep every selector under `.tm`.

## Acceptance checks

- [ ] Personal shows $6 a month and "Or $60 for a whole year, which saves $12."
- [ ] Business shows Team from $30 and Company from $180 a month.
- [ ] Arrow keys flip the switch; the heading changes; one announcement follows.
- [ ] Yellow crossfades to navy; text colour never animates.
- [ ] The chosen switch label stays readable during the slide.
- [ ] Reduced motion swaps instantly.
- [ ] With JavaScript off, both plan sets are readable.
- [ ] No horizontal scroll from 320px to 1920px.
