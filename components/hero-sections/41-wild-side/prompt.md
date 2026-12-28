# Wild Side

Build a hero for Plain Bar, a fictional maker of plain soap. The screen is one soap film, stretched upright. Gravity pulls it thin at the top, where a real film turns black, and thick at the bottom, where it glows in bands of gold, magenta, blue and green. The headline stands in the black.

## Composition

The upper part is black film. The brand, the sentence and the button share one row at the top, and under it the headline runs over the whole width in one line, as tall as it can be. On phones it takes two lines, with the sentence and the button below. Below, the colours fill the whole width. Two small solid buttons stand at the bottom left. There is no other interface.

## Art direction

All colour is computed: light that bounces off the front and the back of the film cancels some wavelengths and doubles others. From thin to thick that gives black, silver, straw, magenta, blue, green, and then paler pink and green. The words are a warm white. Imbue, tall and fine, for the headline, and Wix Madefor Text for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#060508` bg (page background, fills, hover)
- `#f8f5ec` ink (text, lines, hover)
- `#d4d1c6` silver (fills)
- `#e7b551` straw (fills)
- `#c80082` rose (fills)
- `#007dc2` blue (fills)
- `#68db70` green (fills)
- `#f6d653` focus (focus ring, hover)

**Type and sizes**

- Largest words ("Soap has") at 1440px wide: Imbue, 272.2px, weight 400, line height 0.86, letter spacing -0.045em. At 390px wide: 134.6px.
- Body text: Wix Madefor Text, 20px, weight 500, line height 1.35, letter spacing 0, in `#f8f5ec`.
- Main button "Buy the bar, $9": 56px tall, corners 0px, side padding 28px, 17px at weight 700, `#060508` on `#f8f5ec`.

## Interaction

Moving over the film blows it: colours curl, fold and stretch like a liquid, and calm down within seconds, keeping their last shape. Pressing the film pops it from that spot in a third of a second, with a bright rim, and a fresh film is pulled up from the bottom. One button blows across the film, the other pops it.

## Accessibility and fallbacks

The headline is a real h1 on black. Both effects have buttons. Nothing depends on colour. With reduced motion the film is shown still, and a press on a button swaps it for another still film. Without WebGL or scripting a still gradient with the same order of colours takes its place. The drawing stops when the film is calm.

## Content

Headline: "Soap has a wild side." Sentence: "All these colours are only soap, water and light." Button: "Buy the bar, $9". Small buttons: "Blow on it" and "Pop it". Say that the price is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Imbue and Wix Madefor Text come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sfm` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The order of the colours follows the thickness: black, silver, straw, magenta, blue, green.
- The words always stand on black, however hard the film is blown.
- A popped film opens from the pressed spot.
- The film comes to rest and the drawing stops a few seconds after the last touch.
- The headline, the sentence and the button are visible at 1280 by 800.
