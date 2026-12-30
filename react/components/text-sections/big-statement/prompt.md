# Big Statement section

Build a full-screen statement section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Giant words are cut from real fabric and sewn onto denim while the visitor scrolls. Write the drawing in raw WebGL 2.

## Creative direction

A motto as patchwork: "Wear it out. Bring it in. Take it home. Again." Dark indigo denim fills the screen. Each word is cut from another cloth: red gingham, yellow weave, cream felt, orange weave, green felt. A sky-blue thread holds them. It must look like cloth you could touch, not like a texture inside letters.

## Layout

- A sticky stage of one screen with a little over three screens of scrolling.
- Every line fills the width, like a poster. Odd lines come from the left, even lines from the right. On tall screens each line breaks in two.
- One sentence bottom left and one button with a dashed frame bottom right.

## Typography

Alfa Slab One for the words. Karla at 20px for the sentence.

## The cloth

- Turn each letter into a distance field, and trace its outline so that every edge pixel knows its place along it.
- A letter is a small sheet that can lift, flap and turn, with a shadow that grows softer as it lifts, frayed edges, a lighter rim and a soft bevel.
- Each letter takes its own piece and angle of the fabric.
- The denim has slow moving folds under a low lamp, which follows the pointer.

## The sewing

- One smooth seam runs along every line and round to the next, outside the letters. It is drawn as running stitch: thick twisted thread with shading, a shadow and a small hole at each end.
- A steel needle leads it, dipping into the cloth and out again, with the thread in its eye.
- Loose letters flap. When the needle passes one, it lies down, and small stitches run around its edge, evenly spaced along the outline.
- Scrolling back unpicks everything.

## Always alive

When the section arrives, letters fall onto the denim one by one. At rest loose letters flap in a draught, folds move and the lamp wanders. Fast scrolling lifts loose letters more.

## Accessibility

One real heading with the whole statement, real text and a real link. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the words filled with the same cloth, standing still on denim.

## Performance

At most 3.4 million pixels. Cut every letter once. Stop when off screen or hidden. Release everything on unmount.

## Props

`lines`, `cloths`, `ground` (`src`, `scale`), `thread`, `text`, `action`, `ink`, `length`, `as`, `className`, `style`.

## Done when

- Stitches are evenly spaced around curves as well as straight edges.
- The statement is readable at the end of the seam from 320px to 1920px.
- It runs at 60 frames a second.
- The console is clean.
