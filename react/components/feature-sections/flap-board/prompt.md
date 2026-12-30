# Flap Board feature section

Build a scroll section for a small airline in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A wall of station flaps shows the last six flights and a photo of each place. Write the drawing in raw WebGL 2.

## Creative direction

The sound of an old departure hall, without the sound. Black flaps (`#1b1c1f`), white letters (`#f3f1ea`), the chosen row in yellow (`#ffc71f`). The photos bring all the other colours.

## Layout

- The whole screen is one grid of flaps, twelve or more rows high.
- Left: the title, six rows with time and place, and one row with gate and price. Right: the photo, cut into flaps, from edge to edge.
- On phones the photo is on top.
- One yellow button below the last row.

## Typography

Barlow Condensed SemiBold, one letter on each flap. Overpass Bold for the button.

## The flaps

- Two halves with a gap and small hinges. The upper half falls, gets darker as it turns, and lands as the lower half of the next picture. It throws a shadow on what lies below.
- Letters run through a few others before they stop, as on a real board.
- Each flap of the photo waits a little longer the further it is from the list, so the picture turns in a wave.

## The scroll

The section stays in place. Every step chooses the next row.

## The pointer

It is a lamp that lights the board. Over the photo, single flaps show the next place for a moment and turn back. A click on a row goes there.

## At rest

Now and then one flap turns by itself.

## Accessibility

A real heading, a list of buttons, and a live line that says the chosen place. With `prefers-reduced-motion`, the board changes without flipping.

## Performance

One draw call. The state of all flaps sits in a tiny texture. At most 3 million pixels. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `rows` (`time`, `name`, `detail`, `src`, `alt`, `focus`), `action`, `colors`, `length`, `className`, `style`.

## Done when

- You can almost hear it.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
