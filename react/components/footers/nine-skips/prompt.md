# Nine Skips playable footer

Build a full-screen footer in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The visitor skips a stone across a lake, drawn with WebGL 2 over one real photo.

## Creative direction

The last light on a mountain lake: golden trees, grey rock, almost black water. White words on the water, gold only for what can be used.

## Layout

- The shore lies a little above the middle. The stone flies in the open water between the shore and the words.
- One line of very large words, then the button with the result, and the links on the right.
- On phones everything stands in one column.

## Typography

Passion One for the title and the numbers. Hind for the rest, at 16px or more.

## The water

- Treat the water as a flat plane in perspective, so that rings are wide and thin far away and round nearby.
- The photo already holds its own reflection. Bend it with the slope of the rings and of small waves.
- Rings catch the golden light on their crests.

## Interaction

- Holding fills a bar that runs up and down. Letting go throws, and the power decides the number and the length of the skips.
- Every skip makes a ring, spray and a number that pops up and fades.
- Pressing on the water with a mouse throws in that direction. Moving over the water leaves small rings.
- When the footer comes into view, one stone flies by itself.

## Accessibility

A real `footer` with a labelled `nav`, a real button that works with Space and Enter, and a status line for the result. With `prefers-reduced-motion` or without WebGL, show the photo and the links without the game.

## Done when

- People throw a second stone.
- Every word can be read on the water.
- It holds from 320px to 1920px with a clean console.
