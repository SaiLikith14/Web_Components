# Window Seat

Build a carousel for Coastline Air, a fictional airline that only flies along coasts. Eight photos taken from the air are seen through the windows of a cabin wall.

## Composition

One long wall with a row of tall rounded windows, cut off at the right edge so that it clearly goes on. The headline runs along the wall above them in one wide line. Under each window stand the place and its row number like on a seat plan. Two buttons are at the lower right. On phones one window and part of the next are visible.

## Art direction

The pale green plastic of old cabins, with dark green type. The windows have a thick soft rim with real depth, and the photos behind them are deep turquoise and sand. Michroma, a wide face from the jet age, for the headline, Hind for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#b2d5b8` bg (page background, fills)
- `#062e1d` ink (text, fills, hover)
- `#d2e8d5` rim (fills)
- `#83aa8c` deep (shadow, lines, hover)
- `#e1f0e1` shade (shadow, fills, text)
- `#c2d8c4` fold (fills)
- `#001d0f at 55%` dark (shadow)
- `#062e1d` focus (focus ring)

**Type and sizes**

- Largest words ("Always ask for the window.") at 1440px wide: Michroma, 86.4px, weight 400, line height 1.1, letter spacing -0.06em. At 390px wide: 32.8px.
- Body text: Hind, 18px, weight 500, line height 1.25, letter spacing 0, in `#062e1d`.

## Interaction

The photo is larger than its window. It moves against the scroll and against the pointer, as land does behind a real window. Every shade has a handle that can be dragged or pressed. It drops with a small bounce.

## Accessibility and fallbacks

The row is a normal scrolling list with snap points and works with keyboard, touch and wheel. Handles are buttons that say if the shade is down. Reduced motion removes the shift and the bounce. Without scripting the row still scrolls and the shades are open.

## Content

Headline: "Always ask for the window." Eight views with short names. Credit every photographer. Say that it is a sample airline.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Michroma and Hind come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ws` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The photo always fills the window, however far it shifts.
- The view moves the opposite way to the scroll.
- A shade can be left half way down.
- The next window is always partly visible.
- Buttons switch off at both ends.
