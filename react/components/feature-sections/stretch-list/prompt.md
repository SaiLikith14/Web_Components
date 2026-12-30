# Stretch List section

Build a scrolling feature section for a small bicycle maker in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It lists six parts of the bicycle. The words behave like rubber.

## Creative direction

Pale turquoise wall (`#a4e3d6`), very heavy dark red words (`#470c1b`), and bright red (`#d3202c`) for the open one. Real close-up photos with strong colour. No lines, no numbers, no icons.

## Layout

- The section is taller than the screen and its stage stays in place while the page scrolls.
- At the top: one short line and one round button.
- Below it, six rows fill the rest of the screen exactly. Left half: one word in capitals, stretched to the full width and height of its row. Right half: a photo with round corners.
- One row is open and takes half of the height. Its text stands under the word. The others are thin strips; you see a slice of each photo.
- The same two halves on phones.

## Typography

Archivo with its width axis, weight 900 for the words. For each frame, choose the width of the typeface that fits the row best, then scale the rest. Text at 19px, 17px on phones.

## Motion

- Scrolling opens the rows one after another. Row heights are springs, so words shoot up, overshoot a little and settle.
- Rows next to the open one stay slightly taller than those further away.
- Photos stay in place while their window opens. They slide sideways a little with the speed of the scroll.
- At rest the words breathe by one per cent and the photos drift slowly.
- At the start the rows spring in one after another.
- Pointing at a row opens it. On touch screens, a tap moves the page to it.

## Accessibility

A list with real headings, texts and text alternatives. With `prefers-reduced-motion` and without JavaScript, show all rows open.

## Performance

Keep scroll and pointer values out of React state. Measure the words only on resize and when the typeface arrives. Stop when off screen or hidden. Clean up on unmount.

## Props

`title`, `action`, `rows` (`word`, `text`, `src`, `srcSet`, `alt`, `focus`), `colors`, `length`, `className`, `style`.

## Done when

- The words feel elastic and always fill their row, never cut off.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
