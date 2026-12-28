# Live Chart

Build a hero for Sightline, a fictional analytics tool for small sites. A chart of 60 days runs across the whole screen, and the visitor reads it by moving over it. The day under the pointer sets the giant number, and days when something happened also say what it was.

## Composition

A slim top row. Then a row with the headline, sentence and button on the left, and the reading on the right: the number, the date and the change from the week before. The lower half of the screen is the chart, touching both side edges and the bottom, with no frame. Three notes stand under the line at the days they explain. On phones the reading comes after the button, the chart keeps a height of 284px and the notes form one row.

## Art direction

Deep night blue, white text and one flat yellow for the line and the area under it. The area is the same yellow mixed into the blue, not a fade. Set everything in Instrument Sans, slightly narrow for the headline and the number, with fixed-width figures. Two faint lines mark round numbers, here 1,000 and 2,000 visits. No glow, shadow or gradient.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0e1b3b` bg (page background, fills, lines)
- `#f6f8fe` ink (text, hover, fills)
- `#b0bbd2` soft (text)
- `#2e3c5d` line (drawing)
- `#f7d22a` gold (hover, fills, text)
- `#11414e` area (fills, drawing)
- `#0b152d` dark (text, fills, hover)
- `#f7d22a` focus (focus ring)

**Type and sizes**

- Largest words ("1,903") at 1440px wide: Instrument Sans, 174.4px, weight 500, width 75%, line height 0.78, letter spacing -0.055em. At 390px wide: 120.9px.
- Body text: Instrument Sans, 19px, weight 400, line height 1.45, letter spacing 0, in `#b0bbd2`.
- Main button "See your own numbers": 56px tall, corners 8px, side padding 28px, 18px at weight 600, `#0b152d` on `#f7d22a`. Full width on phones.

## Interaction

Moving over the chart picks the nearest day at once, moves a vertical line and a dot with `transform`, and changes the number, date and change. Leaving the chart keeps the last day. Dragging works on touch, while the page still scrolls up and down. Notes are buttons that jump to their day. The value of a note replaces the change line when its day is chosen.

## Accessibility and fallbacks

A native range input covers the chart, so arrow keys, Home and End work, and each step is spoken as a full sentence. The drawing itself is hidden from screen readers. Notes are real text. Reduced motion needs no change, because nothing moves by itself. With scripting off, the headline and one sample reading are shown, without the chart.

## Content

Headline: "See what changed, and why." Sentence: "Every jump in your traffic, with the reason beside it." Button: "See your own numbers". Sixty days of believable sample visits, with weekly dips and three events. Work out every change from the data. To use your own numbers, paste a plain list into `data-values` in the HTML, one number for each day, with spaces, commas or new lines between them. `data-start` is the first day and `data-what` says what is counted, such as "Energy used" or "Orders". Each note is a button with its date and a few words; keep the dates at least a week apart. The scale, the two lines and the size of the number follow by themselves. No photo is needed.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Instrument Sans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `lc` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The number always matches the point under the line.
- The change is worked out from the day one week earlier.
- A pasted list of any length and size draws a full chart with round marks.
- The three notes never overlap each other or leave the screen.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- A finger can move along the chart and still scroll the page.
