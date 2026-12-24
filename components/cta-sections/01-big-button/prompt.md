# Big Button

Build a call to action for Loudroom, a fictional chain of rehearsal rooms. There is one thing to do, so the section is one button: as wide as the page, more than half its height, and thick enough to sink when pressed. It stays down once the room is booked.

## Composition

A slim row at the top holds a short heading on the left and three times to choose from on the right. The button fills everything below, edge to edge within the page margins. Its label is set in two giant lines at the bottom left, and a smaller line at the top left repeats the room, the time and the price. A quiet status line sits underneath. On phones the times go under the heading, and the button keeps at least half the screen.

## Art direction

Pale blush field, vermilion button, near-black red ink. The button has a darker front edge 28px deep, made from a block behind it, and corners of 40px. Dela Gothic One for the heading and the label, Geologica for the rest. No gradients, shine or blurred shadows; the depth is two flat colours.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fce3e0` bg (page background, fills, text)
- `#371210` ink (text, lines, fills)
- `#fa4c2f` red (fills)
- `#a02014` edge (fills)
- `#441413` down (fills)
- `#fff8f7` paper (hover, text)
- `#371210` focus (focus ring)

**Type and sizes**

- Largest words ("Make some noise") at 1440px wide: Dela Gothic One, 181.4px, weight 400, line height 0.92, letter spacing -0.035em. At 390px wide: 64px.
- Main button "Book Studio 3 for 7pm, two hours, $24 Ma": 608px tall, corners 40px, side padding 37px, 23.2px at weight 600, `#371210` on `#fa4c2f`.

## Interaction

Choosing a time rewrites the small line inside the button. Hovering lowers the button a little. Pressing it moves it all the way down onto its base, where it stays, turns dark, and reads "See you at seven". Pressing again lets it up and cancels. The movement is a transform of 160ms on the way down and a slightly longer one on the way up. The small lines always say what the next press will do.

## Accessibility and fallbacks

The times are native radio buttons inside a labelled fieldset. The button is a real button whose text says what it will do in both states. The result is announced in a status region. Focus rings are 3px and stand clear of the button. With reduced motion the button changes place without sliding. With scripting off it is still a submit button in a form.

## Content

Heading: "Your band has a room tonight." Times: 7pm, 8.30pm and 10pm, with sample prices of $24, $24 and $16. Button: "Make some noise". Booked: "See you at seven". The room is Studio 3, with drums, two amps and a door that shuts. Prices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Dela Gothic One and Geologica come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `bu` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The button fills the width and more than half the height at 1280 by 800.
- The line inside the button always shows the chosen time and price.
- A press lowers it fully and a second press raises it again.
- The label never overflows at 320px.
- Nothing else in the section competes with it.
