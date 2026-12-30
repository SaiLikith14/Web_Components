# First Squeeze opening screen

Build a full-screen opening section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It shows a product in three flavours, each as one very close photograph of cut fruit, drawn in raw WebGL 2.

## Creative direction

So close that you can almost taste it. No bottle, no illustration. The fruit is the page: wet, bright, with a core in the middle that everything comes out of.

## Layout

- The photo fills the screen with its core in the middle, a little above centre.
- The flavour's name runs across the full width at the bottom, whatever its length.
- Under it a cream bar with the flavour buttons, one short line, and a button with the price.
- An oval cream sticker with the title sits tilted at the top left, like the sticker on real fruit.

## Typography

Anybody in Black. Use its width axis, from 50 to 150, so that LIME and GRAPEFRUIT are equally wide and equally high.

## Material

- Read the relief from the photo itself and let a moving lamp shine on it.
- Beads of juice slide down slowly and bend what is under them.
- The fruit turns and breathes a little all the time.

## The burst

Scrolling to the next flavour opens the core. Fingers of juice run out between the segments, with a shiny lip and drops flying ahead, and push the old fruit and its letters outwards. The new name appears inside the juice. It works at any scroll position and in both directions. On load the first fruit bursts out of plain cream.

## Interaction

A pointer dents the flesh and it springs back. A tap sends a ring through it. The buttons scroll to their flavour.

## Accessibility

A real heading and real buttons with a pressed state. The line is announced when it changes. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the photo without movement; the buttons still work.

## Performance

At most 2.4 million pixels, one draw call, asleep when off screen or hidden. Release the context on unmount.

## Done when

- A still picture could be an advertisement.
- Every name fills the width and is easy to read.
- It holds from 320px to 1920px with a clean console.
