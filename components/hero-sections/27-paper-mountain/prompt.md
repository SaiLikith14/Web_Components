# Paper Mountain

Build a hero for Contour Club, a fictional maker of walking maps. The whole screen is a landscape made of stacked sheets of cut paper, like a map with real height. The headline is cut from the top sheet. The visitor controls the time of day, and the sun throws true shadows from every edge.

## Composition

The landscape fills the screen, with its summit right of centre. The headline is large, on the left, in two lines. Along the bottom lies a flat lake, and the words sit on it: the sentence and button on the left, the clock on the right. On phones the headline takes three lines and the lake holds everything else.

## Art direction

Paper only: flat colour, crisp cut edges, faint grain, and shadow. Each time of day has its own set of papers: rose and slate at dawn, moss and cream at noon, rust and plum at dusk, navy at night. Lilita One for the headline, as it looks cut with scissors. Alegreya Sans for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fcf4e5` letter (text, fills, lines)
- `#071f20` ink (text, hover)
- `#2d3d5a` dawn low
- `#986694` dawn mid
- `#e8a587` dawn top
- `#004d54` noon low
- `#357a47` noon mid
- `#b5b358` noon top
- `#421e3f` dusk low
- `#ac312a` dusk mid
- `#ea942f` dusk top
- `#0c152a` night low
- `#1f345c` night mid
- `#426d91` night top
- `#004d54` lake (fills)
- `#fcf4e5` focus (focus ring)

**Type and sizes**

- Largest words ("07:30") at 1440px wide: Lilita One, 36px, weight 400, line height 1, letter spacing 0. At 390px wide: 36px.
- Body text: Alegreya Sans, 24px, weight 700, line height 1.15, letter spacing 0, in `#fcf4e5`.
- Main button "Find a map": 56px tall, corners 0px, side padding 28px, 20px at weight 700, `#071f20` on `#fcf4e5`. Full width on phones.

## Interaction

Moving the pointer from left to right takes the sun across the sky. Shadows are long at dawn and dusk and short at noon, and they turn as the sun moves. The colours of the paper change with the hour. The clock is a slider that shows the time.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. The clock is a normal slider with a spoken time. The picture is only drawn when the hour changes. With reduced motion the sun jumps instead of gliding. Without WebGL the headline is cream on one flat green sheet.

## Content

Headline: "Get up there." Sentence: "Folding maps for walkers who like to earn the view." Button: "Find a map". Clock from 05:00 to 21:00. Say that it is a sample shop.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Lilita One and Alegreya Sans come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pm` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Shadows point away from the sun at every hour.
- Higher sheets throw longer shadows than lower ones.
- The headline throws a shadow onto the mountain.
- Nothing is drawn while the sun stands still.
- The headline, sentence and button are visible at 1280 by 800.
