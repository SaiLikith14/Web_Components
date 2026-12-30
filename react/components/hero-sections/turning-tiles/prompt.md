# Turning Tiles hero

Build a hero for a small tile maker in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A scrambled wall of glazed tiles turns, piece by piece, into a painting and a heading. Write the drawing in raw WebGL 2.

## Creative direction

An old Portuguese kitchen wall in morning light. White glaze (`#f3f3ec`), cobalt paint (`#173f9e`), a border with a little yellow (`#eaa21a`). The line is dry: "Hand painted tiles. They will outlive your kitchen."

## Layout

- Seven rows of tiles fill the screen from edge to edge.
- Left: the heading in two lines, painted across the tiles, then one sentence and one button.
- Right: a rooster, almost as high as the wall. The lowest row is a border with half circles.
- On phones the rooster stands between the heading and the sentence.

## Typography

Yeseva One for the heading, one word on each line. Urbanist for the rest, 19px or more.

## The painting

Made from a photo: four washes of one colour with wobbly edges, darker lines where the light changes, and visible brush strokes.

## The tiles

- Every tile leans a little differently, so the reflection of a window breaks at each edge.
- Rounded edges, fine cracks in the glaze, small pits, grey joints, and cement behind them.
- A tile that turns lifts off, gets a bit larger, and throws a shadow on its neighbours.

## Motion

- At first every tile stands wrong. After a moment they turn into place, from left to right.
- The pointer turns the tiles below it by a quarter. A second later they finish the circle.
- A click sends a wave through the wall. At rest, a single tile turns now and then.

## Accessibility

A real `h1`, a text alternative for the painting and a real link. With `prefers-reduced-motion`, show the finished wall.

## Performance

At most 2.2 million pixels. One draw call. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `action`, `photo` (`src`, `alt`, `crop`, `white`), `colors`, `rows`, `className`, `style`.

## Done when

- You want to touch the glaze.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
