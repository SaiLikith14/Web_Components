# Quarter Turn

Build a hero for Azenha Tileworks, a fictional tile factory. The whole screen is a wall of square glazed tiles. Every tile carries the same drawing, and each can be turned by a quarter, so the wall makes endless patterns. A field of plain tiles in the middle left carries the words.

## Composition

A strict grid of square tiles from edge to edge. A block of plain cream tiles, exactly on the grid, holds the headline, the sentence and the button. Pattern choices stand in the last row of that block. On phones the block takes the lower part of the screen and the wall the upper.

## Art direction

Glaze colours of an old kitchen: bottle green, terracotta, ochre and cream, with pale grout. Each tile has a soft bevel and a small shine, and the glaze differs a little from tile to tile. Rakkas for the headline, Tajawal for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#134e34` green (fills, text, lines)
- `#c96135` clay (text, lines)
- `#e4ad44` ochre (hover)
- `#f3ebd5` cream (fills, text)
- `#c4bdac` grout (fills)
- `#0c1a0f` shade
- `#134e34` focus (focus ring)

**Type and sizes**

- Largest words ("Turn one,") at 1440px wide: Rakkas, 122px, weight 400, line height 0.94, letter spacing -0.01em. At 390px wide: 77px.
- Body text: Tajawal, 22px, weight 500, line height 1.25, letter spacing 0, in `#134e34`.
- Main button "Order a box, $60": 56px tall, corners 0px, side padding 28px, 19px at weight 700, `#f3ebd5` on `#134e34`. Full width on phones.

## Interaction

A tile turns by a quarter when the pointer passes over it, lifting off the wall for a moment. A press sends a round wave through the wall, turning each tile as it passes. Three patterns can be chosen, and the wall changes tile by tile. "Shuffle" gives each tile a random turn.

## Accessibility and fallbacks

The headline is a real h1 on a solid block. The patterns are radio buttons and "Shuffle" is a button. The wall is drawn only while something turns. With reduced motion tiles change at once. Without scripting the plain block stands on green.

## Content

Headline: "Turn one, change all of it." Sentence: "Tiles pressed, glazed and fired by hand, twenty to a box." Button: "Order a box, $60". Patterns: Vine, Fan, Kite. Say that price and shop are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rakkas and Tajawal come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `qt` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Choosing a pattern lays the tiles in order, so the drawings join up.
- The text block lies exactly on the grid.
- The wave starts at the pressed tile and is round.
- Nothing is drawn while nothing turns.
- The headline, sentence and button are visible at 1280 by 800.
