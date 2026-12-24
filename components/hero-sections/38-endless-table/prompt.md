# Endless Table

Build a hero for Second Helpings, a fictional supper club where strangers share one long table. The hero is that table: photos of dishes in a loose grid that goes on for ever in every direction, curved around the viewer. A large white plate in the middle carries the words.

## Composition

Photos fill the screen in staggered columns and run off every edge. In the centre lies one large white circle with the headline, the sentence and the button. The name is top left and the controls bottom right, each on a solid patch. On phones the plate is a little wider than the screen.

## Art direction

Deep olive table, a pure white plate, and all other colour from the food. The photos are bright, close and seen from above. Chonburi, a display face with fat and thin strokes like a menu board, for the headline. Sarabun for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#31391b` table (fills)
- `#fcfcf9` plate (focus ring, fills, shadow)
- `#e3e2d9` rim (shadow)
- `#1c220b` ink (text, lines, fills)
- `#101404 at 50%` shade (shadow)
- `#1c220b` focus (focus ring)

**Type and sizes**

- Largest words ("Stay for") at 1440px wide: Chonburi, 72px, weight 400, line height 0.98, letter spacing -0.03em. At 390px wide: 54.6px.
- Body text: Sarabun, 20px, weight 500, line height 1.35, letter spacing 0, in `#1c220b`.
- Main button "Save me a chair": 56px tall, corners 28px, side padding 28px, 18px at weight 700, `#fcfcf9` on `#1c220b`.

## Interaction

Dragging pulls the whole table. A flick lets it glide and slow down. The photos near the edges turn towards the viewer, so the wall feels round. Pointing at a dish shows its name. The table drifts slowly until it is touched, and "Hold still" stops the drift.

## Accessibility and fallbacks

The headline is a real h1 on solid white. Every photo has a real description, and no photo is repeated for screen readers. The table can be moved with the arrow keys. The drift can be stopped and stops off screen. With reduced motion there is no drift and no glide. Without scripting the photos form a plain grid.

## Content

Headline: "Stay for seconds." Sentence: "One long table, twenty strangers and too much food, every Thursday." Button: "Save me a chair". Twelve dish names. Credit every photographer. Say that it is a sample club.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Chonburi and Sarabun come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `et` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- There is never an empty spot, however far the table is pulled.
- The photos are sharp and turn smoothly at the edges.
- The plate stays in place and its text is always readable.
- The table can be moved with the keyboard.
- The headline, sentence and button are visible at 1280 by 800.
