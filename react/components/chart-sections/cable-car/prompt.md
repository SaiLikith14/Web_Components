# Cable Car savings chart

Build a savings calculator in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The curve of the savings is the cable of a gondola in front of snowy mountains. Use SVG for the cables and a cut-out photo for the cabin.

## Creative direction

A railway poster from the Alps, made with real photos. Deep blue sky, white peaks, one red cabin.

## Copy

"Slow at first, then what a view". The amount in very large figures, "after 18 years", "You paid in £32,400. The mountain added £20,000."

## Typography

Josefin Sans 700 for the heading, the amount (up to 168px) and the buttons. Catamaran for the text, 22px.

## Layout

Text at the top left, where the curve is still low. The cable runs across the whole width and leaves the picture at both sides. Monthly amounts, slider and button stand in a row at the bottom.

## The chart

- The thick steel cable is the total with interest, one point for each moment from year 0 to the last year.
- A thin white rope is the money paid in. A yellow dotted line between them marks the interest.
- The scale stays the same for all monthly amounts, so a larger amount lifts the cable.
- The cable gives way a little under the cabin.

## Motion

- When the section opens, the cabin rides from the valley to year 18.
- Drag the cabin or the slider. It swings when it speeds up or stops, and its shadow glides over the snow.
- The mountains move slowly the other way.

## Accessibility

A real slider with a spoken value, radio buttons for the amounts, an `output` for the result. With `prefers-reduced-motion`, everything jumps to its place.

## Performance

Move things with transforms only, and draw nothing while nothing moves. Release everything on unmount.

## Props

`title`, `monthly`, `start`, `rate`, `years`, `currency`, `locale`, `action`, `note`, `mountains`, `words`, `className`, `style`.

## Done when

- People understand compound interest without reading a word.
- It works from 320px to 1920px, and the console is clean.
