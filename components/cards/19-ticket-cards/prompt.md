# Ticket Cards

Build a row of five event tickets for Low Lights, a fictional venue. Each ticket has a photo, the name of the night, the time and a stub with the price. Tearing off the stub puts the ticket in your pocket.

## Composition

The headline is at the top left and the running total at the top right. Five tall tickets stand in a row below and share the width. The photo takes the upper half, then come the name, the day and the time, then the perforation and the stub. On screens under 1000px the row scrolls sideways and snaps, with the next ticket showing at the edge.

## Art direction

A deep wine-red field with pale pink tickets, so the dark stage photos glow. Names and prices are Barlow Condensed at 800, and the rest is Barlow. The perforation is a dashed line between two round bites cut from the sides with a mask. Tickets have small round corners and no shadow.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#4a0914` bg (page background, fills)
- `#fbdcdd` ink (text, fills, hover)
- `#e2afb1` soft (text)
- `#fad2d6` paper (fills)
- `#37040c` dark (text, focus ring)
- `#703135` mid (text, lines)
- `#20090b` wait (fills)
- `#fbdcdd` focus (focus ring)

**Type and sizes**

- Largest words ("Five nights, lights down") at 1440px wide: Barlow Condensed, 88px, weight 800, line height 0.86, letter spacing -0.025em. At 390px wide: 48px.
- Body text: Barlow, 17px, weight 500, line height 1.3, letter spacing 0, in `#703135`.
- Main button "$24Tear off": 68px tall, corners 0px 0px 8px 8px, side padding 16px, 17px at weight 600, `#37040c` on `#fad2d6`.

## Interaction

The stub follows the pointer when it is pulled down and tilts a little. After 48px it tears, drops slightly and stays there at an angle. Letting go earlier brings it back. A press does the same as a pull. Pressing a torn stub puts it back. The total counts tickets and money.

## Accessibility and fallbacks

Every stub is a button with `aria-pressed` and a name that includes the event. The total is a status region. The row can be scrolled by touch, and pulling a stub only blocks vertical scrolling on the stub itself. Reduced motion tears without movement in between. With scripting off, the stubs show the price only.

## Content

Headline: "Five nights, lights down." Five invented events with a day, a time and a sample price. Work the dates out from today so they never lie in the past. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Barlow Condensed and Barlow come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `tk` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The bites and the dashed line meet exactly.
- A short pull never tears the stub.
- The total is right after any order of tearing and putting back.
- Dates are always in the future.
- The page still scrolls when a touch starts on a photo.
