# Keep Summer

Build a hero for Cold Berry, a fictional company that freezes fruit within hours of picking. A close photo of berries fills the screen, but it lies under a sheet of ice. The ice clouds the photo, bends it, has cracks and small bubbles, and melts where the pointer warms it.

## Composition

The left half is thick, milky ice with the headline in two or three lines, the sentence and the button. Towards the right the ice gets thinner and a first hole shows the berries. The small button for new ice sits in the bottom right corner.

## Art direction

Pale blue white ice and the deep reds, purples and blues of the berries, nothing else. The ink is a dark berry colour. Corben in bold for the headline, Kodchasan for the rest. Inside the hole the photo keeps its own colours, untouched. The rim of the hole is wet and catches the light.

## Interaction

The ice melts one to one under the pointer with an uneven edge, and the water at the rim shines. After a pause it stays as it is. One button melts a hole by itself, the other lets the frost grow back from the edges.

## Accessibility and fallbacks

The headline is a real h1 on ice that cannot melt away. Both buttons work from the keyboard. With reduced motion the ice changes at once. Without WebGL or scripting the photo stands beside a pale field with the words. The photo has a full description.

## Content

Headline: "Keep summer for later." Sentence: "Picked at six, frozen by nine, and yours in February." Button: "Fill my freezer". Small buttons: "Melt a bit" and "Freeze it again". Name the photographer. Say that the shop is a sample. To use your own words, type them in the h1 as plain text: they are split into lines and fitted. Swap the photo for any close, colourful picture of food or a product: the ice is made over whatever lies there.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Corben and Kodchasan come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `icy` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Ice bends the photo and does not only lighten it.
- The edge of a hole is uneven and wet.
- Any headline typed in the h1 fits, and the ice stays thick under it.
- The melted hole shows the plain photo.
- New frost grows in from the edges.
- The headline, the sentence and the button are visible at 1280 by 800.
