# Wash Day

Build a hero for Saltgrass Linen, a fictional maker of bed linen. A large sheet hangs from a washing line with the headline printed on it. The sheet is a real cloth simulation. It should feel like a warm, windy morning.

## Composition

The rope crosses the screen near the top, and the sheet hangs from six pegs, almost as wide as the page and a little over half its height. Under it, the sentence and the button sit on the left, and the wind control sits on the right. On phones the sheet takes the top half and the headline breaks into three to five lines. The print always keeps clear of the hem, at any length.

## Art direction

Two colours only: deep green and pale pink. The page is green, the sheet is pink, and the print on the sheet is the same green, so the letters look like holes. Folds are made by light alone. Rozha One for the print, because its thick strokes survive a fold. Ysabeau Office for the rest.

## Interaction

Moving the pointer across the sheet pushes the cloth along with it. A press takes hold of the nearest point, and it can be pulled until let go. The wind slider runs from still air to a strong blow. "Shake it out" sends one hard ripple across.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. The wind slider works with the arrow keys and says its value in words. At "Still" the cloth comes to rest and the drawing loop stops. Reduced motion starts at "Still". Without WebGL the sheet is a flat pink panel with the headline on it.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. The sheet can be any cloth you sell: change its colour and the print colour with the --wd-sheet and --wd-field tokens. Sample headline: "Dried by the wind." Sentence: "Bed linen washed soft in sea air, never in a machine." Button: "Shop the sheets". Wind: Still, Light, Fresh, Strong. Say that it is a sample shop.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rozha One and Ysabeau Office come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wd` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every word of a seven-word headline is printed inside the sheet, on a laptop and a phone.
- The headline can be read in light wind.
- The cloth never tears, stretches like rubber or flies through the pegs.
- Letting go of a corner swings it back with weight.
- At "Still" nothing runs.
- The headline, sentence and button are visible at 1280 by 800.
