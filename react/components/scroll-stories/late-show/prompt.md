# Late Show showreel

Build a showreel section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The film plays on a wall of old televisions, drawn with WebGL 2 over one real photo, and scrolling goes into the biggest screen.

## Creative direction

A repair shop at night. The only light comes from the screens. One film with strong colours on a dark ground, so that the whole shop changes colour with it.

## Layout

- The photo fills the window. The words stand at the bottom left in the dark, the pause button at the bottom right.
- At the end the film fills the window, with its name and one link in a small dark box. On an upright phone the whole width of the film stays in view.

## Typography

Tilt Warp for the title, like a shop sign. Asap Medium and Bold for the rest.

## The televisions

- Measure every screen in the photo and draw the film there, with rounded corners, fine lines, a little snow and a slow rolling band.
- The big set plays the film live. The others run a moment behind, each by a different time, from a ring of small stored pictures.
- Darken the photo to night, then light it with the average colour of each screen, stronger close to it.
- A set switches on with a bright line that opens into the picture, and off the other way round.

## Interaction

Scrolling moves the camera. A click switches a small set off or on, and on the big one goes in. The room shifts slightly with the pointer.

## Accessibility

A real heading, link, pause button and a description of the film. With `prefers-reduced-motion` or without WebGL, show a normal video with controls.

## Done when

- The light on the shelves visibly follows the film.
- The way into the screen has no jump and no blurred frame at the end.
- It holds from 320px to 1920px with a clean console.
