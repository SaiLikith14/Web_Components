# Holiday on the Line photo feed

Build a full-screen photo feed in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The photos are printed on sheets of cloth that hang on a washing line, simulated and drawn with WebGL 2.

## Creative direction

A holiday, the day after. Deep blue sky with a few clouds, strong sun from the left, cotton in cream, yellow, pink, orange and mint. Each sheet has a printed photo, a stitched hem, a caption and perhaps two stripes.

## Layout

- The line runs across the top with a slight sag. Three sheets fit on a wide screen, one on a phone.
- The title stands behind the lower edge of the sheets in very large white letters and moves more slowly than they do.
- One small line and one button at the bottom.

## Typography

Shrikhand for the title and the captions on the cloth. Instrument Sans for the rest.

## The cloth

- Each sheet is a grid of points held together by threads (Verlet integration, fixed steps), pegged at two points.
- The wind pushes on the surface by its angle, in gusts that travel along the line.
- Light it from its own folds: brighter towards the sun, cooler in the shade, with a fine weave.
- Draw wooden pegs with a spring and a twisted rope.

## Interaction

Scrolling pulls the line along, and the sheets lag behind and swing. A mouse that passes makes a dent, and pressing takes hold of the cloth. A short click follows the link. On load the sheets come in from the right.

## Accessibility

A real list of links with alternative text. Focus brings a sheet into view. With `prefers-reduced-motion` or without WebGL, show a row that scrolls sideways.

## Done when

- Nobody asks whether it is cloth.
- Every caption can be read when the wind drops.
- It holds from 320px to 1920px with a clean console.
