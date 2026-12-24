# Countdown

Build a call to action for Low Sun, a fictional music festival. It counts to a real date with a single number that fills the space, in whichever unit the visitor likes. The action is to save the date in a calendar, which works for real.

## Composition

The number is the section: it stands on the bottom edge, as wide or as tall as the space allows. Above it, one row holds the headline on the left and the four units on the right. The date, the place and the button share a row between the two. On phones the units wrap into a row of four and the number fills the width.

## Art direction

Rose-red field with a very dark plum ink, and nothing else. League Gothic for the number, sized by its number of digits so that "160" and "13,824,000" both use all the space there is. League Spartan at 700 for the rest. No boxes around digits, no flipping cards, no sunset.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f95577` bg (page background, fills)
- `#260617` ink (text, fills)
- `#511833` lift (hover)
- `#ffe7e8` pale (text)
- `#260617` focus (focus ring)

**Type and sizes**

- Largest words ("Low Sun is 160 days away.") at 1440px wide: League Spartan, 47.8px, weight 700, line height 1, letter spacing -0.045em. At 390px wide: 39px.
- Body text: League Spartan, 20px, weight 400, line height 1.3, letter spacing 0, in `#260617`.
- Main button "Put it in my calendar": 60px tall, corners 30px, side padding 28px, 20px at weight 700, `#ffe7e8` on `#260617`. Full width on phones.

## Interaction

The number is worked out from the clock, so it is always right. Choosing hours, minutes or seconds changes the unit in the headline too: "Low Sun is 3,840 hours away." The seconds tick. Changing units slides the new number up from below in 380ms. "Put it in my calendar" builds an .ics file in the browser with the date, the place and a reminder, and downloads it.

## Accessibility and fallbacks

The headline holds the full sentence for screen readers and is not live, so nobody hears every second. The units are radio buttons. The big number is hidden from screen readers because the headline already says it. Reduced motion removes the slide. With scripting off, the section shows the date and a plain sentence.

## Content

Headline: "Low Sun is 160 days away." Facts: "1 to 3 June, Harbour Field. Gates open at 2pm." Button: "Put it in my calendar". The festival always takes place on the next 1 June, so the demo never runs out. Never claim that tickets are about to sell out.

## Dependencies

Plain HTML, CSS and JavaScript in one file. League Gothic and League Spartan come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cw` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The number matches the clock in all four units.
- It is as large as the space allows at every length and never overflows.
- The calendar file opens with the right date and place.
- The date moves to the next year after the festival has begun.
- No copy hurries the visitor.
