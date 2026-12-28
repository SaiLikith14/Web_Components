# Two Doors

Build a hero for Bothways, a fictional marketplace where people hire freelancers and freelancers find projects. Two kinds of visitor arrive, so the screen has two halves with one question each. Each half shows one sample of what is inside, and the half a visitor turns to slides open and shows three.

## Composition

Two full-height photographs meet in the middle under a shared top row: hands drawing plans at a desk on the left, a small bakery on the right. Each half has a giant question at the top left, and at the bottom one line of its list, one sentence and one button. The right half is a full-width panel that lies on top of the left one, moved over by half the screen. Opening a side moves this panel to 64% or 36%, and two more lines of the list appear above the first, on a soft dark shade. On phones the halves stack at natural height, and both lists are visible.

## Art direction

One photograph for each visitor: someone doing the work, and a place that needs it done. Both are warm, under the same near-black wash, which is strong only at the top and bottom where the words are, so the photos stay bright in the middle. White text and white buttons with dark words on both sides. Set everything in Familjen Grotesk, 600 for the questions with tight spacing. No icons and no dividing line. Credit both photographers on the page.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#140e0b` bg (page background, fills)
- `#fbf8f3` ink (text, fills)
- `#1e1713` dark (text)
- `#fbf8f2 at 55%` line (lines)
- `#fbf8f3` focus (focus ring)

**Type and sizes**

- Largest words ("Need it") at 1440px wide: Familjen Grotesk, 103px, weight 600, line height 0.92, letter spacing -0.05em. At 390px wide: 78px.
- Body text: Familjen Grotesk, 20px, weight 500, line height 1.3, letter spacing 0, in `#fbf8f3`.
- Main button "Find a freelancer": 56px tall, corners 6px, side padding 28px, 19px at weight 600, `#1e1713` on `#fbf8f3`. Full width on phones.

## Interaction

Moving a mouse into a half opens it after 80 milliseconds, so crossing the middle does not make it flicker. Focus inside a half opens it at once, and a tap does too. The panel slides with `transform` in half a second, and the list fades in slightly later. When the mouse leaves the section, both halves return to equal.

## Accessibility and fallbacks

Both halves are ordinary content in reading order: question, sentence, button, list. Opening is only an extra, because both buttons are always visible. Lists that are out of view are also hidden from screen readers and the keyboard. Reduced motion moves the panel at once. With scripting off, the halves are equal and both buttons work.

## Content

One headline in two parts: "Need it done?" and "Need the work?" Sentences: "Meet people who do this every day." and "Pick projects that pay what they say." Buttons: "Find a freelancer" and "Find a project". Three invented people and three invented projects with sample prices. To use your own, type over both questions, the sentences and the lists in the HTML, and swap the two photos; tall photos with hands at work or a room suit it best. Long questions are set smaller, and both halves always share one size. Buyers and sellers, tenants and owners, or parents and schools fit the same two halves.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Familjen Grotesk comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `td` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Both questions stay whole when their half is the narrow one at 1280px.
- Moving quickly across the middle causes no flicker.
- Tabbing to a button opens its half.
- Both questions and buttons are visible at 1280 by 800 without scrolling.
- White words keep 4.5:1 over both photos, open or closed.
- Nothing can be focused while it is out of sight.
