# Every Part Has a Job

Build a hero for Tall Case, a fictional workshop that repairs watches and clocks. A clockwork hangs in the air of a pale studio: plates, barrel, a train of brass wheels with steel pinions, an escape wheel, a balance with its hairspring, blued screws and red jewels. It can be pulled apart along its axis like a drawing of its parts.

## Composition

The clockwork takes the right two thirds and may leave the frame a little. The headline stands at the left in two to four lines and keeps to its own part of the page; the sentence and the button stand under it. The slider for pulling apart lies at the bottom right with a small button that winds the movement.

## Art direction

Pale grey green mist, no horizon. Warm brass, cold steel, blued screws, ruby red as the only strong colour. The light is that of a large window. Brygada 1918 in regular weight for the headline, Asta Sans for the rest.

## Interaction

On load the parts fly together and the train starts to run, then it slows down and stops. The slider pulls the layers apart one to one. Dragging turns the whole movement with some weight. Winding lets it run again for a few seconds.

## Accessibility and fallbacks

The headline is a real h1 on the plain mist. The slider speaks how far the movement is open. The wind button works from the keyboard. With reduced motion nothing runs by itself and parts change place at once. Without WebGL or scripting the words stand on a pale gradient.

## Content

Headline: "Every part has a job." Sentence: "We take your watch apart, clean all of it, and there is nothing left over." Button: "Send in a watch". Small button: "Wind it". Say that the workshop is a sample. To use your own words, type them in the h1 as plain text: they are split into lines and fitted.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Brygada 1918 and Asta Sans come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `tck` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Any headline typed in the h1 stays clear of the clockwork.
- Teeth of neighbouring wheels interlock and turn in opposite directions.
- Small wheels turn faster by the right ratio.
- Pulled apart, every layer keeps its axis.
- The movement comes to rest and the drawing stops.
- The headline, the sentence and the button are visible at 1280 by 800.
