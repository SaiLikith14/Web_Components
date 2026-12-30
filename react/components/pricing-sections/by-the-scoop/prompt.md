# By the Scoop pricing section

Build a pricing section for an ice cream shop in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Every price adds one scoop to the same cone. Write the drawing in raw WebGL 2.

## Creative direction

A summer noon: one bright blue studio wall, one real waffle cone, and very fat dark blue type (`#0d1b45`). The ice cream brings pink, cream and pistachio. The jokes are short.

## Layout

- The cone stands a little right of the middle and takes the full height.
- Each price stands to the right of its scoop, so the list reads from the bottom to the top. The chosen price is white.
- Left: a large heading in three lines, one sentence, and a button at the bottom.
- On phones the heading stands on top, the cone on the left, the prices on the right.

## Typography

Titan One for the heading and the prices. Quicksand for the rest.

## The ice cream

- Use a photo for the cone. Draw the scoops in 3D: a round ball with marks from the spoon, a ragged skirt at the bottom, a rough frozen surface, a second colour running through it, and thin chips.
- Light from the upper left, as in the photo. Soft, a little light passes through. Each scoop shades the one below and the cone.

## Motion

The section stays in place. Each step drops a scoop from above. It lands with weight, squashes, and shakes the scoops below less and less. Scrolling back sends it up again. At rest the stack sways a little and leans with the pointer.

## Accessibility

A real list with buttons. With `prefers-reduced-motion`, show the full cone and let the buttons change it at once.

## Performance

At most 1.9 million pixels, and only trace the pixels near a scoop. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `action`, `plans` (`name`, `price`, `text`, `scoop`), `cone`, `color`, `length`, `className`, `style`.

## Done when

- It makes you want ice cream.
- The drawn scoops and the photographed cone look like one picture.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
