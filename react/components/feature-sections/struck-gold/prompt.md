# Struck Gold awards

Build an awards section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. One giant gold medal flips from award to award as the visitor scrolls, ray traced in WebGL 2.

## Creative direction

A dark theatre with red velvet seats. One heavy, shining medal in front. The gold is pale and real, never orange or plastic. Light cream text.

## Layout

- The medal takes four fifths of the height, on the right. The heading is small, at the top left. The name of the award stands very large at the bottom left, with one line below.
- On an upright phone the medal is centred in the upper half, the text below.

## Typography

Oranienbaum everywhere, on the page and on the medal.

## The medal

- Draw each face from the text: raised rim, a ring of beads, the name around the edge, two laurel branches, the mark in the middle, three stars. Turn the drawing into heights and slopes.
- Polished like a mirror in the ground, matte where it is raised, as on a proof coin. The edge is reeded.
- It reflects a photo of a room full of lights, plus one soft lamp.

## Interaction

It drops in and settles. Scrolling flips it three half turns, and the new award appears while the old one is edge-on. It turns towards the pointer. A click tosses it.

## Accessibility

A list with real headings and texts. Arrow keys move between awards. With `prefers-reduced-motion` or without WebGL, show the plain list on the photo.

## Done when

- The words on the medal can be read when it rests.
- A glint runs over it with the smallest turn.
- It holds from 320px to 1920px with a clean console.
