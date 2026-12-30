# Plasma Globe call to action

Build a call-to-action section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A plasma globe stands on a wooden table and reacts to touch. Use one photo of dark wood and one raw WebGL 2 shader for the rest.

## Creative direction

A dark room in a science museum. The globe is the only light, violet and pink, and it lights the wall and the grain of the table.

## Copy

"Please touch the science". "Two hundred experiments, all of them switched on. Open every day until six." Button "Get tickets".

## Typography

Michroma for the headline, up to 80px. Sen for the rest, 21px.

## Layout

Words on the left, the globe large on the right, the table along the bottom. On phones the words are above the globe.

## The globe

- Thirteen bolts from a glowing ball in the middle to the glass. Each is a thin bright line with a soft haze, bent by noise, split near its end, with a pink spot where it meets the glass.
- Glass with a bright rim and a curved reflection. A black foot with one thin ring of light.
- The table photo is laid flat in perspective and lit by the globe.

## Motion

- It flickers on like an old lamp. The bolts wander all the time.
- Where the pointer or a finger is, the bolts gather and the glass glows. A click sends a surge.
- When the button is pointed at or focused, the bolts reach for it.

## Accessibility

A real heading and link. The globe is hidden from screen readers. No flashing of large areas. With `prefers-reduced-motion`, the picture stands still.

## Performance

At most 1.7 million pixels, 60 frames a second. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `action`, `colors`, `table`, `className`, `style`.

## Done when

- Nobody can resist touching the glass.
- It works from 320px to 1920px, and the console is clean.
