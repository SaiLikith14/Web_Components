# Event Poster

Build a hero for Loose Ends, a small fictional conference for people who finish things. It works like a printed poster: two giant dates fill the width of the screen. They are also the controls. Choosing a date shows the programme of that day underneath.

## Composition

A slim top row, then a row with the headline on the left and the sentence and button on the right. The dates "14" and "15" fill the middle of the screen, each taking half of the width, with "May" set small beside them. The bottom of the screen is a strip of four talks in four equal columns, each with its time, title and speaker. On phones the dates stay side by side at half width each, and the talks become a list.

## Art direction

A flat signal green and black, nothing else. The chosen date is solid black. The other one is drawn only as an outline in the same black. Dates and headline are in Big Shoulders Display at weight 900, with the text in Public Sans. One 4px black line sits above the talks. No gradients, shapes, photos or shadows.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#35cb51` bg (page background, fills)
- `#060d06` ink (text, fills, focus ring)
- `#122a15` soft (hover, text)
- `#f0fcf1` white (text)
- `#060d06` focus (focus ring)

**Type and sizes**

- Largest words ("14") at 1440px wide: Big Shoulders Display, 612px, weight 900, line height 0.8, letter spacing -0.035em. At 390px wide: 203px.
- Body text: Public Sans, 18px, weight 400, line height 1.35, letter spacing 0, in `#060d06`.
- Main button "Get a ticket": 56px tall, corners 0px, side padding 28px, 18px at weight 700, `#f0fcf1` on `#060d06`. Full width on phones.

## Interaction

Choosing a date fills it, turns the other into an outline and replaces the four talks. The talks slide up by 16px and fade in one after another within 300 milliseconds. The button opens the ticket page and does not change with the day, because one ticket covers both.

## Accessibility and fallbacks

The dates are native radio buttons with spoken labels such as "Thursday 14 May". The talks are an ordered list with real `time` elements, and a status region says which day is shown. Black on the green is above 8:1. Reduced motion shows the talks at once. With scripting off, the talks of the first day are shown and the second day is a link.

## Content

Headline: "Finish the thing." Sentence: "Two days of short talks on getting work out of the door." Button: "Get a ticket". Two days with four talks each, invented speakers, and the city. Say that the programme is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Big Shoulders Display and Public Sans come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ep` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The dates fill the width of the content at every size.
- The outlined date stays readable as a number.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- Changing the day changes all four talks.
- Nothing overlaps at 320px.
