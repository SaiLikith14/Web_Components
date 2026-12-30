# Red Stitches text section

Build a scroll-driven text section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A needle sews a sentence into linen. Use a photo of linen, a photo of a spool of red thread, one raw WebGL 2 shader for the embroidery, and SVG for needle and loose thread.

## Creative direction

Red thread on light blue linen, seen from close above. It must look like satin stitch, with single strands, not like a filled shape with stripes.

## Copy

"Made slowly, by two hands". "Shirts, sheets and tablecloths from a workshop of six people. Every piece is signed inside the hem." Button "See the workshop".

## Typography

Sansita ExtraBold for the sentence, up to 272px. Istok Web for the rest, 20px.

## Layout

The sentence large at the top left, text and button at the bottom left, the spool at the bottom right. Phones have the same order, with the sentence on four lines.

## The embroidery

- Take every letter from the real headline, with its position.
- Fill it with strands at an angle of 15 degrees. Each strand ends a little differently at the edge.
- Shade each strand round, with a sheen that follows the curve of the letter. Add a shadow on the cloth and pull the weave together around the letter.
- Letters that are not sewn yet are dashed blue lines.

## Motion

- Scrolling sews letter after letter, from top to bottom. The needle goes from edge to edge.
- A loop of thread runs from the last stitch through the eye of the needle to the spool, and the spool turns a little.
- At rest the needle and the thread sway. The sheen follows the pointer.

## Accessibility

A real `h2`. Text and button are always visible. With `prefers-reduced-motion`, everything is sewn and the section has normal height.

## Performance

At most 3 million pixels, 60 frames a second. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `action`, `thread`, `cloth`, `spool`, `length`, `className`, `style`.

## Done when

- A still picture of it could be mistaken for a photo of embroidery.
- It works from 320px to 1920px, and the console is clean.
