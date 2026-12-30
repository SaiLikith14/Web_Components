# Deep End hero

Build an opening screen in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The camera floats half in the sea, drawn with WebGL 2, and scrolling takes it under.

## Creative direction

Holiday light above, clear blue below, then the quiet dark of a cave. Real photos, real water, white type and nothing else.

## Layout

- The surface crosses the window a little below the middle, right through the giant heading.
- One sentence at the bottom left and one button at the bottom right. On a phone they stand below each other.
- At the end of the dive the second message stands at the bottom left.

## Typography

Syncopate Bold in capitals for both headings, Assistant for everything else.

## The water

- The surface has slow swells, a bright line and a dark lens edge on the glass, with drops of water above it.
- Below it everything bends a little. The letters shift and waver, sun lines play over the reef, and beams fall from above.
- Bubbles bend what is behind them, have a bright rim and a small highlight, and rush past when the camera goes under.
- Reef and cave are one tall picture that slides by.
- On arrival the water rises into view and settles.

## Interaction

Scrolling dives and comes up again. The pointer pushes the surface. Fast scrolling makes foam.

## Accessibility

Real headings, texts and links. With `prefers-reduced-motion` or without WebGL, show the bay with the heading and the cave with the second message.

## Done when

- The visitor holds their breath for a moment.
- The heading is readable with the water through it.
- It holds from 320px to 1920px with a clean console.
