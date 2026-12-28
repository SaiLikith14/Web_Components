# Before and After testimonials section

Build a testimonials section for Tidyhouse, a fictional home-organising service. Each customer describes one room twice, before and after. A photo of the mess and a photo of the tidy room share one stage, split by a draggable divider, and the two short quotes stand large beside it. Tabs switch between two rooms. Cleaners, decorators, gardeners, dentists and builders have the same story to show.

## Composition

- `<section class="ba" aria-labelledby="ba-title">` on warm paper, content capped at 1160px.
- Top row: the h2 "Before and after, in their own words" with the second phrase on a yellow highlight, and one filled button ("Book a tidy-up") at its foot. Stacks below 860px. The sample line and photo credits close the section.
- Controls row: room tabs (Kitchen, Workshop) on the left, a "Show" group with Before, Both and After buttons on the right; the one that matches the divider is yellow.
- One tab panel per room, each a `<figure>` in two columns (`7fr` and `4fr`, 48px apart): the stage, and beside it the before quote, the after quote and a `<figcaption>` with the name, role and workplace.
- Stage: 7:5 with 16px corners, square on phones. Both photos fill the same area with `object-fit: cover`.
- Below 860px the words follow the stage, before first.

## Art direction

- Tokens with the `ba` prefix: paper oklch(98.5% 0.004 95), white oklch(99.6% 0.003 95), ink oklch(21% 0.015 265), muted oklch(42% 0.012 265), yellow oklch(90% 0.15 96).
- Archivo, variable width and weight. The h2 is 850 weight at 115% width, 36 to 68px, capped at 11cqi of its column. Quotes are 600 weight, 22 to 32px. Labels and tabs are 700.
- Photos carry the colour. Choose pairs that show the same kind of room, crowded in one and in order in the other, with a similar camera distance. Yellow is used for the highlight, the After label, the chosen Show button and the handle's focus ring only. Credit each photographer on the page.

## Interaction

- The before layer sits on top, clipped with `clip-path: inset(0 calc(100% - pos%) 0 0)`. The divider layer moves with `translateX(pos%)`.
- The handle is `role="slider"` with `aria-valuenow` (the before share, 0 to 100), `aria-valuetext` ("Before 60 percent, after 40 percent") and `aria-orientation`.
- Pointer: pressing anywhere on the stage jumps the divider there and drags it. The stage keeps `touch-action: pan-y`, so a page still scrolls when a finger starts on it.
- Keys move the divider in the arrow's direction by 5, Page Up and Page Down by 20, Home and End to the ends.
- Before, Both and After snap to 100, 50 and 0 with a 420ms `cubic-bezier(0.2, 0.8, 0.2, 1)` glide, announced in a polite live region. They carry `aria-pressed`, which also follows a drag or the keys. Dragging has no transition.
- Tabs follow the tabs pattern: roving tabindex, arrow keys, Home and End, automatic activation.

## Accessibility and fallbacks

- Both quotes are ordinary text in reading order, and both photos have descriptions.
- The Show buttons are the plain alternative to dragging.
- Focus rings are 3px ink and instant, yellow on the handle.
- Reduced motion: no glide.
- Without scripting the controls are hidden (gated by `[data-js]`), each room shows a visible heading, and the two photos sit side by side.

## Content

All quotes, names, roles and workplaces are fictional samples. The visible label reads "Sample quotes for a fictional brand." Publish only real, attributable quotes the customer agreed to share, and keep or adapt the label until then.

To make it yours: type over the heading, button, quotes and names. Change the two photos in each panel (`src` and `alt`); before and after shots taken from the same spot work best. Each tab takes its name from the panel's h3, so copying a panel with a new `id` adds a customer. For a customer photo, put `<img src="photo.jpg" alt="">` first in the `<figcaption>`; it becomes a 56px circle.

## Dependencies

Google Fonts: Archivo (variable width 62 to 125, weight 400 to 900). No libraries.

## Integrating into an existing codebase

- React or Next.js: a `<Comparison before after />` component holding `pos` in state and writing `--ba-pos` through `style`; tabs as a separate component.
- Vue: the same with `ref` and `:style`.
- Plain HTML: paste the file and edit the panels.
- Map the `--ba-*` tokens to yours and keep selectors under `.ba`.

## Acceptance checks

- [ ] At 50 each photo shows half of the stage, and both quotes are readable at every position.
- [ ] Dragging the divider uncovers either photo smoothly.
- [ ] Arrow keys move the divider and screen readers hear the percentages.
- [ ] Before, Both and After snap the divider, light up and are announced.
- [ ] Tabs switch rooms with arrow keys.
- [ ] On a phone the divider drags sideways and the page still scrolls over the stage.
- [ ] Scripting off: both rooms, all four photos and all four quotes are visible.
- [ ] No horizontal scroll from 320px to 1920px.
