# Working Recipe

Build a feature section for Ladle, a fictional shop that sends recipe boxes. It shows one recipe page, for eggs in tomato sauce, and the parts of that page work: it does the sums, converts the units and times the pan. The main button orders the box for exactly the number of people that was chosen.

## Composition

Two columns. A tall photo of the pan fills the left five parts of thirteen, from top to bottom. The right eight parts hold the headline and, under it, two columns: ingredients with the people and unit controls and the main button, and the steps with the timer. On phones the photo comes after the headline and everything is one column.

## Art direction

White page, near-black text, and tomato red for everything that can be used. Alike, a calm serif, for the headline and column heads, and Cabin for the text. Amounts are bold and line up in their own column. Thin rules between lines. The order button is the only large solid shape; the timer button is an outline. No cards, tags, stars or cooking icons.

## Interaction

People go from 1 to 8 and every amount follows, rounded to something a kitchen can measure, with proper fractions. The order button follows too. Units switch between metric and US cups and ounces. Steps can be ticked and are then crossed out. The timer counts down, can be paused and set back with Reset, and says when it is done.

## Accessibility and fallbacks

The amount of people is announced when it changes. Units are radio buttons and steps are checkboxes with the full step as the label. The timer is spoken only when it starts, pauses and ends, not every second. Buttons are 44px or larger. With scripting off, the recipe for two and its button are complete.

## Content

Headline: "A recipe that does the sums." Six ingredients for two people and four short steps. Button: "Order the box for 2". The recipe is real enough to cook; the shop is fictional. To make it yours, change the img and type over the words, amounts and steps in the HTML. The script reads the amounts, the number of people and the time from the page, so each is typed once. Give an ingredient data-cup, the grams in one US cup, if it should turn into cups. The same page works for a food blog, a cook shop, a craft kit, a paint mix or a garden feed: anything with amounts and steps.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Alike and Cabin come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wr` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Amounts for four people are exactly double those for two.
- No amount ever shows more than one fraction.
- Switching units and back gives the same amounts.
- The number on the order button equals the number of people.
- The timer keeps the right time even if the tab was in the background.
- Reset brings back the full time at any moment.
- A ticked step can be read by a screen reader as done.
