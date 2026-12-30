# Mixed Animals gallery

Build a playful gallery in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It is a ring-bound children's book whose pages are cut in three, so that foreheads, eyes and mouths of different animals can be mixed. Write the book in raw WebGL 2.

## Creative direction

Serious wildlife portraits in a silly book. Dark photos on the right, bright pages with fat letters on the left, a lilac table below.

## Layout

- Heading and one sentence at the top left, a round dark button at the top right.
- The open book fills the rest: three strips of colour with the three pieces of the name, the wire, three strips of the face.
- On phones the face gets two thirds of the width and the names run to the left edge.

## Typography

Grandstander 900 for the heading (up to 84px) and the names, 500 for the text.

## The book

- Four animals: gorilla, alpaca, kangaroo, tiger. All eyes stand at the same height, whatever the photo.
- The back of each page carries the piece of the name that belongs to the next face. So the left side always names the right side.
- White photo paper with a thin margin, round corners, punched holes, a double wire with highlights, a dark cover, a soft shadow on the table.

## Motion

- A page bends while it turns, the outer edge trailing behind, and darkens the pages below it.
- Drag: the page follows the finger. Let go: it falls to the nearer side, or goes with the swing.
- Click: one page. The button: every strip runs through several pages and stops one after another.
- The first time the book comes into view, it mixes itself.

## Accessibility

A real heading, two buttons for each strip with clear labels, and the new name in a live region. With `prefers-reduced-motion`, parts change at once.

## Performance

At most 3 million pixels, and no drawing while nothing moves. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `button`, `animals` (`name`, `src`, `alt`, `eyes`, `zoom`, `color`), `start`, `className`, `style`.

## Done when

- People read the names out loud.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
