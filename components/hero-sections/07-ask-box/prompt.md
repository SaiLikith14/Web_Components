# Ask Box

Build a hero for Clause, a fictional assistant that reads leases. Most of the screen is a complete lease in very small print. A thick glass lens lies on it and makes the words under it large. A question sends the lens to the sentence that answers it, and a marker line is drawn through that sentence.

## Composition

A solid band across the top holds the brand, a very large headline and the question field. Below it the lease runs from edge to edge in narrow columns. The lens is the only object. The answer stands in the band, next to the question, in plain words.

## Art direction

Peach paper, aubergine ink and an aubergine band, with a saffron marker. Young Serif for the headline and the answer, Source Serif for the lease and the controls. The lens bends light at its rim, throws a soft shadow and has one highlight.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f7cfac` paper (fills, hover)
- `#430e30` ink (text)
- `#430e30` band (fills)
- `#fbe8d3` light (text, fills)
- `#feb51f` mark (fills, hover)
- `#feb51f` focus (focus ring)

**Type and sizes**

- Largest words ("Ask your lease anything.") at 1440px wide: Young Serif, 113.6px, weight 400, line height 1, letter spacing -0.045em. At 390px wide: 51.1px.
- Body text: Source Serif 4, 18px, weight 500, line height 1.45, letter spacing 0, in `#fbe8d3`.
- Main button "Ask": 60px tall, corners 0px, side padding 32px, 20px at weight 700, `#430e30` on `#feb51f`.

## Interaction

The lens follows the pointer or the finger over the lease. Asking moves it in one long slide to the right sentence, where the marker is drawn from left to right and the answer appears. Three starter questions ask at once. A question is matched with the words of every clause, so a loose match still leads to the closest line and says that it is only the closest. When nothing matches, the page says it could not find it and swaps the three starters for others that do have an answer. When the pointer leaves, the lens goes back to the answer.

## Accessibility and fallbacks

The headline is a real h1 and the question is a labelled field in a form. The answer and the clause it comes from are announced as text. The canvas is decoration, and the whole lease is real text behind it. With reduced motion the lens jumps. Without WebGL or scripting the lease itself stands in columns, with every answer marked.

## Content

Headline: "Ask your lease anything." Button: "Ask". Starters: "Can I keep a cat?", "Who fixes the boiler?", "What if I leave early?" The lease has 22 real, readable clauses. Say that it is a sample lease and not legal advice. To use your own words, type over the heading and replace the list of clauses in the HTML: rules, a policy, a guide or a contract. In each entry a mark element holds the words the glass goes to, "data-words" lists what people may type, and "data-say" gives the plain answer; leave the last one out and the marked words are quoted. No photo is needed.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Young Serif and Source Serif 4 come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `clz` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every word of the lease can be read under the lens, on a phone too.
- The marked sentence sits in the middle of the lens after a question.
- A question that finds nothing gets an honest reply and three questions that work.
- A word that stands only in the text of a clause still finds that clause.
- The lens sleeps when it does not move.
- The headline, the field and the button are visible at 1280 by 800.
