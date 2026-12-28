# Token Machine pricing section

Build the subscription pricing for Coinop Club, a fictional retro game subscription, as a red token machine drawn in CSS, standing in front of a photo of the place. Its three big buttons (1, 6 and 12 months, each with its price) drop one gold token per month into the tray, while a display shows what a month costs. The main button says exactly what you buy: “Start 12 months for $72”. A token can just as well be a car wash, a class, a coffee or an hour of parking.

## Composition

- `<section class="tk" aria-labelledby="tk-title">` inside `<main>`, 56px top and 72px bottom padding, over a full-bleed photo (an `<img>` in `.tk-photo`) with a near-black shade that is solid on the left and thin on the right.
- From 900px: a grid of `minmax(0, 5fr) minmax(0, 6fr)` with a 64px gap, centred vertically. The copy is on the left and the cabinet (max 480px) on the right. Below 900px the cabinet sits under the copy.
- Copy (max 480px): the h2 "One token, one month of play", an intro, a three-item included list with square gold bullets, “Sample prices in US dollars” with the photo credit, and the Sound toggle.
- Cabinet, top to bottom: marquee ("Coinop Club"), display (big price for one month, “a month”, a line with today’s total and the saving), the fieldset “How long would you like?” with three buttons, each with its name and price, the coin slot beside the wide main button, then the tray and “One token is one month”.
- Tray: a 6-column grid of 32px tokens (28px on phones), aligned to the bottom, so 12 tokens make two rows.

## Art direction

- Tokens with the `tk` prefix: room oklch(17% 0.012 20), room text oklch(95% 0.008 80), muted oklch(78% 0.012 60), red oklch(49% 0.19 27), deep red oklch(36% 0.15 26), lit red oklch(58% 0.19 28), black oklch(13% 0.006 20), unlit LED oklch(24% 0.02 80), chrome oklch(84% 0.008 250), light chrome oklch(95% 0.005 250), deep chrome oklch(58% 0.01 250), gold oklch(86% 0.17 92), deep gold oklch(68% 0.15 80), ink on gold oklch(22% 0.04 80).
- Silkscreen (400, 700) only for the h2, the marquee and the big price. Space Grotesk (400 to 700) for everything that has to be read: labels, prices, the button and body copy.
- Cabinet: a horizontal red gradient (deep, base, lit, base, deep) with two inset chrome rings, rounded 28px at the top and 8px at the bottom.
- LED: black with a 4px dot-matrix `radial-gradient` and gold text.
- Buttons: a chrome ring around a dark red dome lifted 4px. The selected dome turns gold and sits pressed down, and its label is underlined. Tokens are gold discs with three inset rings for a milled edge.

## Interaction

- The buttons are native radios with the input visually hidden. Click, tap, or use the arrow keys. Hover half-presses a dome; `:active` presses it fully.
- On change: tokens fall 96px with a slight overshoot (520ms, 55ms stagger), and the LED price blinks twice in steps.
- Names, prices and the currency sign are read from the words under the buttons, and the number of tokens from each radio’s `value`. Nothing is stored in the script.
  - One month costs the price divided by the tokens: $8.00, $7.00, $6.00.
  - The saving is the first price × tokens − price: $6 and $24.
- Sound: the toggle (`aria-pressed`) creates an AudioContext on the first click. When on, each press plays up to six short triangle clinks (2400 and 3700 Hz, 160ms decay), timed to the landing tokens.
- The main button follows the choice (“Start 6 months for $42”), links to `#signup` and is described by the display (`aria-describedby`).
- One `aria-live="polite"` region announces the plan and the display, debounced by 300ms.

## Accessibility and fallbacks

- The legend “How long would you like?” names the group. The domes and tray are `aria-hidden`; the caption says what a token stands for.
- Gold focus rings are 3px, around the chrome ring for the buttons, and appear instantly. Targets are at least 44px.
- Reduced motion: tokens appear without falling, the display does not blink, and the main button does not move.
- Without JavaScript: the radios ship `disabled` with 12 months checked, twelve tokens are in the markup, and Sound stays hidden through `[data-js]` gating.

## Content

Coinop Club, the prices, the included list, the photo and the h2 are sample content.

To make it yours: type over the heading, the list, and the name and price under each button (any currency sign works), set each radio’s `value` to the number of tokens, and change the `src` of the one photo. Change “a month” and “One token is one month” when you sell something other than months.

## Dependencies

Google Fonts: Silkscreen and Space Grotesk. One photo linked from `images.unsplash.com`, credited on the page. No libraries.

## Integrating into an existing codebase

- React or Next.js: pass the plans as props and keep the chosen one in state. Key the tray on the plan to restart the drop, and keep the AudioContext in a ref created inside the toggle's handler.
- Vue: `v-for` tokens with `:style="{ '--tk-i': i }"`, and a `watch` that plays the clinks.
- Plain HTML: paste as is and edit the words.
- Map `--tk-*` onto your palette, keep chrome and gold as material colours, and keep every selector under `.tk`.

## Acceptance checks

- [ ] 12 months shows $6.00 a month, “$72 today, $24 less than one at a time”, and the button “Start 12 months for $72”.
- [ ] 6 months shows $7.00 and $6 less. 1 month shows $8.00 and “$8 today, and nothing after that”.
- [ ] Changing $72 to £72 in the HTML changes every sum and the button.
- [ ] The tray holds as many tokens as months.
- [ ] Arrow keys switch plans, and each change is announced once.
- [ ] No sound plays until Sound on is pressed.
- [ ] With reduced motion, tokens appear without falling.
- [ ] With scripting off, the 12-month state is complete and Sound is hidden.
- [ ] The cabinet fits 320px with no horizontal scroll.
