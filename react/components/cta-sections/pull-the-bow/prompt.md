# Pull the Bow call to action

Build a call to action in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The section is a wrapped present, drawn with WebGL 2, that the visitor opens by scrolling.

## Creative direction

Sunny yellow gloss paper, one wide red satin ribbon, dark wine-red type. Simple and a little cheeky. Inside waits one large, surprising photo.

## Layout

- The paper fills the window. The ribbon crosses it both ways, and the bow sits right of the middle. The heading stands at the top left, a button at the bottom left.
- On a phone the ribbon only runs across, with the bow below the heading.
- When it is open, the photo fills the window with title, text and one link at the bottom left. On a phone the text stands under the photo.

## Typography

Corben Bold for both headings, Livvic for everything else.

## The bow

- Build the ribbon as real strips in space: two loops, two ends with notched tips, a knot and the flat bands. Satin shines across its threads, gathers into pleats near the knot, and is darker inside the loops.
- Everything casts a soft shadow on the paper, and the bow on the band below it.
- On arrival the loops spring up. At rest they breathe.
- Pulling makes the loops smaller and the ends longer. Then the ribbon flutters out of the picture.
- The paper splits and rolls to both sides, with its white back outside and a shadow on the photo.

## Interaction

Scrolling opens and closes it. The button does the same in one go. The light follows the pointer.

## Accessibility

Two real headings, a button and a link. With `prefers-reduced-motion` or without WebGL, show heading, photo and offer below each other.

## Done when

- Nobody asks if the ribbon is a picture.
- The bow comes loose the way a real one does.
- It holds from 320px to 1920px with a clean console.
