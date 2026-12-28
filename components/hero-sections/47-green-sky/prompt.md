# Green Sky

Build a hero for Six Months Dark, a fictional company that takes people to the far north in winter. The screen is a night: curtains of northern light with real depth above a line of spruces, and all of it again, broken by small ripples, in a lake.

## Composition

The shore lies a little above the middle. The sky holds nothing but light, stars and the brand. The words stand in the lake, centred: the headline in one thin wide line, then the sentence, then the button, with the storm slider in one slim row at the very bottom.

## Art direction

Black blue night. The lower edge of each curtain is a sharp acid green, which fades upwards through teal into a dark crimson, as real auroras do when they are strong. Trees are pure black. Poiret One in pale ice for the headline, Maven Pro for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#00090f` bg (page background, fills, text)
- `#e3f6f5` ink (text, fills)
- `#a8c4c5` soft (text)
- `#56f57c` green (fills, hover)
- `#00513b` deep (fills)
- `#56f57c` focus (focus ring)

**Type and sizes**

- Largest words ("Stay up for this.") at 1440px wide: Poiret One, 178.6px, weight 400, line height 0.95, letter spacing -0.045em. At 390px wide: 93.6px.
- Body text: Maven Pro, 18px, weight 500, line height 1.45, letter spacing 0, in `#e3f6f5`.
- Main button "Choose a night": 52px tall, corners 26px, side padding 32px, 16px at weight 700, `#00090f` on `#e3f6f5`.

## Interaction

The curtains drift while they have energy and hang still when it is spent. Moving over the sky drags the nearest folds along and feeds them. The slider sets the strength of the storm from a faint arc to a sky full of rays.

## Accessibility and fallbacks

The headline is a real h1 on the darkest part of the water. The slider speaks the strength in words. With reduced motion one still night is shown for each strength. Without WebGL or scripting a still green glow over black remains. The drawing stops when the light is calm.

## Content

Headline: "Stay up for this." Sentence: "Nine winter nights above the Arctic Circle, with nobody around." Button: "Choose a night". Storm: from "Quiet" to "Once in ten years". Say that the trips are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Poiret One and Maven Pro come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `aur` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The lower edge of each curtain is sharper than the upper.
- The lake mirrors the sky above it and breaks it with ripples.
- The headline can be read at the strongest storm.
- The light comes to rest a few seconds after the last touch.
- The headline, the sentence and the button are visible at 1280 by 800.
