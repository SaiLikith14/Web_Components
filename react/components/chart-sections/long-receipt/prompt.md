# Long Receipt chart

Build a chart section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A till printer prints a bar chart, row by row, while you scroll. Write the paper and the printer in raw WebGL 2, on a transparent canvas over a real photo.

## Creative direction

A brown café table from above, one cup of coffee, and a white receipt that keeps growing. The joke is in the difference between the heading, "Just one coffee", and the sum.

## Layout

- Left: a small heading, the sum in very large cream numbers, one sentence. The cup lies below them.
- Right: the printer at the lower edge of the screen, and the receipt that rises from it.
- On phones the words stand on top and the receipt fills the width below.

## Typography

Chivo 900 for the heading and the sum, up to 200px. Chivo Mono for everything printed.

## The chart

- One row for each month: three letters, a bar, the price. Bars start at zero and share one scale.
- One ink, black. No legend, no grid, no axis: every row carries its number.
- Below: a dashed line, the total, and "See you tomorrow".

## The paper

- It comes out in small steps, like a real printer, with a little spring.
- It bends towards the viewer and curls at the top, sways slightly, and throws a soft shadow on the table.
- Torn teeth at the top, fine gaps in the print, a dark slot and a steel edge on the printer, and a green light that blinks while it works.

## Interaction

Point at a row: a yellow highlighter swipes over it, and the sum and the sentence change to that month and a short remark. Leave, and the total comes back.

## Accessibility

A real heading and a real table with all numbers. With `prefers-reduced-motion`, show the finished receipt.

## Performance

At most 2.6 million pixels, three draw calls. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `items` (`label`, `value`, `name`, `note`), `shop`, `total`, `thanks`, `currency`, `locale`, `photo`, `highlight`, `length`, `className`, `style`.

## Done when

- You start to count your own coffees.
- Every number can be read at 320px. It works up to 1920px, runs at 60 frames a second, and the console is clean.
