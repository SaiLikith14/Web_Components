# Polaroid Stack testimonial section

Build the testimonial section for Daytrip, a fictional travel planner. Five instant photos lie in a pile on a slate desk. Each photo is a real place (a rowing boat in a Greek harbour, a misty hill village, rooftops at dusk, a mountain lake, the riverside in Porto) with a short quote written large in marker pen below. You flick the top photo away and it slides to the bottom of the pile, like sorting holiday prints on a table. Wedding venues, camps, photographers and garden designers can use their own pictures.

## Composition

- `<section class="ps" aria-labelledby="ps-title">` on slate, capped at 1120px. Header: the h2 "Snapshots from trips we helped plan" (Karla 800, 36 to 60px) on the left and one sun yellow button ("Plan my trip") on the right. The sample label and photo credits close the section.
- 880px and up: the carousel region has two columns, `7fr` and `5fr`. Left: the pile. Right: the panel with "Photo 1 of 5", the name in marker type, the role and company, a trip line, a hairline, Previous, numbers 1 to 5 and Next.
- Each card is a `<figure>`: a white frame up to 460px wide, a 7:5 photo (square on phones) cropped with `object-fit: cover`, the `<blockquote>` caption, and a `<figcaption>` with the name, role and trip. With scripting on, the figcaption is visually hidden because the panel repeats it.
- Cards share one grid cell. Each step down the pile sits 10px right and 7px lower with its own tilt (-4 to 3.5 degrees). Only the top four show.
- Under 880px: one column, pile first. Under 560px the numbers get their own row and the pile fills the width.

## Art direction

- Tokens with the `ps` prefix: desk oklch(28% 0.018 250), frame oklch(98% 0.005 90), ink oklch(24% 0.02 260), text oklch(96% 0.008 90), muted oklch(80% 0.014 250), line oklch(46% 0.02 250), shadow oklch(12% 0.02 250 / 0.55).
- Choose photos of places, not of people posing: they must not look like portraits of the reviewers. Pick five with different light, and credit each photographer on the page.
- Caveat Brush, a marker hand with real lower case letters, for captions (29px, 26px on phones) and the panel name (36 to 52px). Karla 400, 600 and 800 for everything else.
- Cards get a soft two-layer shadow and a 3px radius. Previous and Next are 2px ivory outlines; only the main button is filled.

## Interaction

- Next, a drag either way past 90px, or a quick flick past 36px sends the top card out to that side over 320ms, then it slides into the bottom place over 440ms.
- Previous pulls the bottom card out and lands it on top. A number does the same for its card, keeping the cycle order.
- While dragging, the card follows the pointer with a little rotation. Short drags spring back.
- Input is locked while a card moves. The current number gets `aria-current="true"` and a white disc.

## Accessibility and fallbacks

- The region has `aria-roledescription="carousel"`. Figures are `role="group"` slides labelled "3 of 5". Cards under the top one are `inert` and `aria-hidden`.
- The pile is focusable, and Left and Right work anywhere in the region.
- Dragging is optional: the buttons do everything. `touch-action: pan-y` keeps vertical scrolling working on phones.
- A polite live region announces "Photo 2 of 5: Kofi Mensah, Teacher, Hillside Primary". The panel is `aria-hidden` because it repeats the figcaption.
- Reduced motion: no fling or slide. The new top card fades in over 240ms.
- Without scripting the cards sit in a wrapped row with names visible and the panel hidden through `[data-js]`.

## Content

The travellers, roles, companies, quotes and trip lines are fictional samples. Keep the visible label "Sample quotes for a fictional brand." Use only real, attributable quotes you have permission to publish, and keep or adapt the label until then. Never use stock faces. Keep captions to 20 words or fewer.

To make it yours: type over the heading, button, quotes, names and trips, and change each photo's `src` and `alt`; any photo is cropped to the frame. Copy a whole `<figure>` for another customer. The best photo is one the customer took.

## Dependencies

Google Fonts: Karla (400, 600, 800) and Caveat Brush. No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `order` (card indexes) and `busy` in refs. Run the fling in two steps (add the flung class, then reorder on a timeout) and clear timers on unmount.
- Vue: the same with refs and `:style` bindings.
- Plain HTML: paste the file. A new card is one more figure with its own tilt; the script adds its number.
- Map the `--ps-*` tokens to your palette and keep selectors under `.ps`.

## Acceptance checks

- [ ] Dragging the top card past 90px sends it to the bottom, and a short drag springs back.
- [ ] Next, Previous and the numbers change the top card, and the panel and `aria-current` follow.
- [ ] Arrow keys work once the pile or a control has focus.
- [ ] Vertical page scrolling still works when a finger starts on a card.
- [ ] With reduced motion the new top card fades in with no sliding.
- [ ] With scripting off all five quotes and names are readable.
- [ ] No horizontal scroll from 320px to 1920px.
