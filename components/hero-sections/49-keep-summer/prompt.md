# Keep Summer

Build a hero for Cold Berry, a fictional company that freezes fruit within hours of picking. A close photo of berries fills the screen, but it lies under a sheet of ice. The ice clouds the photo, bends it, has cracks and small bubbles, and melts where the pointer warms it.

## Composition

The left half is thick, milky ice with the headline in two lines, the sentence and the button. Towards the right the ice gets thinner and a first hole shows the berries. The small button for new ice sits in the bottom right corner.

## Art direction

Pale blue white ice and the deep reds, purples and blues of the berries, nothing else. The ink is a dark berry colour. Corben in bold for the headline, Kodchasan for the rest. The rim of the hole is wet and catches the light.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#d9ebf3` bg (page background, fills, text)
- `#480332` ink (text, fills, hover)
- `#b10043` berry (fills)
- `#f6fbfd` snow (text, fills)
- `#480332` focus (focus ring)

**Type and sizes**

- Largest words ("Keep summer") at 1440px wide: Corben, 129.6px, weight 700, line height 1, letter spacing -0.045em. At 390px wide: 66.3px.
- Body text: Kodchasan, 20px, weight 500, line height 1.4, letter spacing 0, in `#480332`.
- Main button "Fill my freezer": 58px tall, corners 20px, side padding 32px, 18px at weight 700, `#f6fbfd` on `#b10043`.

## Interaction

The ice melts one to one under the pointer with an uneven edge, and the water at the rim shines. After a pause it stays as it is. One button melts a hole by itself, the other lets the frost grow back from the edges.

## Accessibility and fallbacks

The headline is a real h1 on ice that cannot melt away. Both buttons work from the keyboard. With reduced motion the ice changes at once. Without WebGL or scripting the photo stands beside a pale field with the words. The photo has a full description.

## Content

Headline: "Keep summer for later." Sentence: "Picked at six, frozen by nine, and yours in February." Button: "Fill my freezer". Small buttons: "Melt a bit" and "Freeze it again". Name the photographer. Say that the shop is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Corben and Kodchasan come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `icy` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Ice bends the photo and does not only lighten it.
- The edge of a hole is uneven and wet.
- The words can be read after any amount of melting.
- New frost grows in from the edges.
- The headline, the sentence and the button are visible at 1280 by 800.
