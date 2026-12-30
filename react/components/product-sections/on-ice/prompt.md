# On Ice product section

Build a scroll section for a perfume house in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Four flowers are frozen in blocks of ice that melt while you scroll. Write the drawing in raw WebGL 2.

## Creative direction

A cold, bright photo studio. Pale blue wall (`#c9d8e2`), dark blue type (`#16324a`), a wet floor, and one block of perfectly clear ice. The flower is the only warm colour.

## Layout

- The ice stands in the middle. The name of the scent stands on the wall behind it, across the full width.
- Top left: one line. Top right: the four names. Bottom left: one sentence and the price. Bottom right: one button.
- On phones the name stands above the ice.

## Typography

Syne ExtraBold for the names, as wide as the screen. Manrope for the rest, 19px or more.

## The ice

- Trace it: a block with soft corners and uneven faces. Bend the light on the way in and on the way out, and let it reflect inside.
- Behind it you see the wall, the bent name, and black boards at both sides that draw dark lines along the edges, as in real photos of ice.
- Fine cracks and small bubbles inside, light absorbed with a hint of blue, two lamps shining on the surface.
- The flowers are photos on black, cut out by filling in from the border, so that dark parts inside stay.

## The scroll

The section stays in place. The block melts from the top and the sides, gets rounder, and its puddle spreads until the flower stands free. Then it slides out, and the next block slides in with its name.

## At rest

The block turns slowly and follows the pointer. The floor mirrors everything, with small ripples.

## Accessibility

Real headings, a list and buttons. With `prefers-reduced-motion`, show a half melted block and let the buttons change it.

## Performance

At most 1.7 million pixels. Only trace rays that come near the ice. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `action`, `items` (`name`, `text`, `price`, `src`, `alt`, `crop`), `cracks`, `colors`, `length`, `className`, `style`.

## Done when

- It looks cold.
- You can read the name through the ice, bent.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
