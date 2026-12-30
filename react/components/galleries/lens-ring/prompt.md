# Lens Ring gallery

Build a scroll gallery in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The pictures appear inside a big camera lens, seen straight from the front. Draw the lens in one raw WebGL 2 shader.

## Creative direction

A precise black lens on a plain sheet of colour. Six spiral staircases, photographed from above or below, each with its own page colour: ember red, blue, cream, green, brown, slate.

## Layout

The lens on the right, 84 percent of the height. On the left the name in large letters, one sentence and a link, the heading at the top, dots at the bottom. On phones the lens stands above the text.

## Typography

Encode Sans Expanded: 700 for names (up to 100px), 500 for text, 20px. The same letters are engraved on the ring.

## The lens, from outside to inside

- Rubber with 120 ridges.
- A black ring engraved with all names, white and orange lines between them. An orange mark stands above the lens.
- A bright turned metal rim, then a barrel that goes down in steps.
- The picture, slightly bent and with a trace of colour at the rim. On the glass, the reflection of a window and coloured coating.
- Nine steel blades around a round opening, each with its own shine and a shadow at the edge.
- A soft shadow on the page.

## Motion

- Scrolling turns the ring to the next name. The blades close until half way, the picture changes, the blades open.
- Pictures turn while the blades move, so stairs seem to screw in.
- Between two changes the picture rests for a while.
- The reflections follow the pointer a little.
- Take hold of the ring with the mouse and turn it. Let go and it clicks to the nearest name.

## Accessibility

A list with real headings and links, and one labelled button for each picture. With `prefers-reduced-motion`, no long scroll, the picture changes at once.

## Performance

At most 2.4 million pixels, one draw call, no drawing while nothing moves. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `pictures` (`name`, `text`, `src`, `alt`, `href`, `focus`, `zoom`, `color`, `ink`), `linkLabel`, `length`, `className`, `style`.

## Done when

- People scroll back only to see the blades again.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
