# Green Sky

Build a hero for Six Months Dark, a fictional company that takes people to the far north in winter. The screen is a night: curtains of northern light with real depth above a line of spruces, and all of it again, broken by small ripples, in a lake.

## Composition

The shore lies a little above the middle. The sky holds nothing but light, stars and the brand. The words stand in the lake, centred: the headline in one thin wide line or two, then the sentence, then the button, with the storm slider in one slim row at the very bottom.

## Art direction

Black blue night. The lower edge of each curtain is a sharp acid green, which fades upwards through teal into a dark crimson, as real auroras do when they are strong. Trees are pure black. Poiret One in pale ice for the headline, Maven Pro for the rest.

## Interaction

The curtains drift while they have energy and hang still when it is spent. Moving over the sky drags the nearest folds along and feeds them. The slider sets the strength of the storm from a faint arc to a sky full of rays.

## Accessibility and fallbacks

The headline is a real h1 on the darkest part of the water. The slider speaks the strength in words. With reduced motion one still night is shown for each strength. Without WebGL or scripting a still green glow over black remains. The drawing stops when the light is calm.

## Content

Headline: "Stay up for this." Sentence: "Nine winter nights above the Arctic Circle, with nobody around." Button: "Choose a night". Storm: from "Quiet" to "Once in ten years". Say that the trips are samples. To use your own words, type them in the h1 as plain text: they are split into lines and fitted.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Poiret One and Maven Pro come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `aur` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The lower edge of each curtain is sharper than the upper.
- The lake mirrors the sky above it and breaks it with ripples.
- Any headline typed in the h1 fits in the lake and can be read at the strongest storm.
- The light comes to rest a few seconds after the last touch.
- The headline, the sentence and the button are visible at 1280 by 800.
