# Three Views

Build a hero for Slatework, a fictional planning tool. A week of work is nine solid blocks in space. The width says who does a job, the height says which project, and the depth says which days. Looking straight at one side gives a clean chart, and turning the block gives the next chart. It is one set of data, not three drawings.

## Composition

The first half of the headline stands large at the top left, the second half at the bottom right, and the block floats between them. The view switch, one sentence and the button stand at the bottom left. On phones the headline and button come first, then the block and the switch.

## Art direction

A lilac field with three solid colours, one for each person: cream, tomato and dark plum. No outlines and no shadows. The faces get lighter or darker as they turn. Unbounded for everything, wide and round like the blocks.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#c9aff1` lilac (fills, focus ring)
- `#f8f2dc` cream (hover, text)
- `#fd764c` tomato (lines, hover)
- `#2f0d3c` plum (text, fills, hover)
- `#d6c4f5` pale
- `#2f0d3c` focus (focus ring)

**Type and sizes**

- Largest words ("One plan,") at 1440px wide: Unbounded, 116.6px, weight 800, line height 0.95, letter spacing -0.065em. At 390px wide: 44.5px.
- Body text: Unbounded, 18px, weight 500, line height 1.35, letter spacing -0.02em, in `#2f0d3c`.
- Main button "Plan your week": 56px tall, corners 0px, side padding 24px, 17px at weight 700, `#f8f2dc` on `#2f0d3c`. Full width on phones.

## Interaction

Drag to turn the block in any direction, with momentum. Close to a straight view it clicks into place and the labels appear. The switch does the same turn, and the blocks part a little on the way. Press a block to finish that job: it turns pale on every side, and the number of jobs left goes down.

## Accessibility and fallbacks

The headline is a real h1. The views are radio buttons, and each block is a button that says its job, person and days and whether it is finished. With reduced motion the view changes at once. Without scripting the block stands still at an angle.

## Content

Headline: "One plan, three sides." Sentence: "Who, what and when are the same plan." Button: "Plan your week". People: Ines, Omar, Kit. Projects: Website, Shop, Party. Nine jobs of one or two days. Say that it is a sample plan.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Unbounded comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `swk` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Each of the three straight views is a full rectangle without holes.
- No two jobs hide each other in a straight view.
- A finished job is finished in all views.
- Text on the blocks is never mirrored or upside down in a straight view.
- The headline, sentence and button are visible at 1280 by 800.
