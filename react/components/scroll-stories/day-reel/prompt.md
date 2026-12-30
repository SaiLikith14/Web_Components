# Day Reel section

Build a scrolling section for a small hotel in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It tells one day in the city on a giant slide reel, like the round paper reels of old toy viewers.

## Creative direction

A cream paper disc with printed red-brown type, so large that only its upper part fits on the screen. Behind it, the wall takes the blurred colours of the photo that is lit. One yellow button. Warm, printed, a little worn.

## Layout

- The section is taller than the screen and its stage stays in place while the page scrolls.
- The reel stands right of the middle; its top edge is just inside the screen. Eight landscape photos sit in rounded windows near the rim.
- Under each window, on the paper: a large time and one short sentence. Between the windows: small dark slots. Around the middle: the hotel's name in a circle, and a hole.
- Top left, on the wall: the heading and one sentence. Bottom left: the button, and two round buttons to turn the reel.
- On phones the heading stands on top and the reel below it, centred.

## Typography

Paytone One for the heading, the times and the print. Red Hat Text for the rest, 18px or more.

## Motion

- Scrolling turns the reel by one slide at a time. It resists, then jumps on, swings a little too far and settles, and the whole disc knocks downwards.
- The photo at the top lights up like a slide with a lamp behind it; the lamp flickers very slightly. The others stay dim.
- The wall fades to the colours of the new photo.
- The reel tilts slightly with the pointer.
- Dragging with the mouse, clicking the next slide, the two buttons and the arrow keys turn it too, by moving the page.

## Accessibility

An ordered list of slides with real headings, text and text alternatives. Buttons have names and visible focus. With `prefers-reduced-motion` and without JavaScript, show the slides in a plain grid.

## Performance

Turn one element with a transform. Keep scroll and pointer values out of React state. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `action`, `slides` (`time`, `text`, `src`, `srcSet`, `alt`, `focus`), `print`, `length`, `className`, `style`.

## Done when

- It feels like a real thing that clicks into place.
- The heading never runs over the photos, from 320px to 1920px.
- It runs at 60 frames a second and the console is clean.
