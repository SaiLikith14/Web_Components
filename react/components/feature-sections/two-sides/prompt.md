# Two Sides section

Build a full-screen section with two opposite choices in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A restaurant has a fire kitchen and an ice kitchen. The two photographs meet along an edge of living fire. Write the drawing in raw WebGL 2.

## Creative direction

Left: a dark, glowing photo of a steak over flames, with cream type. Right: a bright, cold photo of oysters on crushed ice, with deep navy type. Between them real flames, not a line. No cards and no divider.

## Layout

- One screen high, two sides. Each has one giant word at the top, and at the bottom a sentence and a solid button.
- The side the visitor goes to grows to 70% of the width. Its word grows with it and three dishes appear above the sentence. The other side shrinks and keeps its word and button.
- On tall screens ice lies above and fire below, so that the flames rise into the ice.

## Typography

Chonburi at up to 20vw, line height 0.95, tight. Mulish at 18 to 19px, bold for dishes and buttons.

## The edge

- A ragged boundary that wanders slowly and bulges towards the pointer. It moves on a soft spring, and flames grow with its speed.
- Flames: two layers of warped fractal noise that rise all the time, coloured from deep red through orange and yellow to near white, opaque enough to read on the bright side.
- A thin burning line and a dark scorch along the edge, sparks on the fire side, steam where the two meet.
- Ice side: the photo melts and warms near the edge, glitters, and has slow cold breath. Lay a pale veil behind the text.
- Fire side: heat haze, flickering light, darkness behind the text. When ice is chosen, frost flowers creep over it from the edge.
- Each photo slides so that its subject stays in the middle of its side.

## Always alive

When the section comes into view, the fire runs in from its side and settles in the middle. At rest everything keeps burning and glittering, and the edge wanders.

## Accessibility

A real heading, two sub-headings, lists and links. A side opens with the pointer, with a tap, and when anything in it has keyboard focus. With `prefers-reduced-motion`, without JavaScript and without WebGL, show both sides next to each other with everything visible.

## Performance

At most 2.4 million pixels, one full-screen pass. Stop when off screen or hidden. Keep pointer values out of React state. Release everything on unmount.

## Props

`title`, `fire` and `ice` (`word`, `text`, `items`, `action`, `src`, `srcSet`, `alt`, `focus`, `zoom`, `ink`), `open`, `heat`, `className`, `style`.

## Done when

- The flames look like fire on the dark and on the bright photo.
- All small text is readable in all three states, from 320px to 1920px.
- It runs at 60 frames a second.
- The console is clean.
