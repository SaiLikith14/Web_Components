# Fold-Out Map footer

Build a footer for Trailhead Outfitters, a fictional outdoor shop, where the links lie on an open paper trail map on a forest-green field. Three panels, shop, stores and contact, are joined by contour lines and one dashed orange trail that runs across all of them. The map is open from the start. A quiet “Fold the map” button folds it up panel by panel in 3D to a cover with the shop’s name, and opens it again.

## Composition

- Root `<footer class="fm">` on the green field; the container is capped at 1280px and centred.
- Top row: the name and one sentence left; the phone number and the solid orange “Book a boot repair” button right.
- The map: three equal panels side by side from 1000px, stacked below that. It is a plain grid, so each panel is as tall as its text needs.
- A strip at the foot of every panel is kept free for the trail, so it never crosses a word.
- Base row under a hairline: copyright, Privacy, Returns, and the fold button at the far right.

## Art direction

- Forest green, pale green paper, dark green ink, one orange for the trail, the button and the cover band.
- Zilla Slab for the name, the panel heads and the stores; Work Sans for the text.
- The contours are one SVG path used by all panels; each panel shows its own slice, so the lines and the trail meet at the creases. Creases are soft gradients; the sheet has one soft shadow.

## Interaction

- At rest the map is flat and open. Only while it moves or is folded does the script add `is-3d`: it measures the tallest panel, stores that height in `--fm-ph`, and nests the panels in 3D so each fold stays attached to the one before.
- Fold: panel three turns onto panel two, then panel two onto panel one, and the sheet slides to the centre; the space under it closes afterwards. Open: the same in reverse, about 1.35 seconds.
- Below 1000px the panels fold upward on their top edges.
- Pressing the cover also opens the map.

## Accessibility and fallbacks

- Shop, social and legal links sit in labelled `<nav>` elements; each panel is a section labelled by its heading.
- The button has `aria-expanded` and `aria-controls`; while folded, the panels are `inert`.
- Instant 2px focus outlines; 44px targets on touch.
- Reduced motion: the map folds and opens at once.
- Without JavaScript the map is open and the fold button does not show.

## Content

- Your own words: type them over the name, the sentence, the button, the phone, the panel heads and the links. The cover takes the name from the top row. Links and stores may be more or fewer; the panels grow together. There is no photo.
- Stores, phone and email are samples, and the hours are marked as sample hours.

## Dependencies

- Google Fonts: Zilla Slab (500, 600, 700), Work Sans (400, 500, 600).

## Integrating into an existing codebase

- Plain HTML: paste the footer with its hidden SVG `<defs>`, the `.fm` CSS and the script; delete the sample page.
- React or Next.js: keep `open` in state, measure in a layout effect before adding `is-3d`, and clear the timer on unmount.
- Vue: the same with a `ref` and `nextTick`.
- Never put `overflow: hidden` on the sheet or the panels: it flattens the 3D.

## Acceptance checks

- All links, both addresses, the phone and the email show before anything is pressed.
- At 1440px folding plays panel three, then panel two, and the cover ends in the centre.
- While folded, Tab skips the panels; after opening, all links are reachable.
- A longer list makes all panels taller and the trail still clears the words.
- The trail meets at the creases on desktop.
- With JavaScript off the open map shows and every link works.
