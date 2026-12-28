# Class Packs pricing section

Build the class pricing for Still Point, a yoga studio. Four passes (Drop-in, 5 classes, 10 classes, Unlimited) are a row of round selectable chips with their prices. Below, one soft sage sheet: a photo of the studio fills its left half, and the right half shows the chosen pass with a big cost per class, one small dot per class, the saving, the button and the terms. For Unlimited, a line says from how many visits a month it is worth it. It should feel calm, and make the arithmetic visible rather than sell. Swimming, dance, tutoring, coworking days or car washes fit the same way.

## Composition

- `<section class="cp" aria-labelledby="cp-title">` inside `<main>`, 40px top and 56px bottom padding, content capped at 1160px.
- Header: two columns from 900px. The h2 "Come as often as suits you" is on the left; the intro and the sample note with the photo credit are on the right, aligned to the bottom.
- Chips: a `<fieldset>` with the legend "Choose a pass" and four equal columns (max 800px). Each chip is a circle (`clamp(64px, 10vw, 104px)`) holding 1, 5, 10 or the infinity sign, with the name and price centred below it.
- Sheet: one panel with a 32px radius. From 900px it has two halves: the photo (`object-fit: cover`, edge to edge) on the left; on the right the name, the big cost per class, the dots, the total line, the primary button, then a `<dl>` (Valid for, Please bring). At 1280x800 the button is visible. Under 900px the photo becomes a 5:2 band on top.
- The dots are 12px with an 8px gap, 15 to a row, and reserve two rows, so switching passes never shifts the layout.

## Art direction

- Tokens with the `cp` prefix: sand oklch(94.5% 0.022 82), deep sand oklch(89% 0.03 80), sage oklch(90% 0.035 145), mid sage oklch(78% 0.05 148), deep sage oklch(52% 0.07 150), plum ink oklch(30% 0.075 335), soft plum oklch(42% 0.06 335), plum hover oklch(38% 0.09 335), text on plum oklch(96% 0.02 82).
- Nunito. 800 for the h2 (`clamp(2.25rem, 3vw + 1rem, 3.5rem)`), the chip numerals and the 64px tabular cost per class; 700 for names and the button; 400 to 600 for body.
- Chips at rest: deep sand with a 2px mid-sage ring. Selected: plum fill, a double ring (4px sand, then 2px plum) and an underlined name.
- Dots are deep sage. Unlimited uses thirty rings, one per day: transparent with a 2px inset shadow. Nothing is boxed inside the sheet; rows are split by 1px rules.

## Interaction

- Chips are native radios with the input visually hidden. Click, tap, or use the arrow keys. A disc scales to 1.04 on hover.
- On change, the dots scale in from 0.6 with a fade (380ms, `cubic-bezier(0.3, 1.5, 0.5, 1)`, 28ms stagger).
- The number in the circle, the name and the price are read from each chip; `data-valid`, `data-button` and `data-href` on the chip hold the rest. The currency sign follows the first price.
- Arithmetic from the sample prices ($22, $100, $180, $160 a month):
  - Cost per class: $22, $20 and $18.
  - Saving against the same number of drop-ins: $10 and $40.
  - Unlimited break-even: `ceil(160 / 18) = 9` classes.
  - Unlimited at 3 classes a week (`data-week`): `round(3 × 52 / 12) = 13` classes, so $12.31 each.
- The button label and href follow the pass ("Book a drop-in", "Start unlimited").
- One `aria-live="polite"` region announces the pass and its figures, debounced by 300ms.

## Accessibility and fallbacks

- The disc numerals are `aria-hidden`, so each radio is named by the pass and price.
- The focus ring is a 3px plum outline, 10px outside the disc so it clears the selected ring, and it appears instantly.
- The dot grid is `aria-hidden`; the name of the pass says the same thing in words.
- Reduced motion: no dot stagger and no hover scale.
- Without JavaScript: the radios ship `disabled` with 10 classes checked, and that sheet, with its photo and ten dots, is in the markup.

## Content

Still Point, the passes, prices, validity and what-to-bring notes are sample content. Keep the sample prices line until the prices are real.

To make it yours: type over the heading and, on each chip, the number, name, price (any currency sign works), `data-valid` and `data-button`. Change the `src` and `alt` of the one photo. Change "a class" when you sell something else.

## Dependencies

Google Fonts: Nunito (400, 600, 700, 800). One photo linked from `images.unsplash.com`, credited on the page. No libraries.

## Integrating into an existing codebase

- React or Next.js: pass the passes as props, keep the chosen one in state, and derive figures with a pure `summary(pass)`. Restart the dot animation by changing the list's `key`.
- Vue: a `computed` summary, and `v-for` dots with `:style="{ '--cp-i': i }"`.
- Plain HTML: paste as is and edit the words.
- Map `--cp-*` onto your palette and keep every selector under `.cp`.

## Acceptance checks

- [ ] 10 classes shows "$18 a class" and "$180 in all, $40 less than one at a time."
- [ ] 5 classes shows $20 a class and $10 less.
- [ ] Unlimited shows thirty rings, "$12.31 a class at 3 a week" and "Worth it from 9 visits a month".
- [ ] Arrow keys move between chips, and each change is announced once.
- [ ] The selected chip is marked by fill, ring and underline, not colour alone.
- [ ] Switching passes never shifts the content below.
- [ ] At 320px the four chips fit on one row.
- [ ] With scripting off, the default pass reads completely.
