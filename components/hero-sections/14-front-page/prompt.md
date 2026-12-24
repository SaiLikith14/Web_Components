# Front Page

Build a hero for The Kerb, a fictional weekly newsletter about streets and small places. In place of a promise about the letter, the hero is the letter. The current issue is on the page, three stories long, readable from start to end. The subscribe form sits in the margin like a notice.

## Composition

The name runs large across the top with the issue line under it. Below a heavy rule there are three columns split by thin vertical rules: an index of the three stories on the left, the open story in the middle and widest column, and the subscribe notice on the right. The story has a large headline and its text in two columns. On tablets the index becomes a row above the story. On phones the order is: name, headline sentence, subscribe form, index, story.

## Art direction

Pale salmon newsprint, black ink and one deep blue for links and the button. Headlines and text are in Newsreader, 600 for headlines with tight spacing, and the name in 700. Labels and form are in Libre Franklin. Rules are 1px, with one of 4px under the name. No pictures, no fake paper texture and no cream.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#facdc4` bg (page background, fills)
- `#1a1110` ink (text, lines)
- `#4c3734` soft (text)
- `#ac8981` line (lines)
- `#0f3a90` blue (hover, fills)
- `#072869` blue deep (hover)
- `#fffaf9` white (fills, text)
- `#940308` red (text)
- `#0f3a90` focus (focus ring)

**Type and sizes**

- Largest words ("The Kerb") at 1440px wide: Newsreader, 122.6px, weight 700, line height 0.8, letter spacing -0.06em. At 390px wide: 81.9px.
- Body text: Newsreader, 22.4px, weight 400, line height 1.38, letter spacing 0, in `#1a1110`.
- Main button "Read it every Friday": 52px tall, corners 0px, side padding 16px, 17px at weight 600, `#fffaf9` on `#0f3a90`. Full width on phones.

## Interaction

The index is a set of three choices. Picking one replaces the story in the middle and moves the mark beside its title. The old text fades out and the new one fades in within 200 milliseconds. The form checks the address, answers in its place and says that nothing was sent.

## Accessibility and fallbacks

The index follows the tabs pattern with arrow keys, and the story is its panel. The date is the last Friday before today and uses a `time` element. The field has a visible label, and its error is tied to it. Text is at least 17px. Reduced motion swaps stories at once. With scripting off, the first story is open and the other two follow it on the page.

## Content

Name: "The Kerb". Main line: "A Friday letter about the street outside." Button: "Read it every Friday". Three short invented stories of 70 to 110 words each about a bench, a corner shop and a painted crossing. Say that it is a sample issue.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Newsreader and Libre Franklin come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fp` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- All three stories can be read in full without subscribing.
- The main line, the field and the button are visible at 1280 by 800 without scrolling.
- Arrow keys move through the index.
- The story never runs under the fold at 1280 by 800.
- With scripting off, all stories are on the page.
