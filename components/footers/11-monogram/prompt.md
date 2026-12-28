# Monogram footer

Build a centred footer for Maison Verrier, a fictional perfumer. Two interlaced initials inside a fine ring draw themselves in with brushed brass outlines once on load. Below: the house name, one quiet line, “Book an appointment”, then the boutiques; choosing one shows its address, phone and sample hours. It should feel like the last page of a luxury catalogue: bottle green, sparing brass, air around everything.

## Composition

- One centred column, capped at 960px.
- Order: monogram, house name, the line, the button, a brass hairline that fades at both ends, “Our boutiques”, the row of cities, the chosen boutique, then the links with the atelier’s email, and the legal line.
- Without a script the boutiques stand side by side as equal columns.
- Mobile: the same order; the cities wrap if they must.

## Art direction

- A deep bottle green field, ivory text, and brass only for the monogram, the button outline, the chosen city and hairlines.
- The monogram is live type: an SVG `<text>` in Cormorant Garamond with one `<tspan>` for each letter, the second pulled over the first with `dx` and `dy`, outlined and not filled. A four-stop gradient (dark, light, mid, dark) makes the line read as brushed metal.
- Cormorant Garamond for the name, the line and the cities; Jost for everything small. No shadows.

## Interaction

- Load: the ring and the letters draw in with `stroke-dashoffset`, once. Pure CSS, and it ends fully drawn.
- The script makes the row of cities from the `<h3>` of each boutique. Click, or use the arrow keys, Home and End. The chosen city turns brass with a thin underline; its details fade in and rise 8px.
- The button gains a soft brass tint on hover, stronger when pressed.

## Accessibility and fallbacks

- The monogram is `aria-hidden`; the house name is next to it in text. The boutiques are a labelled section; the picker is a `role="group"` of buttons with `aria-pressed`.
- The details are `aria-live="polite"`, so a new boutique is announced.
- Instant 2px focus rings; targets at least 44px tall.
- Reduced motion: the monogram is drawn at once and details switch without a fade.
- Without JavaScript all boutiques show with their headings.

## Content

- Your own words: change the M and the V in the SVG to your initials. For one letter, delete the second `<tspan>`; for narrow letters, bring `dx` closer to zero. Then type over the name, the line, the button and the links, and copy one `.mn-shop` block for each address. One address alone shows without a picker. There is no photo.
- Names, addresses and phone numbers are samples, and the hours are marked as sample hours.

## Dependencies

Google Fonts: Cormorant Garamond (400, 500, 600) and Jost (400, 500).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS from `:root` down and the script; delete the sample page. The gradient id `mn-brass` must be unique on the page.
- React or Next.js: render the boutiques from an array, keep the chosen one in state, and render the picker after mount so the server output keeps them all visible.
- Vue: the same with `v-for` and a `ref`.
- Keep the brass ramp to three values and every selector under `.mn`.

## Acceptance checks

- The monogram draws once on load and never again.
- Other initials stay centred inside the ring.
- Choosing Kyoto shows Kyoto’s details and hides the others.
- Arrow keys move between cities and only the chosen one is a tab stop.
- At 390, 768 and 1440px nothing overflows.
- With JavaScript off, every address is visible.
