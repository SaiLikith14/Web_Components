# Thread Clock section

Build a section with opening hours in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Next to the text hangs a large clock made of nails and threads that shows the real time. Draw it in raw WebGL 2.

## Creative direction

String art from a craft class, done with great care. A deep blue felt board, brass nails, threads in yellow, coral, cream and mint.

## Layout

Left: the time in very large figures, below it "Open until 19:00" or "Closed, back Tuesday at 10:00", one sentence, a slider, a button. Right: the clock, nearly as high as the section. On phones the clock comes first.

## Typography

Hepta Slab 800 for the time, up to 208px, tightly set. Afacad 500 and 700 for the rest, 24px.

## The clock

- 180 nails in a circle. Thread `i` runs from nail `i` to nail `i * (n + 1)`, which gives a pattern with `n` petals.
- The finished pattern shows the current hour, from one to twelve petals. The pattern of the next hour grows over it in another colour, three threads a minute.
- Threads are twisted yarn with light on top, and each casts a soft shadow on those below. Nails are round brass heads.

## Motion

- When the section opens, the clock winds up to the present time.
- Every twenty seconds a new thread shoots across.
- Move the slider and threads wind on or back. Cross the threads with the pointer and they swing.

## Behaviour

Work out open or closed from seven days of hours in the time zone of the shop, and the next opening over days off.

## Accessibility

A real `time`, `h2`, labelled slider with a spoken value, and link. With `prefers-reduced-motion`, show the right time without movement.

## Performance

Draw only when something changes. Stop when off screen or hidden. Release everything on unmount.

## Props

`hours`, `timeZone`, `locale`, `text`, `action`, `colors`, `board`, `words`, `className`, `style`.

## Done when

- People stay to see the next thread.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
