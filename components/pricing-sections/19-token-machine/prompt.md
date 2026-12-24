# Token Machine pricing section

Build the subscription pricing for Coinop Club, a fictional retro game subscription, as an arcade token machine drawn in CSS. Its three big buttons (1, 6 and 12 months) drop one gold token per month into the coin tray, while a pixel LED shows the monthly equivalent and the saving. Sound is off by default. It should feel like a toy you want to press, while the numbers stay true.

## Composition

- `<section class="tk" aria-labelledby="tk-title">` inside `<main>`, 56px top and 72px bottom padding, on a near-black room colour.
- From 900px: a grid of `minmax(0, 5fr) minmax(0, 6fr)` with a 64px gap, centred vertically. The copy is on the left and the cabinet (max 480px) on the right. Below 900px the cabinet sits under the copy.
- Copy (max 480px): the h2 "One token, one month of play", an intro, a three-item included list with square gold bullets, "Sample prices in US dollars" and the Sound toggle.
- Cabinet, top to bottom: marquee ("Coinop Club"), LED (plan, big monthly price, "a month", a footer line with today's total and the saving), the fieldset "Choose your run" with three buttons, the coin slot beside the full-width "Insert coin", then the tray and its caption.
- Tray: a 6-column grid of 32px tokens (28px on phones), aligned to the bottom, so 12 tokens make two rows.

## Art direction

- Tokens with the `tk` prefix: room oklch(17% 0.012 20), room text oklch(95% 0.008 80), muted oklch(78% 0.012 60), red oklch(49% 0.19 27), deep red oklch(36% 0.15 26), lit red oklch(58% 0.19 28), black oklch(13% 0.006 20), unlit LED oklch(24% 0.02 80), chrome oklch(84% 0.008 250), light chrome oklch(95% 0.005 250), deep chrome oklch(58% 0.01 250), gold oklch(86% 0.17 92), deep gold oklch(68% 0.15 80), ink on gold oklch(22% 0.04 80).
- Silkscreen (400, 700) for the h2, marquee, LED, labels, legend, Insert coin and Sound. Space Grotesk (400 to 700) for body copy.
- Cabinet: a horizontal red gradient (deep, base, lit, base, deep) with two inset chrome rings, rounded 28px at the top and 8px at the bottom.
- LED: black with a 4px dot-matrix `radial-gradient` and gold text. The footer line reserves two lines so it never jumps.
- Buttons: a chrome ring around a dark red dome lifted 4px. The selected dome turns gold and sits pressed down, and its label is underlined. Tokens are gold discs with three inset rings for a milled edge.

## Interaction

- The buttons are native radios with the input visually hidden. Click, tap, or use the arrow keys. Hover half-presses a dome; `:active` presses it fully.
- On change: tokens fall 96px with a slight overshoot (520ms, 55ms stagger), and the LED price blinks twice in steps.
- Arithmetic from the sample prices ($8, $42, $72):
  - Monthly equivalent is the price divided by the months: $8.00, $7.00, $6.00.
  - Saving is `8 × months − price`: $6 and $24.
- Sound: the toggle (`aria-pressed`) creates an AudioContext on the first click. When on, each press plays up to six short triangle clinks (2400 and 3700 Hz, 160ms decay), timed to the landing tokens.
- "Insert coin" links to `#signup` and is described by the LED (`aria-describedby`).
- One `aria-live="polite"` region announces the plan and the LED text, debounced by 300ms.

## Accessibility and fallbacks

- The legend "Choose your run" names the group. The domes and tray are `aria-hidden`; the tray caption states the token count in words.
- Gold focus rings are 3px, around the chrome ring for the buttons, and appear instantly. Targets are at least 44px.
- Reduced motion: tokens appear without falling, the LED does not blink, and Insert coin does not move.
- Without JavaScript: the radios ship `disabled` with 12 months checked, twelve tokens are in the markup, and Sound stays hidden through `[data-js]` gating.

## Content

Coinop Club, the prices, the included list and the h2 are sample content. Keep "Sample prices in US dollars".

## Dependencies

Google Fonts: Silkscreen and Space Grotesk. No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `PLANS` as data and the months in state. Key the tray on the months to restart the drop, and keep the AudioContext in a ref created inside the toggle's handler.
- Vue: `v-for` tokens with `:style="{ '--tk-i': i }"`, and a `watch` that plays the clinks.
- Plain HTML: paste as is and edit `PLANS`.
- Map `--tk-*` onto your palette, keep chrome and gold as material colours, and keep every selector under `.tk`.

## Acceptance checks

- [ ] 12 months shows $6.00 a month and "$72 today. Saves $24 on 12 single months."
- [ ] 6 months shows $7.00 and saves $6. 1 month shows $8.00 and "Pay month by month."
- [ ] The tray holds as many tokens as months.
- [ ] Arrow keys switch plans, and each change is announced once.
- [ ] No sound plays until Sound on is pressed.
- [ ] With reduced motion, tokens appear without falling.
- [ ] With scripting off, the 12-month state is complete and Sound is hidden.
- [ ] The cabinet fits 320px with no horizontal scroll.
