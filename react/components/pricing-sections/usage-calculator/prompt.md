# Usage Calculator pricing section

Build a pricing section for a product billed by use, in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Instead of a slider, the visitor draws a whole year of use on chart paper, because real use has busy and quiet months.

## Creative direction

A chart recorder: a long strip of white graph paper with sprocket holes, a red pen on an arm, and mechanical number drums for the bill. Three flat colours only: cool grey-white paper `#eef1f4`, ballpoint blue `#0a2fb8`, pen red `#de2410`. No cards, no rounded boxes, no soft shadows.

## Layout

- Fills one screen. At the top a very large heading on the left and two lines of text at its right. Below it four plain text buttons with example years; the chosen one has a red underline.
- The paper runs off both sides of the page, between two blue lines, with a row of holes along its top edge. The twelve months stand under it, the active one filled red.
- Below: the yearly total on drums, a table with one row per price tier, and one red button.
- Under 1180px the button gets a row of its own. Under 760px everything stacks and months become single letters.

## Typography

Hanken Grotesk: heading 900 at 9vw with tight tracking, numbers 900, text 500 and 700 at 17px. Tabular figures.

## The chart

- One smooth line through twelve values that never overshoots them (monotone cubic). The area under it is cut into horizontal bands, one per price tier, from pale to full blue. The same colours mark the rows of the table.
- Every month is a spring that also feels its neighbours, so a change runs along the line. The pen arm is a stiffer spring and slides to the active month. A red label at the pen shows units and cost of that month. It changes side near the right edge and drops below the pen near the top.
- Dragging sets every month the pen passes, also when the pointer moves fast.

## The sums

Charge each unit at the price of the tier it falls in, month by month. Compare with a fixed plan (monthly price, included units, price per extra unit). Show the cheaper total large, say how much more the other plan would cost, and let the button name and link follow the cheaper plan. Mark sample prices as samples.

## The drums

Each digit is a blue drum with the figures 0 to 9 that rolls to its place in about half a second, with a small delay between drums. Count drums from the right, so that a new digit appears on the left.

## Accessibility

Twelve real range inputs lie over the chart, one per month, with a spoken value such as "42 thousand messages, $28.80". The drums and the drawing are hidden from screen readers and the total is given as text. Touch: sideways draws, up and down scrolls the page. With `prefers-reduced-motion` nothing animates.

## Performance

Keep the springs outside React state and write to the SVG directly. Stop the loop when everything rests.

## Props

`title`, `lead`, `unit`, `short`, `max`, `tiers`, `meteredName`, `fixed`, `shapes`, `currency`, `locale`, `href`, `fixedHref`, `note`, `onChange`, `paper`, `ink`, `pen`, `className`, `style`.

## Done when

- The sums match a calculation by hand, for both plans.
- Everything works by mouse, touch and keyboard at 320px and at 1920px.
- Currency and month names follow the locale.
- Nothing runs at rest, and the console is clean.
