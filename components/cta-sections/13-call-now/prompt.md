# Call Now

Build a call to action for Burst, a fictional 24-hour plumber. A person with water on the floor needs two things: the number, and something to do until help comes. The number is as wide as the page, however many digits it has, and can be pressed. Under it is clear advice for each kind of trouble. It suits any trade people ring in a hurry: a locksmith, a vet, a tow truck.

## Composition

The headline and one sentence share the top row. The phone number fills the full width under it and is the main action. On phones a long number breaks into two lines at its spaces, so it stays huge. A black band across the foot of the section holds four problems as a row of choices, and three short steps beside each other for the chosen one. On phones the choices become a two by two grid and the steps stack.

## Art direction

High-visibility orange and black, like a work jacket. Alumni Sans, 800 for the number and the headline, 500 for the steps. The number is black on orange with nothing around it. The band is black with orange ink. No water drops, no tools, no warning stripes, no red.

## Interaction

The number is a phone link, so a phone calls it with one press. Beside the headline, "Copy the number" puts it on the clipboard for people at a computer. The script measures the number and sets the largest size that fits. Choosing a problem swaps the three steps at once. "I smell gas" is different: it says not to call a plumber first, and what to do instead. Nothing slides or fades, because this person is in a hurry.

## Accessibility and fallbacks

The number is one link named "Call 503 555 0142", and it is reachable first. The problems are radio buttons in a labelled fieldset, and the steps are an ordered list in a polite live region. Text is at least 18px, so it can be read at arm's length. Contrast is above 7:1. There is no animation. With scripting off, the number still calls and all the steps show, each under its problem.

## Content

Headline: "Water where it should not be?" Line: "Someone answers, day and night." Number: 503 555 0142, which is fictional. Type your own number once, in the big link, with a space between its groups; the script sets the call address and the copy button from it. (Change the `href` too if pages must work without scripting.) Each problem is a radio button and each has its own list of steps in the HTML, in the same order. Problems: "A pipe burst", "A drain is blocked", "No hot water", "I smell gas". The advice must be safe and general. Check the gas advice against the rules where you use it.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Alumni Sans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cn` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Numbers of 6 to 14 digits fill the width from 320px to 1920px and never leave the screen.
- The link opens the phone app with the right number.
- The gas advice tells people to leave before anything else.
- Copying gives the number exactly as shown.
- Everything is readable without scrolling at 1280 by 800.
