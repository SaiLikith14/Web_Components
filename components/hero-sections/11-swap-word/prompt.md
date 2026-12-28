# Swap Word

Build a hero for Rosterly, a fictional site for hiring skilled people at short notice. The headline reads "Hire a chef by Friday.", and the visitor decides which word goes in the middle. The choice changes the word, the photograph behind the whole screen, the people listed and the button.

## Composition

A slim top row, then two columns that share the bottom edge. The headline takes the left side on three lines, with the changing word alone on the middle line. On the right, a white sheet 380px wide holds a short sentence, three people, each with a name, a skill and the first free day, and the main button. The five trades run along the bottom of the screen as one row of large text choices. On phones the trades come right after the headline, the photo has the middle of the screen, and a low sheet with one person and the button closes it.

## Art direction

A dark, close photograph of someone at work fills the screen, one for each trade: a chef plating, a driver at the wheel, a florist, a welder in sparks, a pianist. Choose photos in the same low light so white words work on all of them, and show hands and work, not posed faces. A near-black wash runs in from the left and the bottom. Set everything in Gabarito, 600 for the headline with tight spacing. The chosen trade has a thick line above it. Credit every photographer on the page.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#130e0b` bg (page background, fills)
- `#fcfaf6` ink (text, fills, lines)
- `#1a1511` dark (text, fills)
- `#58514c` soft (text, hover)
- `#dddad6` line (lines)
- `#fcfaf6` focus (focus ring)

**Type and sizes**

- Largest words ("Hire a chef by Friday.") at 1440px wide: Gabarito, 151.4px, weight 600, line height 0.92, letter spacing -0.05em. At 390px wide: 70.2px.
- Body text: Gabarito, 22px, weight 600, line height 1.25, letter spacing -0.02em, in `#1a1511`.
- Main button "Meet the chefs": 56px tall, corners 12px, side padding 24px, 19px at weight 600, `#fcfaf6` on `#1a1511`.

## Interaction

Choosing a trade slides the old word up and out and the new one in from below, inside a clipped line, in a third of a second. The new photograph fades in over half a second, and the rows and the button text are replaced. All of them come from the lists in the page. Nothing changes by itself. If choices come quickly, the last one wins.

## Accessibility and fallbacks

The trades are native radio buttons, so arrow keys move through them. The headline is read as one plain sentence, and a status region repeats it after a change. White words keep 4.5:1 on all five photos. Reduced motion swaps the word and photo at once. With scripting off, the page shows the chef version and the list of trades is hidden. If the heading is replaced by plain text, the trades still change the photo, the people and the button.

## Content

Headline: "Hire a chef by Friday." with chef, driver, florist, welder and pianist. Sentence: "Skilled people near you, free this week." Button: "Meet the chefs". Three invented people for each trade, first names only, and a sample label. To use your own, type over the heading: keep the span to have a changing word, or leave it out for a fixed headline. Each choice is one list in the HTML with its name, the words for the headline and its button, and one photo in the same order. Dishes, rooms, courses or countries work just as well as trades.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gabarito comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sw` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The longest word fits on its line at 320px.
- Going through all trades quickly ends on the right word, photo and people.
- The button always names the chosen trade.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- The page never scrolls sideways while the word moves.
