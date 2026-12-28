# Long Exposure

Build a hero for Third Shift, a fictional night photography school. One dark night photo fills the screen, and points of light run along the outline of the headline in front of it. A shutter dial decides how long the picture is open: short gives dots, long gives lines of light. It teaches the main idea of the class in one move.

## Composition

The photo fills the screen from edge to edge under a dark veil that is heavier at the bottom. The headline fills the screen in two or three lines. Its light is mirrored below it, as on wet ground. The bottom row has the sentence and the button on the left and the shutter dial on the right. On phones the headline has three to five lines.

## Art direction

A night that is deep green-black, never pure black. Lights are lamp orange, tail-light red and a few cold white ones. The letters are filled with near-black glass and have a thin orange edge, so they can be read on any photo and at any shutter time. Righteous for the headline, because its even strokes look like roads. Be Vietnam Pro for the rest.

## Interaction

The dial has seven steps, from 1/15 of a second to 30 seconds. The trails grow or shrink at once. Moving or dragging the pointer over the picture paints a light trail that fades at the same rate. "Hold the lights" stops all movement and keeps the picture.

## Accessibility and fallbacks

The headline is a real h1. The dial is a normal slider that says its value in words. Movement can be stopped with a button, and stops off screen. With reduced motion the lights stand still with long trails, and the dial still works. Without WebGL the headline is lamp orange on the photo.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. The photo is an ordinary img: swap it for a picture of your own street, bar or event at night. A bright photo works too, because the veil darkens it; make the --le-veil token stronger if needed. Sample headline: "Leave it open." Sentence: "Night photography classes for people who are awake anyway." Button: "Join a night walk". Shutter: 1/15, 1/2, 1, 2, 4, 8 and 30 seconds. Say that it is a sample school and credit the photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Righteous and Be Vietnam Pro come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `le` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- At 1/15 the lights are dots, and at 30 seconds every letter is a full line of light.
- The headline can be read at every setting.
- The lights are mirrored under the last line.
- Another photo, even a bright one, leaves all text readable.
- A drawn trail fades at the shutter speed.
- The headline, sentence and button are visible at 1280 by 800.
