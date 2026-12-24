# Slide to Start

Build a call to action for Pip, a fictional scooter hire company. Its app starts a ride with a slide, so the section does too: a slide control as wide as the page. Sliding it all the way starts a sample ride with a running clock and price.

## Composition

A huge headline runs across the full width on one line. One sentence with the price sits under it. The slide control crosses the whole width at the bottom, 136px tall, with the knob at the left and its instruction in the middle of the track. Under it, a quiet row has the plain alternative on the left and the sample note on the right. On phones everything stacks and the control stays full width at 88px.

## Art direction

Strong turquoise field, black ink, black knob with a turquoise arrow, and a darker turquoise track. As the knob moves, black fills the track behind it. Funnel Display at 800 for the headline and 600 for the control. The ends of the track are fully round. No scooter picture, no gradients.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#24dfdf` bg (page background, fills, text)
- `#00b5b8` track (fills)
- `#001315` ink (text, fills)
- `#d8faf9` pale (hover, focus ring, text)
- `#001315` focus (focus ring)

**Type and sizes**

- Largest words ("Slide to ride.") at 1440px wide: Funnel Display, 230.4px, weight 800, line height 0.86, letter spacing -0.035em. At 390px wide: 89.7px.
- Body text: Funnel Display, 17px, weight 400, line height 1.45, letter spacing 0, in `#001315`.
- Main button "": 136px tall, corners 50%, side padding 0px, 13.3px at weight 400, `#24dfdf` on `#001315`.

## Interaction

The knob follows the pointer exactly and cannot leave the track. Letting go before 85 percent sends it back; past that it completes by itself. When it lands, the headline changes to "Off you go.", the track is black, and a clock starts with the price worked out from it. "End the ride" puts everything back and says what it would have cost. Pressing the knob without dragging, or pressing Enter or Space, starts the ride as well.

## Accessibility and fallbacks

The knob is a real button named "Start Pip 214", so nobody has to drag. The plain text button below does the same thing and is always visible. The start and end of a ride are announced once; the clock is not a live region. Touch scrolling still works when a finger moves up or down over the control. Reduced motion moves the knob without sliding.

## Content

Headline: "Slide to ride." Line: "It costs $1 to start and 20 cents a minute. Leave it by any bike rack." Track: "Slide to start Pip 214". Riding: a clock and a price. The scooter number and prices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Funnel Display comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `go` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The knob stays under the pointer for the whole drag.
- Letting go early returns it with no ride started.
- Click, Enter and Space all start the ride.
- The price equals $1 plus 20 cents for each started minute.
- Ending the ride returns focus to the knob.
