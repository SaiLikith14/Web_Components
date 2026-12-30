# Iron Filings call to action

Build a closing section for a studio that is hiring, in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A magnet pulls iron filings into the heading. Write the drawing in raw WebGL 2.

## Creative direction

The magnet experiment from school, but beautiful. Pink paper (`#f3b3c6`), dark iron (`#23242b`), one bright red horseshoe magnet (`#e0231c`) with steel tips. The heading says "Come closer", which is what the iron does.

## Layout

- The heading in two lines from the top left, as large as fits.
- The magnet rests to the right of the first, shorter line.
- One sentence bottom left, one button bottom right. No filings lie under them.

## Typography

Unbounded ExtraBold at 20vw. Lexend for the rest, 19px or more.

## The filings

- 16,000 small splinters, thin at the ends, each with its own size, a shadow and a glint of light that depends on its direction.
- Most have a place in the letters. At the edges they point outwards, so the letters bristle. The others lie scattered.
- Each one turns along the field of the two poles. Close ones jump to the nearer pole and stand around it like fur. When the magnet leaves, they run back to their place.

## The magnet

Seen from above, with soft edges, a groove where the steel begins and a shadow on the paper. It follows the pointer and leans a little when it moves fast.

## Motion

On arrival, the magnet runs along the heading, and the scattered filings become letters behind it. At rest it wanders a little and tugs at the last letter.

## Accessibility

A real `h2` and a real link. With `prefers-reduced-motion`, show the finished heading.

## Performance

Move the filings on the processor and draw them in two calls. At most 2.6 million pixels. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `action`, `colors`, `amount`, `className`, `style`.

## Done when

- People play with it before they read the sentence.
- The heading can be read at once.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
