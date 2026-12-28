# Single Quote Luxury testimonial section

Build the testimonial section for Atelier Varenne, a fictional jeweller. On a near-black ground, one client's words sit centred between two fine champagne hairlines, each with a small diamond at its centre. The quote is set in tall, thin Italiana, with the name in champagne and the role and city below. Nothing moves by itself: thin arrows or four hairline marks bring the next client's words. It should feel like a quiet vitrine. Tailors, hotels, wedding planners and private clinics can use it.

## Composition

- `<section class="lx" aria-labelledby="lx-title">` on near-black. One centred column capped at 1040px, everything centre-aligned, in the middle of the screen height.
- Order: the h2 "Kept, worn and handed down" (Italiana, champagne), the top rule, the quote stack with 32px above and below, the bottom rule, the controls, one champagne button ("Book a private visit"), then the sample label.
- Each rule is at most 560px wide: two 1px lines with a 7px outlined diamond between.
- Each quote is a `<figure>`: a `<blockquote>` capped at 27ch, then a `<figcaption>` with the name and, under it, the role and city.
- Controls: a thin previous arrow, one hairline mark per quote and a thin next arrow.
- Under 560px only padding, gaps and arrows shrink.

## Art direction

- Tokens with the `lx` prefix: night oklch(15% 0.006 70), ivory oklch(94% 0.018 88), champagne oklch(83% 0.065 85), muted oklch(73% 0.02 85), rule oklch(50% 0.045 85).
- Italiana 400 for the heading (30 to 44px) and the quote (30 to 60px, line height 1.16, capped at `8.6cqi` so no word breaks). Jost 300 to 500 for the interface: names 500 in champagne, roles 300 in muted ivory, the label 14px.
- Lines stay at 1px and arrows are 1px strokes. The button is the only filled shape, and nothing glows.

## Interaction

- The section stands still until someone asks. Arrows and marks change the quote and wrap at the ends.
- Quotes share one grid cell. The outgoing one fades out over 240ms and the next fades in over 600ms.
- Arrows nudge 4px on hover. The current mark grows to full width in champagne and has `aria-current="true"`.
- Left, Right, Home and End work inside the carousel, and focus follows the marks. The button presses to 97%.

## Accessibility and fallbacks

- The region has `aria-roledescription="carousel"`. Figures are `role="group"` slides labelled "2 of 4". Hidden slides are `inert` and `aria-hidden`.
- A polite live region announces each change ("Quote 3 of 4, Jun Watanabe").
- Reduced motion: changes are instant.
- Targets are at least 44px. Focus rings are 1px champagne with a 4px offset and appear instantly.
- Without scripting all four quotes stack between the rules, and the controls are hidden through `[data-js]`.

## Content

The clients, roles, cities and quotes are fictional samples. Keep the visible label "Sample quotes for a fictional brand." Publish only real, attributable words that clients have agreed to share, and keep or adapt the label until then. No awards, press logos or client counts. Keep quotes between 15 and 40 words, each about one object or moment.

To make it yours: type over the heading, button, quotes, names and cities. Copy a whole `<figure>` for another client; the script adds its mark and label. There is no photo: the words are the picture.

## Dependencies

Google Fonts: Italiana and Jost (300, 400, 500). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `current` in state and render the marks from the array of quotes.
- Plain HTML: paste the file. A new quote is one more figure.
- Map the `--lx-*` tokens to your palette and keep selectors under `.lx`. If you swap Italiana, pick another high-contrast display serif and keep the quote large and centred.

## Acceptance checks

- [ ] Nothing changes until an arrow, mark or key is pressed.
- [ ] The first quote and the button show at 1280 by 800 without scrolling.
- [ ] Arrow keys, Home and End change quotes, and `aria-current` follows.
- [ ] Each change is announced.
- [ ] With reduced motion changes are instant.
- [ ] With scripting off all four quotes are readable.
- [ ] No horizontal scroll and no mid-word breaks from 320px to 1920px.
