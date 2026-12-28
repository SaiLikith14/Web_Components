# The Long Way

Build a hero for Slow Line, a fictional company with sleeper trains. The page is the wall of a compartment, painted green, with one very wide window. Behind the glass runs a real landscape with fields, woods, a river and small villages, which the script marches through ray by ray.

## Composition

The window goes from edge to edge of the wall in the upper two thirds, with round corners and a brass rail under it. Under the window, on the plain wall, stands the headline at the left in one line, the sentence and the button at the right. The brass rail is the slider for the time.

## Art direction

Wall in deep bottle green with a soft light from the window on it. Land in summer colours: wheat, rape, clover and dark woods, then copper evening, blue dusk, and at night only lamps in the villages and the moon on the river. Kaisei Decol for the headline, Trirong for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#193e2a` bg (page background, fills, text)
- `#f2ebd2` ink (text, fills, hover)
- `#0a281a` deep (lines, text)
- `#dab060` brass (fills)
- `#9ed0e5` sky (fills)
- `#b6a643` field (fills)
- `#dab060` focus (focus ring)

**Type and sizes**

- Largest words ("Take the long way.") at 1440px wide: Kaisei Decol, 116.9px, weight 500, line height 1, letter spacing -0.045em. At 390px wide: 65.9px.
- Body text: Trirong, 18px, weight 400, line height 1.4, letter spacing 0, in `#f2ebd2`.
- Main button "Pick a berth": 52px tall, corners 26px, side padding 28px, 17px at weight 600, `#0a281a` on `#dab060`.

## Interaction

On load the train rolls and slowly stops at a good view. Dragging the land pulls the train along one to one, and it runs on for a while. The slider sets the hour and moves the train with it. Lamps come on one village after another.

## Accessibility and fallbacks

The headline is a real h1 on the plain wall. The slider speaks the hour. With reduced motion the train stands and only the light changes. Without WebGL or scripting the window shows a gradient of sky and field.

## Content

Headline: "Take the long way." Sentence: "Fourteen hours, one bed, and nothing to do but look." Button: "Pick a berth". Times from 12:00 to 24:00. Say that the train is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Kaisei Decol and Trirong come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `lwy` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Near fields pass faster than far hills.
- At night villages have lights and the land is dark, not black.
- The train keeps rolling after a drag and comes to rest.
- The words never lie on the moving land.
- The headline, the sentence and the button are visible at 1280 by 800.
