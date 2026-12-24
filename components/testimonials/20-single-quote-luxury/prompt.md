# Single Quote Luxury testimonial section

Build the testimonial section for Atelier Varenne, a fictional jeweller. On a near-black ground, one client's words sit centred between two fine champagne hairlines, each with a small diamond at its centre. The quote is set in tall, thin Italiana, with the name in champagne and the role and city below. Four quotes turn slowly, one every 8 seconds, and the lower hairline fills like a fuse until the next quote fades in. It should feel like a quiet vitrine.

## Composition

- `<section class="lx" aria-labelledby="lx-title">` on near-black. One centred column capped at 920px, everything centre-aligned.
- Order: the h2 "Kept, worn and handed down" (Italiana, champagne), the top rule, the quote stack with 48px above and below, the bottom rule carrying the timer line, the controls, then the sample label.
- Each rule is at most 560px wide: two 1px lines with a 7px outlined diamond between.
- Each quote is a `<figure>`: a `<blockquote>` capped at 24ch, then a `<figcaption>` with the name and, under it, the role and city.
- Controls: a thin previous arrow, four hairline markers and a thin next arrow, with a Pause/Play pill below.
- Under 560px only padding, gaps and arrows shrink.

## Art direction

- Tokens with the `lx` prefix: night oklch(15% 0.006 70), ivory oklch(94% 0.018 88), champagne oklch(83% 0.065 85), muted oklch(73% 0.02 85), rule oklch(50% 0.045 85).
- Italiana 400 for the heading (28 to 40px) and the quote (28 to 54px, line height 1.22, capped at `8.6cqi` so no word breaks). Jost 300 to 500 for the interface: names 500 in champagne, roles 300 in muted ivory, the label 14px.
- Lines stay at 1px and arrows are 1px strokes. Only the timer line is filled, and nothing glows.

## Interaction

- Auto-advance every 8 seconds. One `requestAnimationFrame` loop adds elapsed time and sets the timer line to `scaleX(elapsed / 8000)`. At the end it shows the next quote and resets.
- Quotes share one grid cell. The outgoing one fades out over 700ms and the next fades in over 1100ms after a 300ms delay.
- Rotation holds while a mouse is over the carousel or focus is inside it, except on the Pause button, so pressing Play really plays. It also holds while the tab is hidden, and resumes where it left off.
- Pause stops rotation and resets the timer, and the button then reads Play.
- Arrows nudge 4px on hover. The current marker grows to full width in champagne and has `aria-current="true"`.
- Left, Right, Home and End work inside the carousel, and focus follows the markers.

## Accessibility and fallbacks

- The region has `aria-roledescription="carousel"`. Figures are `role="group"` slides labelled "2 of 4". Hidden slides are `inert` and `aria-hidden`.
- The visible Pause control meets WCAG 2.2.2. Its name is "Pause the quotes" or "Play the quotes".
- A polite live region announces manual changes ("Quote 3 of 4, Jun Watanabe") and stays quiet during auto-advance.
- Reduced motion: it starts paused showing Play, crossfades are instant and the timer line is hidden. Turning reduced motion on mid-session stops rotation.
- Targets are at least 44px. Focus rings are 1px champagne with a 4px offset and appear instantly.
- Without scripting all four quotes stack between the rules, and the controls are hidden through `[data-js]`.

## Content

The clients, roles, cities and quotes are fictional samples. Keep the visible label "Sample quotes for a fictional brand." Publish only real, attributable words that clients have agreed to share, and keep or adapt the label until then. No awards, press logos or client counts. Keep quotes between 15 and 40 words, each about one object or moment.

## Dependencies

Google Fonts: Italiana and Jost (300, 400, 500). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `current`, `playing`, `hovered` and `focused` in refs or state, run the frame loop in an effect that cancels on unmount, and read `prefers-reduced-motion` on mount.
- Plain HTML: paste the file. A new quote needs a figure, a marker and updated "N of 4" labels.
- Map the `--lx-*` tokens to your palette and keep selectors under `.lx`. If you swap Italiana, pick another high-contrast display serif and keep the quote large and centred.

## Acceptance checks

- [ ] With motion allowed, the quote changes every 8 seconds and the timer line fills in step.
- [ ] Hovering, or tabbing to the arrows or markers, holds the timer, and it resumes afterwards.
- [ ] Pause stops rotation and Play restarts it, even while the button has focus.
- [ ] With reduced motion it loads paused, with no timer line and instant changes.
- [ ] Arrow keys, Home and End change quotes, and `aria-current` follows.
- [ ] Manual changes are announced and automatic ones are not.
- [ ] With scripting off all four quotes are readable.
- [ ] No horizontal scroll and no mid-word breaks from 320px to 1920px.
