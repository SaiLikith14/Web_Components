# One Day Bento

Build a feature section for Slowday, a fictional calendar app. It is a grid of tiles, but the tiles are not separate pictures: the tall one shows a sample day, and the other tiles are features that change that day at once. Visitors see what the app would do to their own diary.

## Composition

Three columns with 12px gaps. The tall day tile fills the middle column from top to bottom. The left column holds the headline tile and the gap tile. The right column holds three tiles: lunch, quiet time and the result. On tablets the day is on the right and the rest on the left. On phones the headline is first, then the day, then the features.

## Art direction

Strong cobalt page, tiles in a slightly lighter blue with near-white text, and the day in white with cobalt text. Reddit Sans, 800 for the headline and the results, 500 for the rest. Meetings are solid cobalt blocks, held time is pale with a dashed outline. Tiles have 20px corners, no borders, shadows or inner cards.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0039ab` bg (page background, fills, text)
- `#0d50c3` tile (fills)
- `#f4f9ff` ink (text, hover, lines)
- `#f7fafe` day (fills)
- `#d8e6f9` pale (fills)
- `#7ba0d6` line (lines)
- `#f4f9ff` focus (focus ring)

**Type and sizes**

- Largest words ("Give the day its edges back.") at 1440px wide: Reddit Sans, 84.5px, weight 800, line height 0.93, letter spacing -0.05em. At 390px wide: 56.6px.
- Body text: Reddit Sans, 20px, weight 500, line height 1.4, letter spacing 0, in `#f4f9ff`.

## Interaction

Gaps can be 0, 10 or 20 minutes. Lunch is on or off and holds noon to one. Quiet time is none, one or two hours at the start of the day. Every change moves each meeting to its new place in 450ms. The result tile gives the time the last meeting ends and the longest free stretch.

## Accessibility and fallbacks

Gaps and quiet time are radio groups, lunch is a switch, and all work with the keyboard. The day is an ordered list with the time of each meeting written out. Results are status text. Reduced motion moves the meetings at once. With scripting off, the default day is complete.

## Content

Headline: "Give the day its edges back." Six sample meetings with a name and a length in minutes. All start times, the finishing time and the longest free stretch are worked out from that list.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Reddit Sans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ob` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- No two meetings ever overlap.
- Nothing is placed in the lunch hour when lunch is on.
- The gap between meetings is at least the chosen one.
- The finishing time equals the end of the last block.
- With every feature on, the day still fits in the tile.
