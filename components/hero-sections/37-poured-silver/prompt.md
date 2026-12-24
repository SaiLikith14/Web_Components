# Poured Silver

Build a hero for Argent and Daughters, a fictional family of silversmiths. The headline is a pool of molten silver in the shape of heavy handwriting. It reflects a studio with soft lamps, moves slightly, and merges with loose drops that the visitor can push around.

## Composition

The headline is centred and very large, in two lines, with nothing else near it. The name is top left. The sentence is bottom left, the melt control in the middle and the button bottom right. On phones the headline has three lines.

## Art direction

One hot orange from edge to edge, like metal in a furnace, and bright silver. The silver mirrors white lamps above, a dark horizon, and the orange below. Text is near black. Oleo Script Bold for the headline, Questrial for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fa6000` heat (fills)
- `#9e2f00` deep
- `#291007` ink (text, lines, hover)
- `#fdf7f1` white (text, hover)
- `#291007` focus (focus ring)

**Type and sizes**

- Largest words ("Argent and Daughters") at 1440px wide: Oleo Script, 26px, weight 700, line height 1.3, letter spacing 0. At 390px wide: 22px.
- Body text: Questrial, 20px, weight 400, line height 1.35, letter spacing 0, in `#291007`.
- Main button "See the silver": 56px tall, corners 28px, side padding 28px, 19px at weight 400, `#fdf7f1` on `#291007`. Full width on phones.

## Interaction

Loose drops follow the pointer on springs, stretch, and flow into the letters when they touch. The surface of the metal ripples near the pointer. "Melt it" lets the letters sag and drip for a moment, and then they flow back into shape.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. The melt control is a button. The drawing stops when the drops have come to rest. Reduced motion shows the finished word, without drops that move. Without WebGL the headline is near white on orange.

## Content

Headline: "Poured by hand." Sentence: "Rings and cups cast in our own small foundry since we could lift the ladle." Button: "See the silver". Say that it is a sample shop.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Oleo Script and Questrial come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ps` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The metal looks smooth and round, with no hard steps.
- Drops join the letters with a soft neck, and snap off again.
- The orange page is mirrored in the lower edges.
- The word can be read at rest and two seconds after melting.
- The headline, sentence and button are visible at 1280 by 800.
