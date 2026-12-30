# Beer Mats section

Build a "how it works" section for a pub quiz in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Four beer mats are thrown on the table, one for each step. Write the drawing in raw WebGL 2.

## Creative direction

A dark, varnished pub table under one warm lamp, seen from a chair. Four round cardboard mats bring all the colour: tomato, mustard, bottle green and cream. The jokes are dry.

## Layout

- The heading stands at the top in the middle, large.
- The four mats lie in a loose row, each a little turned, with a caption below. One button at the bottom.
- On phones the mats land on one pile, and the caption changes with the top one.

## Typography

Lilita One for the heading, the captions and the print. Barlow for the text, 20px.

## The mats

- Real thin discs in perspective, with a cardboard edge, fibres, worn rims and the faint ring of a glass.
- Each print is drawn in a canvas: one big word, small print around the edge, and its own pattern.
- They cast soft shadows on the table and on each other. The higher a mat, the softer its shadow.

## Motion

The section stays in place. Each step throws a mat from the lower edge: it spins in the air, touches down, wobbles, bounces a little and slides to a stop. Scrolling back pulls it away. A mat lifts a little below the pointer. A click turns it over with a small jump and shows a fact on the back.

## Accessibility

An ordered list with real headings. Each mat is a button whose label says what is on the back. With `prefers-reduced-motion`, all mats lie there from the start.

## Performance

At most 2.4 million pixels, and only draw while something moves. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `action`, `steps` (`word`, `title`, `text`, `back`, `colors`), `edge`, `table`, `length`, `className`, `style`.

## Done when

- You can almost hear them land.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
