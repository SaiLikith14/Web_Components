# Monogram footer

Build a centred footer for Maison Verrier, a fictional perfumer. An interlaced M and V monogram inside a fine ring draws itself in with brushed brass strokes once on load. Below it: the house name, one quiet line in a large serif, a "Book an appointment" action, then three boutiques (Paris, Geneva, Kyoto). Choosing a boutique fades its address, phone and sample hours in beneath. It should feel like the last page of a luxury catalogue: bottle green, sparing brass, lots of air.

## Composition

- One centred column, max 960px, padding `80px clamp(20px, 5vw, 64px) 40px`, all text centred.
- Order: monogram (`clamp(120px, 16vw, 168px)` wide), house name, the line (max 22ch), appointment button, a brass hairline that fades out at both ends, "Our boutiques", the three city buttons in a row, the selected boutique's details, then the nav row and the legal line.
- Desktop and tablet (760px and up): the city buttons sit in one row with 40px gaps. With no script, the three boutiques show as three equal columns.
- Mobile: the same order; the city buttons wrap if they must, and each hours line sits on its own line.

## Art direction

- Field `--mn-field` oklch(0.27 0.05 165), a deep bottle green; `--mn-field-low` oklch(0.235 0.045 165).
- Brass `--mn-brass` oklch(0.8 0.09 84), with `--mn-brass-light` oklch(0.9 0.06 90) and `--mn-brass-dark` oklch(0.66 0.085 78). The monogram uses an SVG linear gradient (dark, light, mid, dark) set through stop classes, so it reads as brushed metal.
- Text `--mn-ivory` oklch(0.95 0.018 92), muted `--mn-ivory-muted` oklch(0.82 0.022 110).
- Cormorant Garamond: 400 for the line (32 to 52px, line-height 1.1), 500 for the city buttons (26 to 34px), 600 for the house name (28px). Jost 400 and 500 at 16px for everything else, 14px for legal.
- Monogram strokes: 1px ring, 3px letters, 1.5px serifs, square caps. Borders are 1px brass. No shadows, no cream, no terracotta.

## Interaction

- Load: each stroke uses `pathLength="100"` and animates `stroke-dashoffset` from 100 to 0 with `cubic-bezier(0.65, 0, 0.35, 1)`: ring over 2.8s, M from 300ms, V from 900ms, serifs from 1.7s. Pure CSS, runs once, ends drawn.
- Boutiques: buttons with `aria-pressed` and a roving `tabindex`. Click, or Left, Right, Up, Down, Home and End. The chosen city turns brass and a 1px underline scales in over 500ms; hovering an unchosen city shows half the underline. The details for the chosen boutique fade in over 900ms (opacity and an 8px rise); the others are `hidden`.
- Appointment button: a 14% brass tint spreads from the centre on hover, 26% on press.

## Accessibility and fallbacks

- One `<footer>`; nav in `<nav aria-label="Footer">`; boutiques in a labelled section with a `role="group"` picker. Each boutique keeps an `h3` that is visually hidden when the picker is active.
- The details area is `aria-live="polite"`, so a new boutique is announced.
- Focus rings: 2px light brass, offset, instant. Targets at least 44px tall; city buttons 56px.
- Reduced motion: the monogram appears fully drawn, details appear without fading, underlines switch instantly.
- No JS: the picker stays `hidden` and all three boutiques show with their headings; the monogram still draws (it is CSS only).
- Contrast: ivory on the field is above 12:1, brass above 7:1, muted ivory above 7:1.

## Content

Brand, line, addresses, phone numbers and nav (Fragrances, The house, Care and refills, Instagram) are placeholders. Keep the "Sample hours" label until real hours are used.

## Dependencies

Google Fonts: Cormorant Garamond (400, 500, 600) and Jost (400, 500).

## Integrating into an existing codebase

- Plain HTML: paste the `<footer class="mn">` markup, the CSS from `:root` down (skip `html, body` and `.demo-page`) and the script. The gradient id `mn-brass` must stay unique on the page.
- React or Next.js: render boutiques from an array, keep the chosen id in state, put the fade class on the newly shown item via a `key` change, and render the picker only after mount so the server output keeps all three visible. Vue: the same with `v-for` and a `ref`.
- Map `--mn-*` to your tokens (for example `--mn-field: var(--color-surface-inverse)`), keep the brass ramp to three values, and keep selectors under `.mn`.

## Acceptance checks

- [ ] The monogram draws once on load and never again on interaction.
- [ ] At 390, 768 and 1440px the line and city buttons never overflow.
- [ ] Clicking Kyoto fades in Kyoto's details and hides the others.
- [ ] Arrow keys move between cities and only the chosen city is tabbable.
- [ ] A screen reader announces the new boutique details.
- [ ] Reduced motion shows the drawn monogram and switches details instantly.
- [ ] With scripting off, all three boutiques and their headings are visible.
