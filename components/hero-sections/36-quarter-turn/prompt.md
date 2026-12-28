# Quarter Turn

Build a hero for Azenha Tileworks, a fictional tile factory. The whole screen is a wall of square glazed tiles. Every tile carries the same drawing, and each can be turned by a quarter, so the wall makes endless patterns. A field of plain tiles in the middle left carries the words.

## Composition

A strict grid of square tiles from edge to edge. A block of plain cream tiles, exactly on the grid, holds the headline, the sentence and the button. The headline gets smaller when it needs four lines, so nothing leaves the block. Pattern choices stand in the last row of that block. On phones the block takes the lower part of the screen and the wall the upper.

## Art direction

Glaze colours of an old kitchen: bottle green, terracotta, ochre and cream, with pale grout. Each tile has a soft bevel and a small shine, and the glaze differs a little from tile to tile. Rakkas for the headline, Tajawal for the rest.

## Interaction

A tile turns by a quarter when the pointer passes over it, lifting off the wall for a moment. A press sends a round wave through the wall, turning each tile as it passes. Three patterns can be chosen, and the wall changes tile by tile. "Shuffle" gives each tile a random turn.

## Accessibility and fallbacks

The headline is a real h1 on a solid block. The patterns are radio buttons and "Shuffle" is a button. The wall is drawn only while something turns. With reduced motion tiles change at once. Without scripting the plain block stands on green.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. For your own pattern, take the <img class="qt-own"> line out of its comment and put in a square picture of one tile, cloth or print: every tile on the wall then shows it, and the pattern choice goes away. Sample headline: "Turn one, change all of it." Sentence: "Tiles pressed, glazed and fired by hand, twenty to a box." Button: "Order a box, $60". Patterns: Vine, Fan, Kite. Say that price and shop are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rakkas and Tajawal come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `qt` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- With a headline of seven words, everything still fits inside the block.
- Choosing a pattern lays the tiles in order, so the drawings join up.
- The text block lies exactly on the grid.
- The wave starts at the pressed tile and is round.
- Nothing is drawn while nothing turns.
- The headline, sentence and button are visible at 1280 by 800.
