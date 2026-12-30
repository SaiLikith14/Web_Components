# Long Table story

Build a story section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It is one long dark table seen from above, drawn with WebGL 2 behind ordinary scrolling text.

## Creative direction

A late supper with friends. One lamp, warm light, dark corners, real food.

## Layout

- A big heading on the empty table, then three to six passages. Photo and text change sides each time.
- Photos run off the outer edge of the page. On a phone they are wider than the screen, with the text below.
- Text never lies on top of the food.

## Typography

Elsie Black for headings, Noticia Text for everything else.

## The table

- Photos taken from above on a dark table melt into a drawn table of the same tone. No edges of pictures.
- Find out what stands on the table from how much it differs from the table's colour, and use that as its height.
- An enamelled lamp hangs over the table with a warm rim and a cable that comes towards the viewer.
- Its light has a soft pool. Things are lit from its side and throw soft shadows away from it. When it swings, the shadows move.

## Interaction

Nothing is pinned. Scrolling gives the lamp a push, and it swings out slowly. It hangs over the photo that is being read about. The pointer pulls it a little. It flickers on when the section arrives.

## Accessibility

Real headings and texts in order. With `prefers-reduced-motion` or without WebGL, show photos and text side by side.

## Done when

- You cannot tell where one photo ends and the next begins.
- The shadows look right for the place of the lamp.
- It holds from 320px to 1920px with a clean console.
