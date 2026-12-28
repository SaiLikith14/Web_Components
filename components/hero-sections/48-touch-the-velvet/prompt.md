# Touch the Velvet

Build a hero for Plush Row, a fictional small cinema with velvet seats. The whole screen is its curtain, close enough to touch. It hangs in deep peacock folds. Under the hand the pile turns: strokes to one side glow in copper, strokes to the other in sea green, so every touch leaves a coloured track.

## Composition

The headline fills the middle of the curtain over two lines, centred, woven in satin. The brand hangs at the top centre. At the bottom one row: the sentence at the left, the button in the middle, the smoothing button at the right.

## Art direction

One cloth, deep peacock, falling in slow vertical folds. All other colour is lamp light on pile: copper on one side, sea green on the other, mixed where strokes cross. The satin letters are pale champagne. Gravitas One for the headline, Mukta Malar for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#00181f` bg (page background, fills, text)
- `#f6e6c7` ink (text, fills)
- `#003f46` fold (fills)
- `#e8894a` copper (hover)
- `#e8894a` focus (focus ring)

**Type and sizes**

- Largest words ("Plush Row") at 1440px wide: Gravitas One, 20px, weight 400, line height 1.2, letter spacing 0. At 390px wide: 20px.
- Body text: Mukta Malar, 17px, weight 500, line height 1.35, letter spacing 0, in `#f6e6c7`.
- Main button "Reserve two seats": 52px tall, corners 26px, side padding 28px, 17px at weight 700, `#00181f` on `#f6e6c7`. Full width on phones.

## Interaction

The stroke follows the pointer one to one, wide and soft like a palm, and stays. On load an unseen hand draws one long wave under the headline. The smoothing button wipes the curtain from left to right with a broad stroke.

## Accessibility and fallbacks

The headline is a real h1, drawn a second time in the cloth. The smoothing button and a drawing button work from the keyboard. With reduced motion strokes appear, but nothing moves by itself. Without WebGL or scripting the headline stands in champagne on a dark curtain gradient.

## Content

Headline: "Go on, touch it." Sentence: "Thirty two velvet seats, one screen, no trailers." Button: "Reserve two seats". Small buttons: "Draw something" and "Smooth it". Say that the cinema is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gravitas One and Mukta Malar come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `vlv` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- A stroke to the left and a stroke to the right leave different colours.
- Strokes stay until they are smoothed.
- The headline can be read after any amount of stroking.
- The cloth is only drawn while it is touched.
- The headline, the sentence and the button are visible at 1280 by 800.
