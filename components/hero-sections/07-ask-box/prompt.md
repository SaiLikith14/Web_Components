# Ask Box

Build a hero for Clause, a fictional assistant that reads rental leases. One large question box is the main thing on the screen. Ask it something and a plain answer writes itself out, next to the exact clause it came from, which is what makes the answer believable.

## Composition

A slim top row, then a large serif headline and one sentence, centred. The question box sits below, 760px wide, with the main button inside its right end. Three starter questions follow in one row. The lower part of the screen holds two facing pages with a thin line between them: the answer in large serif on the left, and the clause with its number on the right. On phones the answer comes first and the clause under it.

## Art direction

A deep aubergine field, soft peach for the question box and the button text, and warm white for reading. Headline, answer and clause are in Newsreader at weight 400. Labels and controls are in Instrument Sans. The box has 14px corners. Avoid glows, sparkles, gradients and robot symbols.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#38102d` bg (page background, fills)
- `#f6ece5` ink (text, focus ring, hover)
- `#d3b4c1` soft (text)
- `#673d58` line (lines)
- `#ffcba9` peach (hover, fills, text)
- `#2c0d23` dark (text, fills, focus ring)
- `#5f3a4f` mid (text, hover)
- `#ffcba9` focus (focus ring)

**Type and sizes**

- Largest words ("Ask your lease anything.") at 1440px wide: Newsreader, 96px, weight 400, line height 0.98, letter spacing -0.045em. At 390px wide: 56.6px.
- Body text: Instrument Sans, 19px, weight 400, line height 1.45, letter spacing 0, in `#d3b4c1`.
- Main button "Ask": 56px tall, corners 8px, side padding 28px, 18px at weight 600, `#ffcba9` on `#2c0d23`. Full width on phones.

## Interaction

Choosing a starter fills the box and asks at once. The words of the answer appear one after another by fading in, about 35 milliseconds apart, and the clause is shown straight away with the important words marked. A new question stops the last answer. A question the lease does not cover gets an honest "The lease does not say". An empty box gets a short hint and keeps focus.

## Accessibility and fallbacks

The question is a labelled text field in a form, so Enter works. The full answer goes to a status region once, not word by word. All words take up their space from the start, so the page never jumps. Reduced motion shows the answer at once. With scripting off, a finished sample question and answer are in the page.

## Content

Headline: "Ask your lease anything." Sentence: "Plain answers, with the clause they came from." Write a short sample lease with six clauses on pets, repairs, deposit, guests, painting and leaving early. Say that it is a sample lease and not legal advice.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Newsreader and Instrument Sans come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ab` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Each of the six topics returns its own clause.
- A question about something else gets the honest answer.
- Nothing on the page moves while the answer writes itself.
- The headline, box and button are visible at 1280 by 800 without scrolling.
- Asking twice quickly never mixes two answers.
