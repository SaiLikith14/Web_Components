# Hidden Photo hero

Build a full-screen hero in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Two real photographs lie on top of each other: calm sea with a small red canoe, and a sea turtle over a reef, both seen straight from above. The cursor parts the water and shows the turtle. Write the drawing in raw WebGL 2.

## Creative direction

The surface looks empty: pale green water, one tiny boat, two huge dark words, "Looks empty". Underneath, in exactly the same place, warm cream words over the turtle, "Never was". The visitor finds the second headline by stroking the water. No boxes, no cards.

## Layout

- A sticky stage of one screen, with a little over one more screen of scrolling for the dive.
- Name top left, two links top right, two lines of enormous type at the upper left, one sentence bottom left, one coral button bottom right.
- Both headlines have the same size, place and number of lines.

## Typography

Dela Gothic One at 17.6vw, line height 0.94, tight. Onest at 20px for the sentence.

## The water

- A small simulation in a half-float texture: wave height, wave speed, and how far the water stands open. It runs 120 fixed steps a second, whatever the frame rate.
- The cursor draws a thick stroke between its last two positions. It opens the water and pushes waves outwards. The opening rounds itself like a drop and closes after about 2.6 seconds.
- Draw both headlines into a texture, exactly where the real ones stand, so the letters bend with the water.
- Surface: refract the photo and the words by the slope of the waves, with sun glints, fine chop and a slow swell.
- Edge: a ragged, thick, bright rim, lit from the upper left, that casts a shadow on the photo below.
- Below: moving nets of light, a few rising bubbles, and a slow paddling bend in the fins.
- Scrolling tears the opening wide from the middle until only the lower photo is left. Then the second sentence arrives and the top links change colour.

## Always alive

On load the first opening grows by itself and wanders over the hidden photo. It does so again whenever the pointer rests or leaves, and on touch screens.

## Accessibility

Real headings, text, links and photos in the page. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the two photos one below the other with their words. Never block scrolling on touch.

## Performance

A simulation of about 62,000 cells and at most 3.2 million pixels. Stop when off screen or hidden. Release everything on unmount.

## Props

`surface`, `below` (`src`, `srcSet`, `alt`, `focus`, `zoom`), `words`, `hiddenWords`, `text`, `hiddenText`, `brand`, `links`, `action`, `hint`, `ink`, `hiddenInk`, `reach`, `closing`, `dive`, `className`, `style`.

## Done when

- The opening looks like liquid, not like a soft mask, and the letters bend with the water.
- It runs at 60 frames a second, and works with mouse, finger and scrolling.
- All small text is readable from 320px to 1920px.
- The console is clean.
