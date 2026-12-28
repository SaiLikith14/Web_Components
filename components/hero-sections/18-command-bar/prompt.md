# Command Bar

Build a hero for Flint, a fictional shop for camping stoves. The hero is one line set at headline size. Visitors type a word into it, the questions under it narrow down, and pressing Enter prints the answer beside them. It suits any business that hears the same questions every day: a shop, a clinic, a school or a hotel.

## Composition

A slim top row, then the headline and the sentence side by side in a short row. The line takes the full width below, as tall as two lines of text, between two thick black rules. Under it are two columns: the questions on the left, and the answer in large type on the right with a link to the next step. The main button sits at the end of the top row. On phones the button follows the sentence, and the answer comes straight after the line, above the questions.

## Art direction

Near-black on white, and white on near-black for the chosen question. No grey except for one shade used on small notes. Set everything in Martian Mono, a variable monospace, at its narrow width. The answer is larger than the questions. No window frame, no coloured text, no rounded corners.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fbfdff` bg (page background, fills, text)
- `#08090b` ink (text, fills, lines)
- `#535558` soft (text)
- `#08090b` focus (focus ring)

**Type and sizes**

- Largest words ("Ask before you buy.") at 1440px wide: Martian Mono, 87.4px, weight 700, width 75%, line height 1, letter spacing -0.085em. At 390px wide: 50.7px.
- Body text: Martian Mono, 18px, weight 400, width 75%, line height 1.5, letter spacing -0.018em, in `#08090b`.
- Main button "Talk to a person": 56px tall, corners 0px, side padding 28px, 17px at weight 600, `#fbfdff` on `#08090b`. Full width on phones.

## Interaction

Typing filters the questions by the words in the question, in its answer and in its list of extra words. Small words such as "how" and "my" are ignored. The up and down keys move the choice, Enter answers it, and Esc clears the line. Pointing at a question chooses it and a click answers it. The answer appears sentence by sentence, 110 milliseconds apart. A new question stops the last answer. When nothing matches, the page says so and offers three questions.

## Accessibility and fallbacks

The field is a combobox with a listbox, and the chosen question is given by `aria-activedescendant`. The answer is a log region that is announced. The field never takes focus by itself on load. Reduced motion prints the answer at once. With scripting off, every question stands on the page with its answer and link.

## Content

Headline: "Ask before you buy." Sentence: "Delivery, returns, repairs. Type a word or pick a question." Button: "Talk to a person". Six questions with short, plain answers and one link each. Say that the shop is a sample. To use your own words, type over the heading, and change the list in the HTML: each entry holds a question, an answer and a link, and `data-words` holds other words people may type. The first entry is the one that stands open. No photo is needed.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Martian Mono comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cb` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The first question stands answered before anyone types.
- Every question can be found by a word in its answer.
- Up and down wrap around at both ends.
- Choosing two questions quickly never mixes their answers.
- A word that matches nothing gets a clear reply and three questions.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- The line stays readable at 320px.
