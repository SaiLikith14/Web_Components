# Beat Deck

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `BeatDeck`. It must work with no props at all.

## What it is

An opening screen with a drum machine you can play. Tap the pads to write a loop, change the tempo, start with a ready groove, and hear it.

## Layout and style

Pale sage page. A giant tight headline on the left with a short text and a dark round button. On the right a graphite drum machine, turned by 4 degrees, with a soft deep shadow, a green number display and four rows of eight rubber pads in orange, pink, yellow and mint. On phones the machine sits below the text.

Colours in use: #e0e7da, #212321, #2784ee, #202320, #484a48, #252626, #f1efe4, #101210, #1c211a. Type: Arial.

## Motion and interaction

Each pad is a toggle button. Play starts a loop of eight steps at 70 to 160 beats per minute, and a small light runs above the pads. Kick, clap, hat and tom are made in Web Audio, only after a press on Play. Schedule each step on the audio clock a little ahead of time. It stops when the tab is hidden.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
