# Wipe the Window

Build a hero for Eleven Stools, a fictional noodle bar. The visitor stands outside on a wet night and looks in through a steamed-up window. The headline has been written in the steam with a finger, and the lights of the bar show through the letters. It should make people cold, then hungry.

## Composition

The window fills the whole screen. The headline is written across it in one line, a little above the middle. A solid booking slip hangs in the bottom right corner, about 380 pixels wide, and holds every word that must be read easily. On phones the window takes the top two thirds of the screen, the headline breaks into two lines, and the slip follows underneath at full width.

## Art direction

The photograph brings the colour: lanterns, a blue curtain, dark wood. The fog is a pale blue grey. The slip is flat persimmon with near-black text and square corners. Playpen Sans Bold for the finger writing, as it has even strokes and round ends. Zen Kaku Gothic New for the slip, at 500, 700 and 900.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#afc1c9` fog (fills)
- `#081019` night (fills)
- `#f66b2d` slip (fills)
- `#e15716` slip deep (fills)
- `#1a0b06` ink (text, hover, fills)
- `#f9f4ec` on (text, fills, hover)
- `#1a0b06` focus (focus ring)

**Type and sizes**

- Largest words ("Eleven stools, one broth, and the rain stays out") at 1440px wide: Zen Kaku Gothic New, 22px, weight 700, line height 1.25, letter spacing -0.02em. At 390px wide: 22px.
- Body text: Zen Kaku Gothic New, 22px, weight 700, line height 1.25, letter spacing -0.02em, in `#1a0b06`.
- Main button "Save 2 stools at 20:00": 56px tall, corners 0px, side padding 6px, 18px at weight 900, `#1a0b06` on `#f9f4ec`. Full width on phones.

## Interaction

Moving the pointer over the glass wipes a wide, soft-edged streak and the sharp photo shows through. Water gathers at the bottom edge and runs down in stops and starts. The fog returns over about ten seconds, but never over the headline. Rain drops sit on the outside and show the bar upside down, as real drops do; some slide and leave a trail. On the slip, choosing stools and a time rewrites the button.

## Accessibility and fallbacks

The headline is a real h1 kept in the page, and the canvas is hidden from screen readers. "Wipe the glass" does the same as the pointer. "Stop the rain" stops all movement that goes on by itself. Reduced motion starts with the rain stopped, and wiping still works. Text that must be read is on the solid slip, never on the glass. Without WebGL the photo is blurred with CSS and the headline is dark on pale fog.

## Content

Headline: "Soup’s on." Sentence: "Eleven stools, one broth, and the rain stays outside." Stools: 1 to 4. Times: 18:30, 20:00, 21:30. Button: "Save 2 stools at 20:00". Say that it is a sample bar and credit the photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Playpen Sans and Zen Kaku Gothic New come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `rw` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The photo is sharp inside the letters and blurred everywhere else.
- Wiped streaks fill with fog again, and the headline does not.
- Drops show an upside-down view of the photo.
- The button always says the stools and time that are chosen.
- Stopping the rain stops the drawing loop too.
- The headline, sentence and button are visible at 1280 by 800.
