# Countdown

Build a call to action for Low Sun, a fictional music festival. It counts to a real date with a single number that fills the space, in whichever unit the visitor likes. The main action is to get tickets. A quieter second one saves the date in a calendar, which works for real.

## Composition

The number is the section: it stands on the bottom edge, as wide or as tall as the space allows. Above it, one row holds the headline on the left and the four units on the right. The date, the place, "Get tickets" and "Save the date" share a row between the two. The sentence that says what is counted stands right above the number. On phones the units wrap into a row of four and the number fills the width.

## Art direction

Rose-red field with a very dark plum ink, and nothing else. League Gothic for the number, sized by its number of digits so that "160" and "13,824,000" both use all the space there is. League Spartan at 700 for the rest. No boxes around digits, no flipping cards, no sunset.

## Interaction

The number is worked out from the clock, so it is always right. Choosing hours, minutes or seconds changes the sentence above the number too: "3,840 hours until the gates open." The seconds tick. Changing units slides the new number up from below in 380ms. "Save the date" builds an .ics file in the browser with the date, the place and a reminder, and downloads it.

## Accessibility and fallbacks

The sentence above the number holds the full count for screen readers and is not live, so nobody hears every second. The units are radio buttons. The big number is hidden from screen readers because the sentence already says it. Reduced motion removes the slide. With scripting off, the section shows the date and a plain sentence.

## Content

Headline: "Three days by the harbour." Facts: "Gates open on Tuesday 1 June at 2pm, Harbour Field." Buttons: "Get tickets", "Save the date". Type over the headline freely; the script never touches it. Your date goes in one place, the `datetime` of the `<time>` tag, with `data-hours` for how long it lasts, `data-name` for the calendar title and `data-until` for the end of the sentence. The page writes the date in words from it. `data-yearly` moves a past date to the next year; delete it for a single event, and the count stops with "It has started." Use it for a sale, a wedding, a course or a launch. The festival is a sample. Never claim that tickets are about to sell out.

## Dependencies

Plain HTML, CSS and JavaScript in one file. League Gothic and League Spartan come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cw` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Changing the one `datetime` changes the number, the words and the calendar file.
- The number matches the clock in all four units.
- It is as large as the space allows at every length and never overflows.
- The calendar file opens with the right date and place.
- The date moves to the next year after the festival has begun.
- No copy hurries the visitor.
