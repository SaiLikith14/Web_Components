# Torn Posters story

Build a scroll section for a small music club in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Three concert posters hang over each other on a wall and come off in strips while you scroll. Write the drawing in raw WebGL 2.

## Creative direction

A street wall after a long season. Posters in one ink on loud paper: black on yellow, navy on pink, black on orange. Behind them grey concrete with stains and holes.

## Copy

"Slow Sax, Monday, 9 pm", "Loud Room, Friday, 10 pm", "One Breath, Sunday, 7 pm". On the bare wall: "Nothing stays up for long".

## Typography

Big Shoulders 900 in capitals, as wide as the poster, and up to 224px on the wall. Pathway Extreme for the text, 22px.

## The posters

- Print each one in the browser: the photo in one ink, the paper colour, the title at the bottom, the date in a small bar at the top.
- Pasted paper: a few creases, a thin white edge, sheets that lie slightly askew.

## The tearing

- Each poster comes off from another direction, in three to five strips that do not start together.
- A strip rolls up. You see the white back with streaks of glue, holes where paper stayed on the wall, light along the roll, and a shadow below it.
- Torn edges show white fibres of uneven width.
- Scraps stay, mostly near the rim. Later posters come off below them, so the colours pile up.
- Keep scraps away from the place of the last sentence.

## Accessibility

A real `h2`, a list with all titles and dates, a real link. With `prefers-reduced-motion`, show the wall at the end.

## Performance

At most 1.9 million pixels, one draw call, no drawing while nothing moves. Stop when off screen or hidden. Release everything on unmount.

## Props

`posters` (`title`, `line`, `src`, `alt`, `focus`, `colors`), `title`, `text`, `action`, `wall`, `length`, `className`, `style`.

## Done when

- Stop anywhere, and the picture would make a good record sleeve.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
