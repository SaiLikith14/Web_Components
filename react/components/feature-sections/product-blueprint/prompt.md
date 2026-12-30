# Product Blueprint section

Build a feature section in React and TypeScript with three.js, as one `.tsx` file and one `.css` file. It shows a stovetop coffee maker that is a technical drawing on one side of a line and polished metal on the other. Both sides are the same object, seen by the same camera at the same moment.

## Creative direction

The honesty of a repair manual with the pride of a product launch. Pale pink drafting paper, oxblood ink, and the real pot in front of a deep red wall. Do not use the usual white lines on blue. Lines are hard, corners are square, nothing has a shadow or a glow.

## Layout

- Desktop: two columns, 0.72 to 1, at least the height of the window. Left: a very large heading, a short lead, the five parts as a ruled list, the main button. Right: the stage from edge to edge.
- The stage: paper on the left of the line, red wall on the right. A square grip at the top of the line, a slider "Take it apart" at the bottom, a ruler with the height in millimetres on the drawing side.
- Under 960px: the stage comes first at 78% of the window height, the words under it.

## Typography and colour

Darker Grotesque: heading 900 with line height 0.74 and tracking -0.055em, parts 700 at 28px, text 500 at 22px. Paper `#f3d8d0`, ink `#560d17`, tint `#e89a8b`, wall `#7a1522`.

## The product

Five parts, modelled in code in centimetres: a lid with a black knob, an eight-sided chamber with spout, inner column and black handle, a red silicone ring with a perforated steel plate, a funnel, and an eight-sided base with a screw thread and a brass valve. Flat shading on the eight-sided parts, smooth on the round ones.

## Rendering

- One canvas, two passes per frame, separated with the scissor test at the line. Use layers to choose between the real meshes and their drawn copies.
- Real: standard metal materials and an environment made of eight screens around the object, bright and dim in turn and brighter at the top, so that every flat side catches another tone. The floor of this studio has the colour of the wall.
- Drawn: each mesh again, filled with paper colour and pushed back slightly, with its sharp edges as thin lines, hidden edges at 20% strength, and an outline of constant width from an enlarged back side.
- The camera steps back as the product comes apart, so that it always fits between the grip and the slider.

## Interaction

- Drag the line, or move its grip with the arrow keys, Home and End.
- Drag anywhere else to turn the product, with a little momentum. The mouse also tips it.
- The slider lifts every part by its own distance. The ruler counts along.
- Press a part on the stage or in the list: it fills with the tint, the list opens its text, a label with a line points to it, and the product comes apart if it was closed.

## Accessibility

Parts are real buttons with `aria-expanded`. The grip is a `slider` with a value text. The other slider is a native range input. The canvas is hidden from screen readers, because the list says the same. Press targets are at least 48px. `touch-action: pan-y` on the stage. With `prefers-reduced-motion` all changes are immediate.

## Performance

Draw only while something changes. Stop when out of view or in a hidden tab. Limit the pixel ratio to 2. Dispose of every geometry, material and texture, and release the context on unmount.

## Props

`title`, `children`, `cta`, `parts` (`name`, `text`, `fact`, `lift`, `make`), `paper`, `ink`, `tint`, `backdrop`, `defaultSplit`, `defaultApart`, `labels`, `onSelect`, `className`, `style`.

## Integration

Load it lazily, because three.js is large. `make` may return a part of a GLTF model. Keep the `parts` array outside the component. Mark the file `'use client'` for Next.js.

## Done when

- Drawing and metal meet at the line without the smallest shift, at every angle.
- Every part can be chosen by mouse, touch and keyboard.
- The product never touches the grip or the slider, open or closed, from 320px to 1920px.
- Nothing is drawn while nobody touches it.
