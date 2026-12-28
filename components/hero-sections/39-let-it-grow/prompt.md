# Let It Grow

Build a hero for Long Grass, a fictional seller of meadow seed. The visitor looks through the grass from the height of a rabbit, against a low evening sun. A slider counts the weeks without mowing: at nought it is a striped lawn, at twelve it is a meadow with daisies, poppies and cornflowers.

## Composition

The horizon lies a little under the middle. The headline stands large in the sky, at the left, over two lines, and the grass grows in front of its lower edge. The sentence and the button stand in the sky at the right of the second line. A small solid label at the bottom left holds the weeks, the slider and what is in flower.

## Art direction

A real evening: aqua at the top of the sky, then butter, then peach at the horizon, with the sun behind the trees at the right. Blades are dark at the foot and glow yellow green where the light comes through. Poppy red, white and cornflower blue are the only strong colours. Kalnia for the headline, Ancizar Sans for the rest. Ink is a deep forest green.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f0dda9` bg (page background, fills)
- `#7dc4d5` high (fills)
- `#e6e4ba` mid (fills)
- `#ffc787` low (fills)
- `#fff5bc` sun (fills)
- `#526e2a` field (fills)
- `#203e1a` foot (fills)
- `#062f19` ink (text, fills, lines)
- `#faf5e3` label (text, fills, hover)
- `#d42515` poppy (hover, fills)
- `#062f19` focus (focus ring)

**Type and sizes**

- Largest words ("Put the mower") at 1440px wide: Kalnia, 172.8px, weight 600, line height 0.94, letter spacing -0.03em. At 390px wide: 67.9px.
- Body text: Ancizar Sans, 22px, weight 500, line height 1.3, letter spacing 0, in `#062f19`.
- Main button "Get a bag of seed": 56px tall, corners 28px, side padding 28px, 17px at weight 700, `#faf5e3` on `#062f19`.

## Interaction

On load the lawn grows to eight weeks. The slider grows or cuts it at any time, blade by blade, and each flower opens in its own week. The pointer parts the grass, which rises again slowly. Moving fast makes wind that rolls over the field and dies down. A button sends a breeze.

## Accessibility and fallbacks

The slider announces the weeks, and what is in flower is written out and announced. The breeze button does for the keyboard what the pointer does. With reduced motion the field is drawn once for each week, without wind. Without WebGL or scripting the sky, the headline and a plain green field remain. The drawing stops when the air is still.

## Content

Headline: "Put the mower away." Sentence: "Meadow seed that turns a tired lawn into a whole summer." Button: "Get a bag of seed". Flowers in the order they come: daisies, poppies, cornflowers, seed heads. Say that the weeks are a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Kalnia and Ancizar Sans come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `mdw` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The headline can be read at every week of the slider.
- Grass in front covers grass behind, and the lower edge of the headline.
- At nought weeks it looks like a mown lawn with stripes.
- The field stands still a few seconds after the last touch.
- The headline, the sentence and the button are visible at 1280 by 800.
