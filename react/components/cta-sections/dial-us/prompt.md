# Dial Us section

Build a contact section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A real old telephone hangs on the wall, and its dial works. Write the drawing in raw WebGL 2.

## Creative direction

A quiet afternoon in a peach hallway. A black telephone, sunlight through a window falling on the wall, and very confident type. One accent: dialled numbers turn red (`#c3210f`).

## Layout

- Left: a large heading, one sentence, the number, and one line that answers what you do.
- Right: the telephone, large, with its cord cut by the lower edge.
- On phones the text stands on top and the telephone below.

## Typography

Abril Fatface for the heading and the number. Cabin for the rest, 19px or more.

## The dial

- Use one photo of the telephone. Only the finger wheel turns: rebuild the white plate below it, keep the printed numbers in place, and keep the finger stop in place.
- Drag a hole along the circle up to the stop. It follows the finger exactly and cannot go further. Let go, and it runs back at an even speed.
- Letting go too early dials nothing, as on the real thing.
- A click on a hole turns the dial by itself.
- The right number fills in and hops. A wrong one gets a friendly remark. After the last one the telephone shakes as it rings.
- When the section comes into view, the first number dials itself, to show how it works.

## At rest

The shadow of the window and a tree moves slowly across the wall and the telephone.

## Accessibility

The number is a real `tel:` link. Each hole is a button with a label, and the line below the number is a status message. With `prefers-reduced-motion`, nothing moves and a click still dials.

## Performance

One full-screen triangle, at most 2.6 million pixels. Stop when off screen or hidden. Keep the angle out of React state. Release everything on unmount.

## Props

`title`, `text`, `phone`, `words`, `sound`, `color`, `photo`, `className`, `style`.

## Done when

- People dial the whole number.
- You cannot tell which part of the photo was rebuilt.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
