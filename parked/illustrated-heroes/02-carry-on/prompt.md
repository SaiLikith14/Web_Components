# Carry On hero

Build a full-screen hero for Hopsack, a fictional luggage maker. An open cabin suitcase lies on a lemon-yellow floor, seen from directly above, with illustrated essentials in and around it. A big baggage tag tied to the case holds the headline "Will it all fit?" and a litre meter drawn as the tag's own barcode. The visitor packs the case and tries to shut it. It should feel like a toy you want to finish.

## Composition

- `<section class="co" aria-labelledby="co-title">` fills the screen. Everything is placed in scene units: `--u` is one unit in px, set from container units, so the whole drawing scales together.
- From 1000px: a 1280 by 800 unit scene, exactly one screen. The tag (360 units wide, turned -1.6deg) stands on the left, a striped cord runs to the case, and the open case (two halves, 386 by 518 units each) fills the right 60%. Loose items sit above and below it.
- 700 to 999px: the tag on top, both halves of the case below, loose items under them.
- Phone: the tag first, then the packing half at almost full width with the mesh half cropped off the left edge on purpose, then the loose items.
- Tag order: eyelet, h1, one sentence, barcode, count, main button, status line, perforation, two small buttons, four case sizes, sample note, Copy packing list.

## Art direction

- Light comes from the upper left. Every object has a base tone, a lit top-left edge, a shade side and a hard offset shadow (`drop-shadow` with no blur).
- Floor: painted boards from an SVG pattern (seams, nails, grain) under three slanted bands of window light. Lemon oklch(88% 0.17 97), lit 92.5%, seam oklch(74% 0.145 84).
- Case: tomato shell oklch(62% 0.215 31) with a gradient, a dashed 13-unit stroke that reads as ribs, a dark zip tape with dashed teeth, navy lining oklch(31% 0.078 264) and dark gradients on the top and left cavity walls. The lining is quilted in 66-unit squares: these are the packing grid.
- Lid inside: zip pocket, woven label, elastic band, and a mesh pattern over postcards, a boarding pass, socks and a cable. Lid outside: ribbed gradient pattern, corner guards with rivets, a metal badge, four original stickers, scuffs.
- Twelve items in inline SVG, each in a box of whole litres: sun hat 3x3, trainers 2x3, jumper 3x2, jeans, shirt and headphones 2x2, towel and umbrella 1x3, wash bag and camera 2x1, paperbacks 1x2, passport 1x1. Draw seams, laces, knit, weave and labels.
- Tag: cream card, chamfered corners by `clip-path`, tomato edges, faint fibre lines.
- Bricolage Grotesque throughout: h1 at 800, width 86%, 119 units on desktop and up to 80px on phones; body 500, buttons 700.

## Interaction

- Items are buttons. Tap, Enter or Space packs or unpacks. Drag with the pointer: the item lifts 7%, its shadow lengthens and a dashed outline shows the nearest free slot, turned if needed. Arrow keys nudge a packed item one square.
- One square is one litre and the case holds 35 (5 by 7). If there is no free slot, a small backtracking solver rearranges the load. Over 35 litres, the item lands on top of the pile.
- Settling plays a 420ms squash. The barcode has one bar per litre; extra litres turn the last bars tomato and taller.
- "Close the lid" swings the lid 180deg on its hinge in 3D (1s). If it fits, the case slides left and a zip puller runs round the track in 1.5s. If not, the lid stops at about 150deg, rattles, springs open, and an arrow names the bulkiest item, which wiggles.
- "Pack it for me" finds the set with the most items, then the most litres. "Find my size" stamps the smallest of 20, 35, 63 and 96 litres. "Copy packing list" copies plain text. "Start over" restores the first layout.

## Accessibility and fallbacks

- Item labels read "Sun hat, 9 litres" with `aria-pressed`. One polite status line reports each result.
- Every drag has a tap and a key. On phones items use `touch-action: pan-y`, so the page still scrolls.
- Reduced motion skips the swing, zip, squash and wiggle and shows the end state.
- Without scripting: the packed case, names on every item and the headline remain; the controls are hidden.

## Content

Hopsack, the items and their volumes are samples, labelled on the tag. Replace the items, sizes and litres with your own range.

## Dependencies

Google Fonts: Bricolage Grotesque (variable width and weight). No libraries, no image files.

## Integrating into an existing codebase

- React or Next.js: keep `items` with `slot`, `over` and `floor` in state, write the custom properties through `style`, and keep the lid animation in a ref with the Web Animations API.
- Vue: the same with `reactive` and `:style`. Plain HTML: paste the section, style and script.
- Map `--co-*` to your tokens and keep selectors under `.co`. To change capacity, change `COLS`, `ROWS` and the lining pattern together.

## Acceptance checks

- [ ] At 1280x800 and 1440x900 the whole hero fits with no scroll.
- [ ] Packing the headphones gives exactly 35 of 35 litres, and the lid zips shut.
- [ ] Adding the sun hat makes the lid bounce open and names the bulkiest item.
- [ ] Any load of 35 litres or less always finds a layout.
- [ ] Every action works by mouse, touch and keyboard.
- [ ] The copied list matches what is in the case.
- [ ] Reduced motion shows end states at once.
- [ ] No sideways scroll from 320px to 1920px.
