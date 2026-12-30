# Spilled Sentence section

Build a scrolling text section for a tea house in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. One big sentence tells how the tea is made. Each important word spills its photo over the page like tea on paper. Write the drawing in raw WebGL 2.

## Creative direction

Cream paper (`#f3ead6`) with fine fibres, dark green type (`#1f2a20`), and the important words in rust (`#a8401a`). Over the photos the type turns cream and the words turn pale gold; the active one is amber. No cards, no lines, no icons.

## Layout

- The section is taller than the screen and its stage stays in place while the page scrolls.
- The sentence fills the upper part in very large type, starting at the top left.
- Lower left: one short caption for the photo on the page. Lower right: one solid button.
- On phones the caption stands above the button.

## Typography

Gloock at up to 7.5vw, line height 1.07, slightly tight. Commissioner at 18 to 19px for the caption and bold for the button.

## The spill

- A stain grows from the middle of the active word until the photo covers the page. Its edge is ragged at three sizes, with single drops ahead of it.
- Like real tea, it is darkest at the very edge, brown further in, and leaves the paper around it damp.
- The photo swims a little near the edge. Thin steam drifts over it. It moves slightly with the pointer.
- The next word spills its photo over the one before.
- At the start a small stain sits on the first word, as an invitation.
- Pointing at a word spills it at once. Scrolling goes through the words in order.
- The type changes its colour exactly along the wet edge. So draw the sentence into a texture at the place where the browser put it.

## Accessibility

The sentence is one heading. Each photo has a text alternative and a caption. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the sentence on paper and the photos with captions in a row below.

## Performance

One full-screen pass, at most 2.4 million pixels, three photos at a time. Upload one photo a frame. Stop when off screen or hidden. Keep pointer and scroll values out of React state. Release everything on unmount.

## Props

`sentence` (words in square brackets spill), `spills` (`src`, `srcSet`, `alt`, `caption`, `focus`), `action`, `colors`, `length`, `className`, `style`.

## Done when

- It looks like tea on paper, not like a wipe.
- The sentence is readable at every moment, from 320px to 1920px.
- It runs at 60 frames a second and the console is clean.
