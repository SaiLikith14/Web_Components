# Shadow Play text section

Build a scroll section for a silent dance show in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Three dancers throw shadows on a sheet, and you scroll into each shadow. Write the drawing in raw WebGL 2.

## Creative direction

A dark room, a hanging sheet, two lamps: one orange (`#ff9a3d`), one blue (`#2f8fa8`). Where both reach the sheet it is pale. Each lamp throws its own shadow in the colour of the other, and where the shadows meet it is black.

"Nobody says a word for an hour." "You will hear your neighbour breathe." "Then someone in row four starts to cry."

## Layout

- First screen: the title in three lines on the left, the first dancer on the right. On phones the dancer stands below the title.
- In the dark: one sentence, large, on the left, in warm light.
- The last sentence has a button below it.

## Typography

Bricolage Grotesque ExtraBold, very tight: the title at 14vw, the sentences at 9vw. Asta Sans for the button.

## The shadows

- Cut the figures out of photos by brightness.
- A shadow grows and softens as its lamp comes closer, as real ones do.
- The sheet has a weave, soft folds that move, and a seam. The shadows bend with the folds.
- The dancers sway a little, more at the head than at the feet. The lamps flicker.

## The scroll

The section stays in place. The two lamps move together and closer, both shadows become one, and it fills the screen. The sentence comes into focus word by word. Then the darkness shrinks to the next dancer.

## Accessibility

A real heading and real sentences. With `prefers-reduced-motion`, show the first shadow still, with all sentences below it.

## Performance

At most 1.7 million pixels. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `acts` (`line`, `src`, `alt`, `crop`, `cut`, `heart`), `action`, `lamps`, `length`, `className`, `style`.

## Done when

- The first screen could be the poster of the show.
- No light leaks in while a sentence is shown.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
