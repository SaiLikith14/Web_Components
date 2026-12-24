# Follow the Order

Build a feature section for Proof, a fictional ordering app for small bakeries. Instead of listing features, it follows one order through four stages and shows, at each one, what the baker sees and what the customer is sent. Visitors understand the whole product in four presses.

## Composition

Three bands. The top one holds the headline on the left and the button on the right. The middle one has the four stages as very large words in four equal columns, with the order slip under the current one. The bottom one is two halves in different colours: the baker on the left, the customer on the right. On phones the stages are a list of four lines, and the two halves stack.

## Art direction

Butter yellow field, deep ink blue type and slip, and a tomato red half for the customer. Sen at 800 for the headline and stages, 600 for the messages, which are set large. Stages still to come are quieter. No icons, ticks, progress line or phone frame.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f8dd78` bg (page background, fills, text)
- `#122864` ink (text, fills)
- `#4a6297` dim (text)
- `#244084` over (hover)
- `#f3654c` red (fills)
- `#081431` dark (text)
- `#122864` focus (focus ring)

**Type and sizes**

- Largest words ("Paid") at 1440px wide: Sen, 85.3px, weight 800, line height 1.1, letter spacing -0.07em. At 390px wide: 44.9px.
- Body text: Sen, 17px, weight 400, line height 1.45, letter spacing 0, in `#f8dd78`.
- Main button "Put it in the oven": 60px tall, corners 30px, side padding 28px, 19px at weight 600, `#f8dd78` on `#122864`. Full width on phones.

## Interaction

The button is named after what comes next: "Put it in the oven", "Pack it", "Hand it over", "Start again". Each press moves the slip one column in 500ms and changes both messages. Pressing a stage jumps straight there.

## Accessibility and fallbacks

Stages are buttons in an ordered list, and the current one has aria-current="step". The two messages are a polite live region, read after the stage. Reduced motion places the slip at once. With scripting off, the first stage is shown with its two messages.

## Content

Headline: "Follow one loaf." Stages: "Paid", "Baking", "Packed", "Gone". The order: "2 sourdough, 1 rye", for Saturday at 9:30, for a fictional customer. Each stage has a line for the baker and a line for the customer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sen comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fo` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The slip is exactly under the current stage at every width.
- The button always names the next real action.
- Both messages change together.
- After the last stage the order can start again.
- The stage words never wrap or touch.
