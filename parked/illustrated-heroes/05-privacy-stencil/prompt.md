# Privacy Stencil hero

Build a full-screen hero for Blackbar, a fictional screenshot redaction tool. A chat screenshot, printed on glossy photo paper, is taped to a charcoal cutting mat. A fat orange marker rests on it. The visitor drags the marker over a name, a real-looking ink stroke follows, and the marker then hops to every other mention and strikes that out too. "Save safe copy" exports a PNG in which the hidden words were never drawn.

## Composition

- `<main>` holds one `<section class="pv" aria-labelledby="pv-title">` filling `100svh`. The mat is a full-bleed SVG behind everything.
- Slim top row: brand mark and "Fresh print" (reset).
- From 861px, two columns (`1fr` and `1.42fr`), capped at 1560px. Left: a two-line headline sized with container units (up to 150px), one sentence, two buttons, and the counter on a strip of masking tape. Right: the print, `min(43vw, 67svh)` wide, turned 2.6 degrees.
- Props: craft knife along the lower left, tape roll cropped by the right edge, marker cap upper right.
- Phones: headline, sentence, buttons and counter, then the print at 91vw with its tape roll peeking in. Everything on the print is sized in `em` from one `--pw` variable, so it scales as one object.

## Art direction

- One light, from the upper left. Every prop has a lit top edge, a shaded lower edge, a specular line and a blurred shadow to the lower right.
- Mat: radial light from `--pv-mat-lit` oklch(37% 0.016 245) to `--pv-mat-deep` oklch(17% 0.012 255), a blotch layer and a fine grain layer (`feTurbulence`), three SVG grid patterns (15, 75 and 150 units), registration crosses, a ruler with numbers, dashed arcs, 45 and 60 degree guides, and 46 seeded knife scars. The whole print is turned -4 degrees.
- Print: white oklch(98.5% 0.003 240) with a tonal gradient, two diagonal gloss streaks, a curled lower-right corner, a two-layer shadow and torn masking tape on two corners.
- Chat: grey bubbles oklch(94% 0.006 250), pale blue oklch(88% 0.055 232), sage avatar, status bar, icons and composer.
- Marker: horizontal SVG with its nib at the left edge. A seven-stop vertical gradient in safety orange oklch(71% 0.195 45), a black label, ribbed collar and end cap, a wet chisel nib and a wedge shadow made of 12 stacked translucent shapes (no filter, because it moves).
- Schibsted Grotesk only: 850 headline with -0.055em tracking, 400 to 700 elsewhere.

## Interaction

- Before any touch, one name is already struck out in four places and the marker rests at the last stroke.
- Ink is Canvas 2D over the print. A stroke is about 25 parallel bristles with rounded ends. Inner bristles are solid, rim bristles skip, and each runs dry at its own point. A faint light line gives the wet sheen.
- Mouse over the print: the lifted marker follows with a spring and leans with its speed. Drag: ink follows the path. On release, any word crossed for more than 42% of its width is hidden, and every other appearance of it follows in reading order (a 130ms hop, then a 130 to 340ms stroke).
- Tap any word to hide it everywhere, tap again to bring it back. The counter rises as each stroke lands.
- "Hide everything private" covers names, initials, phone and address, then becomes "Show it all again".
- "Save safe copy" redraws the chat on a new canvas from measured boxes, skips every hidden word, then paints bars where they would have been, and downloads `safe-copy.png` at 1440px wide.

## Accessibility and fallbacks

- Private words are `role="button"` with `aria-pressed` and a label ("Priya, name"). Enter or Space toggles, arrow keys move between them. The main button does the same job with a 52px target.
- One polite live region, debounced, reports how many mentions are covered.
- `touch-action: pan-y` on the print: sideways strokes draw, vertical swipes scroll.
- Reduced motion: strokes appear at once and the marker jumps.
- Without scripting the chat, headline and art remain, and the controls are hidden.

## Content

Brand, names, street and chat are fictional; the phone number sits in the reserved 555 01xx range and the chat is labelled "Sample conversation". Replace the chat with a product screenshot rebuilt in HTML. Wrap each private item in `<span class="pv-t" data-key="...">`; items sharing a key are hidden together.

## Dependencies

Google Fonts: Schibsted Grotesk (400 to 900). No libraries.

## Integrating into an existing codebase

- React or Next.js: a client component. Keep hidden keys in state, and the canvas, marker pose and stroke queue in refs. Generate the chat from data.
- Vue: the same with `ref` and `onMounted`.
- Plain HTML: paste the section, styles and script.
- Map `--pv-*` to your own tokens and keep selectors under `.pv`. Prefix the SVG ids if the page has others.
- For real redaction, keep the rule: rebuild the image without the text. Never export the page with bars on top.

## Acceptance checks

- [ ] Dragging across a name draws ink and then strikes out its other mentions one by one.
- [ ] Tapping or pressing Enter on a private word does the same, and doing it again restores it.
- [ ] The counter equals the number of mentions covered.
- [ ] Two pages with different secrets of equal width export identical files.
- [ ] No page scroll at 1280x800 and 1440x900.
- [ ] Vertical swipes over the print scroll on phones.
- [ ] Reduced motion shows finished strokes at once.
- [ ] No sideways scroll from 320px to 1920px.
