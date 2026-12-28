# Island navbar

Build the navigation for Orbit, a headphone maker, as a single black pill floating centred near the top of a light grey page: wordmark, four links and a bag. Hovering, focusing or tapping Products or Support does not drop a menu under the pill; the pill itself grows into a larger rounded panel holding that section's links and a one-line note, then shrinks back. One shape, morphing, quiet and precise.

## Composition

- `<header class="il">` is sticky and 80px tall with a transparent background; the island is absolutely placed 12px from its top, centred, `width: min(840px, calc(100% - 24px))`. The header ignores pointer events so the page underneath stays clickable; the island's children opt back in.
- The island is the `<nav aria-label="Main">`. Inside: a black background layer, the bar, and the panels.
- 768px and up: the bar is `fit-content` and centred: the "orbit" wordmark with a ring mark, Products (button), Listen (current, on a raised capsule), Support (button), Stores, and a bag link with its word. Each item is 44px tall inside 4px padding, so the pill is 52px. Section panels share one grid cell; links sit in two columns of large type, a hairline above the note.
- Under 768px: the bar spans the island (wordmark left, Bag and Menu right, both with their word beside the icon). Menu grows the island into one panel: Listen and Stores in 24px type, then the Products and Support sections under small headings. The script moves the plain links into the panel so tab order matches what you see.

## Art direction

- Tokens with the `il` prefix: page oklch(95.5% 0.003 255), page blocks oklch(90.5% 0.004 255), pill oklch(15% 0.004 255), raised oklch(25% 0.006 255), rule oklch(31% 0.006 255), text oklch(98.5% 0.002 255), muted oklch(76% 0.008 255), focus blue oklch(72% 0.15 245).
- Albert Sans 400 to 700. Wordmark 18px bold at -0.02em, bar links 15px medium, panel links 20px semibold, notes and product descriptors 14px muted.
- The cool blue is the only colour: focus rings and panel-link hover. Hover and the current page in the bar are a raised grey capsule; the current page is also semibold. No shadows; the black shape does the work.

## Interaction

- The morph: the background layer is clipped with `clip-path: inset(top right bottom left round 26px)` to the bar's measured rectangle. Opening switches it to `inset(0 0 var(--il-ob) 0 round 28px)`, where `--il-ob` stops it under the active section. It transitions over 440ms on `cubic-bezier(0.32, 0.72, 0, 1)`. Width and height never animate.
- The script measures after layout, on resize (ResizeObserver) and when fonts load, and only turns the transition on after two frames.
- Section content fades in over 220ms after a 120ms delay, rising 4px; it leaves in 140ms.
- Mouse: entering Products or Support opens that panel; moving between them swaps the panel and the shape follows. Hovering another bar item, or leaving the island, closes after 140ms or 260ms; re-entering cancels.
- Click or tap toggles. A click after a hover-open keeps it open.
- Keyboard: keyboard focus on a trigger previews its panel. Tab or ArrowDown moves into the panel, Up and Down move between links, Shift+Tab from the first link returns to the trigger, Tab past the last goes to the next bar item and closes. Esc closes and returns focus without reopening.
- Clicking outside, focus leaving the island, or choosing a link closes it.

## Accessibility and fallbacks

- Skip link to `#main` first, visible on focus. Products and Support are buttons with `aria-expanded` and `aria-controls`; the menu button controls the panels. The bag link reads "Bag, empty".
- Focus rings are 2px blue and instant. Targets are at least 44px.
- Reduced motion: no clip-path transition, no fades or press scale.
- Without JavaScript the island renders open and in flow, both sections in two columns (stacked on phones), so every link is reachable.

## Content

Orbit, the product names and descriptors, the support links and both notes are placeholders. To make it yours, type over the names, and move `aria-current="page"`. Only one menu? Delete the other button and its `<section>`. Plain links can be added or deleted freely.

## Dependencies

Google Fonts: Albert Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `view` in state, measure in a layout effect with a ResizeObserver, and write the insets as CSS variables on the header ref. Render the plain links in the panel on small screens instead of moving DOM.
- Vue: the same with `ref`s and `watch` on the view.
- Plain HTML: paste as is.
- Map the `--il-*` tokens to your palette and keep selectors under `.il`.

## Acceptance checks

- [ ] Hovering Products grows the pill into one black panel; moving to Support reshapes it.
- [ ] No width or height animation: only `clip-path`, `opacity` and `transform`.
- [ ] Tab reaches every sub-link and leaves cleanly; Esc returns focus.
- [ ] A tap outside closes it on touch.
- [ ] Under 768px Menu opens all links in one panel in visual tab order.
- [ ] With scripting off the island shows open and every link works.
- [ ] Reduced motion swaps shapes instantly.
- [ ] No horizontal scroll from 320px to 1920px.
