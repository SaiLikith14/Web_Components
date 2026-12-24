# Sticky Wall testimonials section

Build a testimonials section for Kanbo, a fictional planning board for small teams. The quotes are sticky notes on a framed whiteboard: four note colours, slight tilts, marker handwriting and a printed name strip on each note. Visitors push the notes around like on a real board, then press Tidy up to snap them into a grid. It should feel like a team room wall, not a review widget.

## Composition

- `<section class="sw" aria-labelledby="sw-title">` on a pale cool-grey wall, capped at 1200px and centred.
- One board: a 12px aluminium-grey frame with a darker 1px edge, near-white surface, 40px padding, and a marker tray with two CSS markers hanging off the bottom edge (`aria-hidden`).
- Board head in two columns: the h2 in marker handwriting with a hand-drawn SVG underline and the sample label on the left; Tidy up and a short hint on the right.
- Notes: a `<ul>` grid, 3 columns from 960px, 2 from 600px, 1 below. Each note is a `<figure>`: tape strip, `<blockquote>`, and a `<figcaption>` name strip (name, then role and company).
- Below 720px the head stacks. Below 600px notes are at most 340px wide and alternate left and right.

## Art direction

- `sw` tokens: wall oklch(91% 0.008 250), board oklch(98.5% 0.003 240), frame oklch(80% 0.01 250), ink oklch(22% 0.012 260), muted oklch(40% 0.015 260), marker blue oklch(47% 0.17 258); notes yellow oklch(93% 0.12 98), pink oklch(88% 0.075 2), mint oklch(91% 0.075 168), blue oklch(88% 0.06 235); strip near-white; tape translucent.
- Patrick Hand for the heading (40 to 72px, capped with a container query so the longest word fits) and notes (22px). Nunito Sans 400 to 800 for the UI and name strips.
- Each colour appears at most twice. Tilts of -3 to 3 degrees and small offsets set per `nth-child` make the grid look hand-placed. The name strip is rotated slightly against its note.

## Interaction

- A note's transform is `translate(offset + drag) rotate(tilt × k) scale(s)` from custom properties, so only `transform` animates.
- Hover or focus straightens a note to a third of its tilt (360ms, `cubic-bezier(0.2, 0.8, 0.2, 1)`).
- Drag: mouse and pen grab anywhere on a note; touch grabs the tape strip (`touch-action: none` there only), so phones still scroll. A lifted note straightens, scales to 1.03, fades in a deeper shadow and comes to the front. Notes stay inside the notes area.
- Keyboard: arrow keys move a focused note 16px, Shift plus arrow 64px.
- Tidy up clears tilts and offsets. Until a note moves again the button reads "Mess it up again" and restores the scatter. Both are announced politely.
- Positions persist in `sessionStorage` for this tab only and are re-clamped on resize.

## Accessibility and fallbacks

- With the script on, each note becomes focusable, gets `aria-roledescription="movable note"` and is described by the hint.
- Tidy up is the plain button alternative to dragging.
- Focus rings are 3px marker blue and instant.
- Reduced motion: no straightening, scaling or transitions.
- Without scripting the notes sit in the grid, readable, and the tools are hidden (gated by `[data-js]`).
- Ink on every note colour passes 4.5:1.

## Content

All six quotes, names, roles and companies are fictional samples. The visible label reads "Sample quotes for a fictional brand." Use only real, attributable quotes that customers have agreed to let you publish, and keep or adapt the label until every sample is replaced. Never add review counts, averages or logos.

## Dependencies

Google Fonts: Patrick Hand (400) and Nunito Sans (400, 600, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep positions (`{x, y}` per note) and the `tidy` and `moved` flags in state, render notes from an array, and attach pointer handlers through refs. Read `sessionStorage` in an effect.
- Vue: a reactive array with `v-for`, custom properties through `:style`.
- Plain HTML: paste the file and edit the notes.
- Map the `--sw-*` tokens to your design tokens, keep selectors under `.sw`, and keep note colours as modifier classes.

## Acceptance checks

- [ ] Dragging a note with a mouse moves it and keeps it on the board.
- [ ] On a phone the page scrolls over notes, and dragging by the tape moves one.
- [ ] A focused note moves 16px per arrow press, 64px with Shift.
- [ ] Tidy up straightens every note; "Mess it up again" restores the scatter.
- [ ] Positions survive a reload in the same tab only.
- [ ] Reduced motion: no transitions.
- [ ] With scripting off, all six quotes are readable and no tools show.
- [ ] No horizontal scroll from 320px to 1920px.
