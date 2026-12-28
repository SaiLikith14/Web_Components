# Wild Side

Build a hero for Plain Bar, a fictional maker of plain soap. The screen is one soap film, stretched upright. Gravity pulls it thin at the top, where a real film turns black, and thick at the bottom, where it glows in bands of gold, magenta, blue and green. The headline stands in the black.

## Composition

The upper part is black film. The brand stands at the top left, and under it the headline runs over the whole width in one line, as tall as it can be; longer ones take two. Below, the colours fill the whole width. At the bottom right a black panel lies on the film: a square photo of the product, flush with its edges, and beside it the sentence and the button. On phones the headline takes two or three lines and the panel runs over the full width.

## Art direction

All colour is computed: light that bounces off the front and the back of the film cancels some wavelengths and doubles others. From thin to thick that gives black, silver, straw, magenta, blue, green, and then paler pink and green. The words are a warm white. Imbue, tall and fine, for the headline, and Wix Madefor Text for the rest.

## Interaction

Moving over the film blows it: colours curl, fold and stretch like a liquid, and calm down within seconds, keeping their last shape. Pressing the film pops it from that spot in a third of a second, with a bright rim, and a fresh film is pulled up from the bottom. The film has no buttons of its own: the only thing to press is the offer.

## Accessibility and fallbacks

The headline is a real h1 on black. The film is decoration, so nothing is lost without a pointer. Nothing depends on colour. With reduced motion the film is shown still, and a press swaps it for another still film. Without WebGL or scripting a still gradient with the same order of colours takes its place. The drawing stops when the film is calm.

## Content

Headline: "Soap has a wild side." Sentence: "One plain white bar. The colours are only soap, water and light." Button: "Buy the bar, $9". Say that the price is a sample and credit the photographer. To make it yours, type plain text in the h1 and swap the photo: any square picture of a product, a bottle or a record works.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Imbue and Wix Madefor Text come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sfm` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The order of the colours follows the thickness: black, silver, straw, magenta, blue, green.
- The words always stand on black, however hard the film is blown.
- A popped film opens from the pressed spot.
- The film comes to rest and the drawing stops a few seconds after the last touch.
- Any headline typed in the h1 is fitted, and the colours begin under its last word.
- The headline, the photo, the sentence and the button are visible at 1280 by 800.
