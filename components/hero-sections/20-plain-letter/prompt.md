# Plain Letter

Build a hero for The Reading Van, a fictional charity that drives books to villages. The letter to the neighbours is printed on the spines of three giant cloth books that lie on a table. Choosing a gift drops real, smaller books on top, one for every five dollars.

## Composition

The pile stands in the middle of the screen and is almost as wide as the page. A table runs across the bottom and carries the giving controls in one row: the amount, a slider and the button. The brand stands at the top left, and the first line of a chosen book is written on the table. The headline is broken into three even lines, one for each big book, and all three share one letter size.

## Art direction

A pale sea green wall, a dark navy table, and cloth covers in brick red, cream, navy, ochre and forest green. Spines are rounded and carry gold rules, and the page edges show. Caprasimo for the big spines, Literata for everything else.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#9ad5cc` wall (fills)
- `#11254b` navy (text, fills, focus ring)
- `#972119` red (fills)
- `#f5ead1` cream (text, hover)
- `#e5a330` ochre (fills)
- `#1e5a38` green
- `#eac66e` gold
- `#f0e7d6` page (fills)
- `#fefcf4` light (fills)
- `#020511` dark (fills)
- `#11254b` focus (focus ring)

**Type and sizes**

- Largest words ("Dear neighbour,") at 1440px wide: Caprasimo, 109.1px, weight 400, line height 1, letter spacing -0.03em. At 390px wide: 40.8px.
- Main button "Give 4 books, $20": 60px tall, corners 6px, side padding 28px, 19px at weight 700, `#11254b` on `#e5a330`. Full width on phones.

## Interaction

The slider goes from one book to ten. Each new book falls, lands with a small bounce and sends a shake through the pile; taking one away lifts it out. Pointing at the pile pushes books a little. Pressing a small book pulls it out of the pile and shows its real first line.

## Accessibility and fallbacks

The headline is a real h1 made of the three spines. The slider announces books and dollars together. The small books are buttons with title and author, and first lines are announced. With reduced motion books simply appear. Without scripting the headline stands as three printed bars, and the books are listed above it.

## Content

Headline: "Dear neighbour, the van needs more books." Button: "Give 4 books, $20", which follows the slider. Ten books out of copyright with their true first lines. Say that the charity is a sample. To use your own words, type plain text over the heading: the script splits it into three spines. To choose the lines yourself, wrap each in a span. Each small book is one button in the HTML with its title, its maker and the line it shows, so the pile can hold books, meals, trees or tickets. The amount for one, and its name, stand on the slider as `data-each` and `data-unit`. No photo is needed.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Caprasimo and Literata come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `rvn` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every book lies on the one below, without gaps, after it has landed.
- The number of small books always equals the amount divided by five.
- Any headline of two to eight words is printed on the spines and can be read at every width.
- The pile stands still when nobody touches it.
- The headline, the slider and the button are visible at 1280 by 800.
