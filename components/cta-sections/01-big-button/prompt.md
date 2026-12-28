# Big Button

Build a call to action for Loudroom, a fictional chain of rehearsal rooms. There is one thing to do, so the section is one button: as wide as the page, more than half its height, and thick enough to sink when pressed. It stays down once the room is booked.

## Composition

A slim row at the top holds a short heading on the left and three times to choose from on the right. The button fills everything below, edge to edge within the page margins. Its label is set in two giant lines at the bottom left, and a smaller line at the top left repeats the room, the time and the price. A quiet status line sits underneath, with the cancel link beside it after booking. On phones the times go under the heading, and the button keeps at least half the screen.

## Art direction

Pale blush field, vermilion button, near-black red ink. The button has a darker front edge 28px deep, made from a block behind it, and corners of 40px. Dela Gothic One for the heading and the label, Geologica for the rest. No gradients, shine or blurred shadows; the depth is two flat colours.

## Interaction

Choosing a time rewrites the small line inside the button. Hovering lowers the button a little. Pressing it moves it all the way down onto its base, where it stays, turns dark, and reads "See you at seven". From then on the button and the times are locked, so a second press by accident changes nothing. "Cancel this booking" appears under it, lets the button up and unlocks the times. The movement is a transform of 160ms on the way down and a slightly longer one on the way up. The giant words are measured, so any label fits.

## Accessibility and fallbacks

The times are native radio buttons inside a labelled fieldset. The button is a real button whose text says what it will do; once booked it is marked as disabled but keeps its focus. The result is announced in a status region. Focus rings are 3px and stand clear of the button. With reduced motion the button changes place without sliding. With scripting off it is still a submit button in a form.

## Content

Heading: "Your band has a room tonight." Times: 7pm, 8.30pm and 10pm, with sample prices of $24, $24 and $16. Button: "Make some noise". Booked: "See you at seven". The room is Studio 3, with drums, two amps and a door that shuts. Prices are samples. Every word is in the HTML: the giant words in the button, and for each choice a `data-line` (what is booked, and the price) and a `data-done` (what the button says after). Change those for a haircut, a court, a table or a trial class.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Dela Gothic One and Geologica come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `bu` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The button fills the width and more than half the height at 1280 by 800.
- The line inside the button always shows the chosen time and price.
- A press lowers it fully and a second press does nothing.
- Only the cancel link raises it again.
- Two to five words fit in the button at 320px and at 1920px.
- Nothing else in the section competes with it.
