# Cover Stories gallery

Build a gallery of stories in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The stories are magazines on a table, drawn in 3D with WebGL 2.

## Creative direction

A studio table in afternoon light. Strong flat colour, crisp print, real paper.

## Layout

- The stack lies left of the middle, seen from slightly in front. The second pile is cut off by the left edge of the window.
- At the right: the heading at the top, and in the middle a big title, two sentences and a button.
- On a phone the stack is at the top and the text at the bottom.

## Typography

Fjalla One for the covers and titles, Cantarell for everything else.

## The magazines

- Each cover is printed from a photo, the name of the magazine, a date, a number and the title.
- They have thickness, page edges, a fold near the spine and a little gloss.
- They lie slightly askew, never perfectly on top of each other.
- One light from the back left. Shadows are sharp where paper touches and soft where it is high.

## Interaction

- Scrolling peels off the top magazine from its lower right corner. It bends, flies over, and lands with its left corner first. Scrolling back returns it.
- Between two flights the stack rests, so that the text can be read.
- At the start the magazines drop onto the table one after the other.
- The corner lifts near the pointer. A click turns to the next one.
- The table changes colour with the issue.

## Accessibility

Real headings, texts and links. Focus moves the stack. With `prefers-reduced-motion` or without WebGL, show a list of all issues.

## Done when

- The paper looks bendable, not like a card.
- The covers could be in a shop.
- It holds from 320px to 1920px with a clean console.
