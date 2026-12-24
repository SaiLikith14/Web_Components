# Vertical Wheel

Build a city picker for Red Eye, a fictional travel guide for people who land at night. Eight city names roll on a wheel, and the one in the middle decides which photo is shown.

## Composition

Two halves. On the left the headline is small and the wheel is huge: city names up to 112px high, five of them visible, the middle one at full strength. On the right a tall photo fills the full height of the section, with one fact and a link on its lower edge. On phones the photo is on top, 48% of the height of the screen, and the wheel is below it.

## Art direction

A deep blue-violet field with cream text, like the sky in the photos. Set everything in Urbanist, 800 for the cities with tight spacing. Names away from the middle get weaker and tilt back like the sides of a drum. The photo has no border and touches three edges.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#191648` bg (page background, fills, text)
- `#f6eedc` ink (text, fills)
- `#b3b4d7` soft (hover)
- `#2d2e62` wait (fills)
- `#07071d at 92%` shade (fills)
- `#000000 at 0%` clear (fills)
- `#f6eedc` focus (focus ring)

**Type and sizes**

- Largest words ("Paris") at 1440px wide: Urbanist, 106.6px, weight 800, line height 1, letter spacing -0.055em. At 390px wide: 52.3px.
- Body text: Urbanist, 30px, weight 600, line height 1.15, letter spacing -0.025em, in `#f6eedc`.

## Interaction

The wheel is a native scroll area with snapping. While it scrolls, every name turns and fades with its distance from the middle. When a new name reaches the middle, its photo wipes in from below when spinning down and from above when spinning up. Pressing a name turns the wheel to it.

## Accessibility and fallbacks

The names are buttons, and the one in the middle has `aria-current`. The up and down arrows, Home and End work. The fact is announced after a change. Reduced motion keeps the list flat and swaps photos at once. With scripting off, all eight photos stand in a row with their facts.

## Content

Headline: "Where do you land tonight?" Eight real cities, each with one true and simple fact about the landmark in its photo. Credit the photographer of the photo on show.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Urbanist comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `vw` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The photo always belongs to the name in the middle.
- Spinning fast never leaves two photos on top of each other.
- The first and last names can reach the middle.
- The page scrolls on when the wheel is at its end.
- Text over every photo reaches 4.5 to 1.
