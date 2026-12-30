# Good Word testimonials

Build a testimonial section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A flock of thousands of birds in a real evening sky writes one word for each client, drawn with WebGL 2.

## Creative direction

A marsh at dusk, blue above and orange at the horizon. Dark birds, dark land, warm light text. Nothing else.

## Layout

- The sky takes the upper three fifths, the land the rest. Stretch only the clear part of the sky, never the horizon.
- The heading is small, at the top left. The word is written across the sky. The quote and the name stand at the bottom left, on the land.

## Typography

Piazzolla everywhere: Black for the words, Medium for the quotes, Bold for names and heading.

## The birds

- About six thousand on a desktop window, fewer on a phone. Each is a small chevron with beating wings that points where it flies.
- Every bird has a place in the word, found from the drawn letters. It is pulled there by a spring, and hovers slightly.
- Between two words the flock is a long, turning, folding cloud with dense and loose parts.
- They leave and arrive one after another, never all at once.

## Interaction

Scrolling moves from client to client. The flock avoids the pointer and is startled by a click. The evening gets later towards the last quote.

## Accessibility

A list with real headings, quotes and names. Arrow keys move between clients. With `prefers-reduced-motion` or without WebGL, show the photo and the plain list.

## Done when

- Each word can be read within two seconds.
- The flock between the words looks like starlings, not like dots.
- It holds from 320px to 1920px with a clean console.
