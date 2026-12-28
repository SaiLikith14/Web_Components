# Touch the Velvet

Build a hero for Plush Row, a fictional small cinema with velvet seats. The whole screen is its curtain, close enough to touch. It hangs in deep peacock folds. Under the hand the pile turns: strokes to one side glow in copper, strokes to the other in sea green, so every touch leaves a coloured track.

## Composition

The headline fills the middle of the curtain over two or three lines, centred, woven in satin. The brand hangs at the top centre. At the bottom one row: the sentence at the left, the button in the middle, one small text button at the right.

## Art direction

One cloth, deep peacock, falling in slow vertical folds. All other colour is lamp light on pile: copper on one side, sea green on the other, mixed where strokes cross. The satin letters are pale champagne. Gravitas One for the headline, Mukta Malar for the rest.

## Interaction

The stroke follows the pointer one to one, wide and soft like a palm, and stays. On load an unseen hand brushes one broad, soft stroke across the curtain, so the copper shows before anyone touches it. The small button wipes the curtain smooth from left to right; pressed again, it brushes it.

## Accessibility and fallbacks

The headline is a real h1, drawn a second time in the cloth. The small button does both from the keyboard. With reduced motion strokes appear, but nothing moves by itself. Without WebGL or scripting the headline stands in champagne on a dark curtain gradient.

## Content

Headline: "Good films, velvet seats." Sentence: "Thirty two seats, one screen, no trailers. Tonight at eight." Button: "Reserve two seats". Small button: "Smooth the velvet", then "Stroke the velvet". Say that the cinema is a sample. To use your own words, type them in the h1 as plain text: they are split into lines, fitted and woven in.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gravitas One and Mukta Malar come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `vlv` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- A stroke to the left and a stroke to the right leave different colours.
- Strokes stay until they are smoothed.
- Any headline typed in the h1 is woven into the cloth and fits the curtain.
- The headline can be read after any amount of stroking.
- The cloth is only drawn while it is touched.
- The headline, the sentence and the button are visible at 1280 by 800.
