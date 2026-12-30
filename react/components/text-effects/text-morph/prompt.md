# Text Morph

Build this in React and TypeScript with strict types, as one `.tsx` file, with no dependency except React. Export it as `TextMorph`. It must work with no props at all.

## What it is

One large word on a canvas. One word breaks into dots and forms another. Move across it to control how far it has come.

## Look

The sample word is "FORM" in #f5f3ea on #161821, in the heaviest weight, as wide as the frame. The canvas is 1200 by 600 units and scales with its parent.

## How

Keep the pointer in canvas units (`mx`, `my`, `inside`) and move a point `px`, `py` slowly by itself while nobody touches it. `t` is the time in seconds, `X` and `Y` the middle, `W` and `H` the size. The drawing step:

```ts

```

## Props

- `text` (string): The word. Short words work best.
- `alternate` (string): The word it turns into.
- `color` (string): Colour of the letters.
- `background` (string): Colour behind them.
- `speed` (number): Speed of the motion. 1 is normal.
- `intensity` (number): Strength of the effect. 1 is normal.
- `paused` (boolean): Stops the motion.
- `font` (string): A CSS font family that is already loaded on the page.
- `poster` (boolean): Fills the whole frame like the sample poster, with sample lettering around the word.

## Care

- One `requestAnimationFrame` loop, asleep when it is out of view, paused or in a hidden tab. No React state per frame.
- Give the canvas `role="img"` and the word as its label. Let the page scroll normally under a finger.
- With `prefers-reduced-motion` draw it still, and answer only to the pointer.
- Remove every listener and observer on unmount.

## Done when

- It reads as the word at rest, from 320 to 1920 pixels wide.
- The one file works alone in an empty strict project.
