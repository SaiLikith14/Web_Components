# Photo Path scroll story

Build a full-screen scroll story in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Normal vertical scrolling carries the visitor sideways along a path of real photographs, on a night train going north. Write the drawing in raw WebGL 2.

## Creative direction

One long evening, night and morning seen from a sleeper train. The whole path lies under a single sky that changes colour as you travel: amber, deep teal, snow white, near black. Large serif words, photographs of very different sizes, and wide empty space between them. No cards, no boxes, no progress dots.

## Layout

- A sticky stage of one screen. The section is as tall as the path is long.
- Four stops. Each has a small time, two lines of very large type, one sentence, and one to three photos at different sizes, heights and depths. Captions stand under the photos.
- The last stop shows its photo first and ends at the words, the button and a price note.
- Brand and one link stay at the top and change ink with the sky below them.

## Typography

Hedvig Letters Serif, 19% of the screen height, line height 0.98, tight tracking. Schibsted Grotesk at 20px for sentences.

## The path

- Sky: a strip of colours along the whole path, mixed in OKLab, melting over a wide stretch between stops and never behind text. Add slow drifting light and fine grain.
- Photos: sheets of 12 by 16 cells that bow when the path moves, with the middle hanging behind. Red and blue part very slightly with speed. The photo slides a little inside its frame, near frames travel faster than far ones, and each one opens downwards like a blind when it arrives.
- Track: a smooth curve through the whole path with two rails and sleepers. Sleepers drop into place just ahead of a glowing lamp, rails follow. It runs under near photos, over far ones, and below all text. A gleam runs along the rails now and then.
- Words: each letter rises out of its line in turn, and leans with the speed.

## Always alive

On load the path glides in while the track is laid. At rest: trees sway, water ripples, northern lights wave, a fire flickers, land rushes past inside the train window, snow falls over the last two stops and turns into streaks when you travel fast. A photo swells gently under the cursor.

## Accessibility

Real headings, text, images and links in the page. Tabbing to a link takes the page to it. With `prefers-reduced-motion` and without JavaScript, show the stops below each other on their own ground colours. Without WebGL, keep the path with plain images.

## Performance

At most 3.4 million pixels. Upload photos as they arrive, with responsive sources, and draw only those in view. Stop when off screen or hidden. Keep scroll values out of React state, and release everything on unmount.

## Props

`stops` (`label`, `words`, `text`, `ground`, `ink`, `weather`, `photos`), photo (`src`, `srcSet`, `alt`, `caption`, `ratio`, `size`, `at`, `gap`, `depth`, `focus`, `life`, `pane`), `brand`, `shortcut`, `action`, `hint`, `speed`, `track`, `lamp`, `className`, `style`.

## Done when

- The sky changes without a visible edge, and all text is readable from 320px to 1920px.
- The track never crosses text or a caption.
- It feels alive on load, at rest and while scrolling, at 60 frames a second.
- The console is clean.
