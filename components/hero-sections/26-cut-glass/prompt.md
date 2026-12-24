# Cut Glass

Build a hero for Half Light, a fictional maker of patterned window glass. One bright photo of tulips stands behind five tall panes, and each pane is a different glass. The visitor sees the product at work before reading about it.

## Composition

Two parts. On the left, a flat blue panel holds the name, a tall headline, the sentence and the button. On the right, from top to bottom of the screen, five equal panes with thin gaps show the photo. A row of glass names sits under the text. On phones the glass is on top with three panes, and the words lie under it.

## Art direction

The photo brings the colour: pink, violet, yellow and leaf green on white. The panel is one deep, clean blue with white type. Gupter, a narrow serif, echoes the tall panes. Ysabeau for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#103184` panel (fills, text)
- `#f5f9fc` white (text, lines, fills)
- `#b3c5e5` soft (text, hover)
- `#0a1d4c` gap (fills)
- `#f5f9fc` focus (focus ring)

**Type and sizes**

- Largest words ("See a") at 1440px wide: Gupter, 171.2px, weight 500, line height 0.84, letter spacing -0.045em. At 390px wide: 73.5px.
- Body text: Ysabeau, 22px, weight 500, line height 1.25, letter spacing 0, in `#f5f9fc`.
- Main button "Order a sample": 56px tall, corners 0px, side padding 28px, 19px at weight 700, `#103184` on `#f5f9fc`. Full width on phones.

## Interaction

Each glass bends the photo in its own way: fine ribs, wide ribs, hammered dimples, small squares, and frost. Moving over a pane clears it, starting at the pointer and spreading up and down. Leaving lets the pattern grow back. Choosing a name gives all five panes the same glass.

## Accessibility and fallbacks

The photo has a real text description and stays in the page under the drawing. The glass names are radio buttons. The drawing stops when nothing changes. With reduced motion the panes clear at once. Without WebGL the plain photo is shown.

## Content

Headline: "See a little less." Sentence: "Patterned glass for doors and windows that lets in light and keeps out looks." Button: "Order a sample". Glass: Mixed, Fine rib, Wide rib, Hammered, Squares, Frost. Say that it is a sample shop.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gupter and Ysabeau come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cg` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The five patterns are clearly different.
- The colours of the tulips can be recognised through every glass.
- A pane clears from the pointer outwards.
- Nothing is drawn while nothing changes.
- The headline, sentence and button are visible at 1280 by 800.
