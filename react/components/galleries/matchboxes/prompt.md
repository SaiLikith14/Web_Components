# Matchboxes gallery

Build a project gallery in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The projects are matchboxes on a table at night, drawn with WebGL 2, and the only light is a burning match.

## Creative direction

The end of a long evening in a good bar. Dark polished wood, worn cardboard, a small warm flame. Text in the colour of candlelight.

## Layout

- The table fills the window, seen from above at a slant. One box lies in the middle, the next ones wait in the dark to the right, each turned a little.
- A small heading at the top left. The name of the project stands huge at the bottom left, with one sentence and one link.
- On a phone one box fills the width, with the text below it.

## Typography

Yesteryear for the names, like the script on an old sign. Proza Libre for everything else.

## The scene

- Each box has a printed paper label with a pale border and worn edges, a striking strip with its dot pattern, and a tray with two layers of matches in its own colour.
- The match has a charred tip that glows, a blue foot of the flame, and a yellow heart. It flickers, and leans back when it moves.
- Everything is lit from the flame alone, with real shadows, a shine on the varnish and a trace of blue night.
- On arrival the match flares up, then the first box slides open.

## Interaction

Scrolling moves along the table and rests at each box. A mouse holds the match. A click on a box goes to it, a second click follows its link.

## Accessibility

A list with real headings, texts and links. With `prefers-reduced-motion` or without WebGL, show it as a plain grid with photos.

## Done when

- The visitor wants to pick up a match.
- Names and links are easy to read at every size.
- It holds from 320px to 1920px with a clean console.
