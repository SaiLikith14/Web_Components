# Slide to Start

Build a call to action where the visitor confirms by sliding instead of pressing a small button. The sample is Pip, a fictional scooter hire company: choose an hour, half a day or a whole day, then slide to book it. The same section takes a donation, a table booking or a quick order when the words change.

## Composition

A huge headline runs across the full width. Under it one sentence stands on the left and three choices on the right, each with its price. The slide control crosses the whole width at the bottom, 136px tall, with the knob at the left and the chosen option written in the middle of the track. Under it, a quiet row has the plain alternative on the left and the sample note on the right. On phones everything stacks and the control stays full width at 88px.

## Art direction

Strong turquoise field, black ink, black knob with a turquoise arrow, and a darker turquoise track. As the knob moves, black fills the track behind it. The choices are outlined pills, and the chosen one is solid black. Funnel Display at 800 for the headline and 600 for the controls. The ends of the track are fully round. No scooter picture, no gradients.

## Interaction

Choosing an option rewrites the words on the track: "Slide to book half a day, $14". The knob follows the pointer exactly and cannot leave the track. Letting go before 85 percent sends it back; past that it completes by itself. When it lands, the headline changes to the thank-you line, the track is black and repeats what was booked, and the choices are locked. "Cancel the booking" puts everything back. Pressing the knob without dragging, or pressing Enter or Space, does the same as sliding.

## Accessibility and fallbacks

The knob is a real button named after the choice, such as "Book half a day, $14", so nobody has to drag. The plain text button below does the same thing and is always visible. The choices are radio buttons in a named group. The result is announced once. Touch scrolling still works when a finger moves up or down over the control. Reduced motion moves the knob without sliding.

## Content

Headline: "Slide to book." After: "Booked. See you soon." Line: "Pick the scooter up at the station and leave it by any bike rack." Choices: "One hour" $6, "Half a day" $14, "All day" $22. All of these words are in the HTML, so type over them there; the script reads them. For a charity write "Slide to give", with "A meal" $5, "A week" $25 and "A month" $90. Add or remove choices freely. Send the booking from the marked line in the script. The scooter and the prices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Funnel Display comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `go` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The headline, the choices and the slider are visible at 1280 by 800.
- The knob stays under the pointer for the whole drag.
- Letting go early returns it with nothing booked.
- Click, Enter and Space all book.
- The track always repeats the chosen option and its price.
- A headline of 4 to 7 words stays inside the page.
