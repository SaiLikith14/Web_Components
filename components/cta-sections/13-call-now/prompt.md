# Call Now

Build a call to action for Burst, a fictional 24-hour plumber. A person with water on the floor needs two things: the number, and something to do until help comes. The number is as wide as the page and can be pressed. Under it is clear advice for each kind of trouble.

## Composition

The headline and one sentence share the top row. The phone number fills the full width under it and is the main action. A black band across the foot of the section holds four problems as a row of choices, and three short steps beside each other for the chosen one. On phones the choices become a two by two grid and the steps stack.

## Art direction

High-visibility orange and black, like a work jacket. Alumni Sans, 800 for the number and the headline, 500 for the steps. The number is black on orange with nothing around it. The band is black with orange ink. No water drops, no tools, no warning stripes, no red.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ff7a1d` bg (page background, fills)
- `#170d08` ink (text, fills)
- `#412a1e` lift (hover)
- `#ffa64b` hot (text, fills, focus ring)
- `#170d08` focus (focus ring)

**Type and sizes**

- Largest words ("555 0142") at 1440px wide: Alumni Sans, 446.4px, weight 800, line height 0.82, letter spacing -0.045em. At 390px wide: 120.9px.
- Body text: Alumni Sans, 18px, weight 500, line height 1.25, letter spacing 0, in `#ffa64b`.
- Main button "555 0142": 366px tall, corners 0px, side padding 17px, 446.4px at weight 800, `#170d08`.

## Interaction

The number is a phone link, so a phone calls it with one press. Beside the headline, "Copy the number" puts it on the clipboard for people at a computer. Choosing a problem swaps the three steps at once. "I smell gas" is different: it says not to call a plumber first, and what to do instead. Nothing slides or fades, because this person is in a hurry.

## Accessibility and fallbacks

The number is one link named "Call 555 0142", and it is reachable first. The problems are radio buttons in a labelled fieldset, and the steps are an ordered list in a polite live region. Text is at least 18px, so it can be read at arm's length. Contrast is above 7:1. There is no animation. With scripting off, the number still calls and the first set of steps shows.

## Content

Headline: "Water where it should not be?" Line: "Someone answers, day and night." Number: 555 0142, which is fictional. Problems: "A pipe burst", "A drain is blocked", "No hot water", "I smell gas". The advice must be safe and general. Check the gas advice against the rules where you use it.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Alumni Sans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cn` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The number fills the width on every screen and never wraps.
- The link opens the phone app with the right number.
- The gas advice tells people to leave before anything else.
- Copying gives the number exactly as shown.
- Everything is readable without scrolling at 1280 by 800.
