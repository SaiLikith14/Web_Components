# Free Samples

Build a call to action for Second Coat, a fictional paint maker that posts free painted cards. The section is the paint range itself: a wall of colour chips from edge to edge. The visitor picks up to three and sends for them.

## Composition

The wall is a grid seven across and four down, with no gaps, filling the whole section. A calm panel takes the lower left, three chips wide and two tall, holding the headline, one sentence, three slots for the chosen colours and the button. The other 22 places are chips. On phones the panel comes first, and the wall follows four across, with the last two chips double width so the wall ends square.

## Art direction

The chips bring all the colour. They are ordered by hue across and by lightness down, like a real paint card. The panel is a warm off-white with near-black ink. Wix Madefor Display, 800 for the headline and 600 for names. Each chip has its name at the bottom left in dark or light ink, whichever reads better. Square corners everywhere.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f9f5ec` bg (page background, fills, text)
- `#1e1711` ink (text, fills)
- `#534b45` soft (hover, text)
- `#c3bdb3` line (lines)
- `#fcfaf4` pale (text)
- `#1e1711` focus (focus ring)
- `#fbd3d2` 01
- `#fedabd` 02
- `#f7ecb7` 03
- `#cfebc8` 04
- `#bde8e4` 05
- `#c6def4` 06
- `#e7d3ec` 07
- `#ef9491` 08
- `#f5ac69` 09
- `#f3d350` 10
- `#97cc86` 11
- `#68c7c3` 12
- `#79b1e0` 13
- `#c897ca` 14
- `#34662f` 18
- `#016869` 19
- `#125a98` 20
- `#823774` 21
- `#12301a` 25
- `#003033` 26
- `#0c264a` 27
- `#431532` 28

**Type and sizes**

- Largest words ("Try it on your wall first.") at 1440px wide: Wix Madefor Display, 59.2px, weight 800, line height 0.98, letter spacing -0.055em. At 390px wide: 46.8px.
- Body text: Wix Madefor Display, 17px, weight 400, line height 1.45, letter spacing 0, in `#1e1711`.
- Main button "Send my colours": 56px tall, corners 0px, side padding 24px, 18px at weight 800, `#f9f5ec` on `#1e1711`. Full width on phones.

## Interaction

Pressing a chip picks it: a tick appears, and the colour drops into the next free slot with its name. Pressing it again, or pressing its slot, takes it out. The button counts along: "Send my 2 colours". A fourth pick is refused with a short message that says to take one out first. Sending replaces the message with a thank you.

## Accessibility and fallbacks

Every chip is a button with its colour name and a pressed state, so the wall can be used by name without seeing it. Slots are buttons named "Take out Deep Water". Names reach 4.5:1 on their own colour. Messages are announced. With reduced motion the tick appears without scaling. With scripting off, the wall is still a readable card of names.

## Content

Headline: "Try it on your wall first." Line: "Pick up to three colours and we post real painted cards, free." Colour names are plain and a little funny. The colours are samples; tell people that a screen cannot show paint exactly.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Wix Madefor Display comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fs` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Never more than three colours can be picked.
- The button always shows the number picked.
- A chip and its slot always agree.
- Names stay readable on every chip.
- No chip sits half hidden behind the panel.
