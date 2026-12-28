# Let It Grow

Build a hero for Long Grass, a fictional seller of meadow seed. The visitor looks through the grass from the height of a rabbit, against a low evening sun. A slider counts the weeks without mowing: at nought it is a striped lawn, at twelve it is a meadow with daisies, poppies and cornflowers.

## Composition

The horizon lies a little under the middle. The headline stands large in the sky, at the left, over two lines. Under it, still in the sky, one row holds the sentence and the button; on phones they stand below each other. The grass ends where the words end. A small solid label at the bottom left holds the weeks, the slider and what is in flower.

## Art direction

A real evening: aqua at the top of the sky, then butter, then peach at the horizon, with the sun behind the trees at the right. Blades are dark at the foot and glow yellow green where the light comes through. Poppy red, white and cornflower blue are the only strong colours. Kalnia for the headline, Ancizar Sans for the rest. Ink is a deep forest green.

## Interaction

On load the lawn grows to eight weeks. The slider grows or cuts it at any time, blade by blade, and each flower opens in its own week. The pointer parts the grass, which rises again slowly. Moving fast makes wind that rolls over the field and dies down. A button sends a breeze.

## Accessibility and fallbacks

The slider announces the weeks, and what is in flower is written out and announced. The breeze button does for the keyboard what the pointer does. With reduced motion the field is drawn once for each week, without wind. Without WebGL or scripting the sky, the headline and a plain green field remain. The drawing stops when the air is still.

## Content

Headline: "Put the mower away." Sentence: "Meadow seed that turns a tired lawn into a whole summer." Button: "Get a bag of seed". Flowers in the order they come: daisies, poppies, cornflowers, seed heads. Say that the weeks are a sample. To use your own words, type them in the h1 as plain text: they are split into lines and fitted. The sentence and the button follow under the last line.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Kalnia and Ancizar Sans come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `mdw` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The headline can be read at every week of the slider.
- Any headline typed in the h1 pushes the sentence and the button down and never covers them.
- Grass in front covers grass behind.
- At nought weeks it looks like a mown lawn with stripes.
- The field stands still a few seconds after the last touch.
- The headline, the sentence and the button are visible at 1280 by 800.
