# Follow the Order

Build a feature section for Proof, a fictional bakery that takes orders ahead. It explains how ordering works by following one order through four stages, and shows, at each one, what happens in the bakery and what the customer hears. Visitors understand the whole service in four presses and can order at any moment.

## Composition

Three bands. The top one holds the headline on the left and the main button on the right. The middle one has the four stages as very large words in four equal columns, with the order slip under the current one. The slip carries the order and the button for the next step. The bottom one is two halves in different colours: the bakery on the left, the customer on the right. On phones the stages stand two by two, the slip fills the width, the halves stack, and the main button comes right after the headline.

## Art direction

Butter yellow field, deep ink blue type and slip, and a tomato red half for the customer. Sen at 800 for the headline and stages, 600 for the messages, which are set large. Stages that are not current are quieter. The main button is a solid blue pill; the button on the slip is only an outline. No icons, ticks, progress line or phone frame.

## Interaction

The button on the slip is named after what comes next: "Put it in the oven", "Pack it", "Hand it over", "Start again". Each press moves the slip one column in 500ms and changes both messages. Pressing a stage jumps straight there.

## Accessibility and fallbacks

Stages are buttons in an ordered list, and the current one has aria-current="step". The two messages are a polite live region, read after the stage. Focus stays on the slip button while it travels. Reduced motion places the slip at once. With scripting off, all four stages are shown with both of their messages.

## Content

Headline: "Follow one order." Stages: "Paid", "Baking", "Packed", "Gone". The order: "2 sourdough, 1 rye", for Saturday at 9:30, for a fictional customer. Button: "Order for Saturday". To make it yours, type over the headline, the slip and the stages in the HTML. Each stage is one li with its word, the message from your side, the message to the customer, and the name of the next step in data-next. Three to five stages work. It suits a repair shop, a courier, a laundry, a print shop, a clinic or a course. There is no photo to replace.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sen comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fo` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The slip is exactly under the current stage at every width.
- The slip button always names the next real step.
- Both messages change together.
- After the last stage the order can start again.
- The stage words never wrap or touch.
- The main button looks stronger than the button on the slip.
