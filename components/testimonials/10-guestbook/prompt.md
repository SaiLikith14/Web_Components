# Guestbook testimonial section

Build the testimonial section for The Larch Inn, a fictional country inn: its guestbook lying open on dark green, drawn in CSS, with a stitched leather cover, cool white pages, handwritten entries and a ribbon in the gutter. Visitors turn three spreads with a real page turn, then sign the book. Warm and personal, never a review widget.

## Composition

- `<section class="gb" aria-labelledby="gb-title">` on the dark desk green, capped at 1240px.
- 1024px and up: `4fr` and `8fr` columns. Left: the h2 "What guests wrote on their way out", a lede, the sample label, then the sign form under a hairline. Right: the book and a controls row (Turn back, "Pages 1 and 2 of 6", Turn the page).
- The book: a 14px-radius cover with 12px padding and a dashed stitch inset 6px, around a two-page spread. Each page holds one or two entries (date, handwritten quote, handwritten name, Garamond town), a folio number and a gutter shade. Page 4 has a pencil sprig; page 6 keeps a dashed space for the visitor.
- 720px to 1023px: one column (head, book, controls, form), still two pages wide.
- Under 720px: each spread stacks its pages, the gutter shade turns horizontal and the ribbon moves into the right page margin.

## Art direction

- Tokens with the `gb` prefix: desk oklch(25% 0.045 155), cover oklch(35% 0.06 152), cover edge oklch(29% 0.05 152), on-cover oklch(95% 0.015 140), on-cover muted oklch(85% 0.03 140), stitch oklch(62% 0.05 145), paper oklch(98.6% 0.004 240), paper shade oklch(90.5% 0.01 240), paper edge oklch(84% 0.012 240), sepia ink oklch(35% 0.06 55), soft ink oklch(45% 0.045 55), ribbon oklch(44% 0.13 25), plus shadow and page-shade tokens.
- Homemade Apple for entries (about 15px, 2.05 leading) and names. EB Garamond 400 to 600 for the rest; the h2 is 36 to 56px, capped with container query units.
- Cool white paper. Depth from two 2px page-edge shadows and one soft drop shadow.

## Interaction

- Turn with the buttons, or Left, Right, Home and End while focus is in the book or its controls. Buttons disable at the ends.
- 720px and up: the script clones the turning page and the page it reveals into a leaf over that half, sets the destination spread underneath, keeps a clone of the still half on top, and rotates the leaf 180 degrees around the spine (`rotateY`, 900ms, cubic-bezier(0.45, 0.05, 0.25, 1), perspective 2600px). A shade darkens the front face as it lifts and fades off the back as it lands. Clones are `aria-hidden` and removed on finish.
- Under 720px the new spread fades in with a 12px slide in the direction of travel.
- Spreads share one grid cell, so nothing below jumps.
- Sign the guestbook: name and a line are required, town optional. Errors use `aria-describedby` and `aria-invalid` and focus the first gap. On success the entry, dated today with `Intl.DateTimeFormat`, replaces the space on page 6 and the book turns there. The status reads "Added to page 6 for this visit only. Demo: nothing was sent." Signing again replaces it; nothing is stored.

## Accessibility and fallbacks

- The book is a focusable, labelled region; each spread is a group labelled "Pages 3 and 4 of 6"; a polite live region announces each turn.
- Entries are `figure`, `blockquote` and `figcaption`; visitor text is set with `textContent`.
- Focus rings are 3px and instant; controls and fields are at least 48px tall.
- Reduced motion: no turn or slide; spreads swap with a 200ms fade.
- Without JavaScript all spreads stack and read in full; controls, form and the empty space are hidden (gated by `[data-js]`).

## Content

The inn, its host, every guest, town, date and entry are fictional samples, as the visible label says. Use only real, attributable entries that guests have agreed to share, and keep or adapt the label until then. If you keep the form, route it through moderation before anything is published.

## Dependencies

Google Fonts: EB Garamond (400, 500, 600) and Homemade Apple. No libraries.

## Integrating into an existing codebase

- React or Next.js: render spreads from data, keep the index, a busy flag and the visitor's entry in state, and build the leaf from refs in an effect.
- Vue: the same with a `ref` index.
- Plain HTML: paste it; add a spread by copying one and updating labels and folios.
- Map the `--gb-*` tokens onto yours and keep selectors under `.gb`.

## Acceptance checks

- [ ] The turn buttons move one spread and disable at the ends.
- [ ] Arrow keys turn pages while the book or its buttons have focus.
- [ ] At 1440px the leaf rotates around the spine with no flash of the wrong page.
- [ ] At 390px pages stack and turns fade.
- [ ] Empty fields show an error and focus the field.
- [ ] A valid entry appears on page 6 with today's date and the "nothing was sent" note.
- [ ] Reduced motion swaps spreads with a fade only.
- [ ] With scripting off, every entry is readable and no form shows.
