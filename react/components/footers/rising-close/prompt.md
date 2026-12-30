# Rising Close footer

Build the closing screen of a bakery's website in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Bread dough rises over a photo of the bakery and carries the last words and the links. Write the drawing in raw WebGL 2.

## Creative direction

A bright photo of round loaves rising in a white tiled bakery. In front of it one huge piece of dough: pale, floury, speckled with bran, soft and heavy. The title is dusted on it in dark cocoa, like a stencil on a loaf. All text is dark cocoa brown (`#3a1a0b`). No cards, no lines, no icons.

## Layout

- The footer is taller than the screen and its stage stays in place while the page scrolls.
- At first the photo fills the screen and the round top of the dough just shows at the bottom.
- While you scroll, the dough rises to about a quarter from the top. Its top edge is a wide, slightly uneven arch. The title grows with it.
- At the end: the title in one line at up to 88% of the width, three columns (address, links, contact) and the legal line. Two title lines and two columns on phones.

## Typography

Caprasimo for the title and the small headings, Rethink Sans at 18px for the rest.

## The dough

- Work out a surface: a rounded rim, broad lumps, fine skin from a close photo of real dough, and the letters pressed in a little. Light it from the top left. Shadows are warm.
- Pale flour lies on it in patches, with bran specks in several sizes.
- The cocoa has a grainy edge, and some of it has fallen beside the letters.
- The pointer presses a groove into the dough and a click presses a deep dent. Both keep their place on the dough and fill again in a few seconds.
- It is heavy: it follows the scroll with a lag, bulges when it moves fast, then settles.
- Every second or so an air bubble rises and sinks again.

## The bakery

Each loaf swells from its base as you scroll, breathes at rest, and grows under the pointer. A little flour drifts in the air. The dough throws a soft shadow on the photo.

## Accessibility

A real `footer`, a heading, sub-headings, lists and links of at least 44px. Keyboard focus on a link brings the page to the end. With `prefers-reduced-motion`, without JavaScript and without WebGL, show a normal footer: the photo, then a cream panel with a round top.

## Performance

One full-screen pass, at most 2.4 million pixels. Draw the letters once and again only when the size or the typeface changes. Stop when off screen or hidden. Keep pointer and scroll values out of React state. Release everything on unmount.

## Props

`title`, `columns` (`heading`, `text`, `links`), `legal`, `photo` (`src`, `srcSet`, `alt`), `loaves`, `dough`, `length`, `className`, `style`.

## Done when

- It looks like dough, not like paper or sand.
- All text is readable from 320px to 1920px, also over a fresh dent.
- It runs at 60 frames a second.
- The console is clean.
