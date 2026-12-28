# Three Views

Build a hero for Slatework, a fictional planning tool. It opens as a large, plain chart of the week: a row for each person, a column for each day. That chart is one side of a solid block. Its other sides are the same plan by project, and who does what. It is one set of data, not three drawings, and it suits any plan of people, things and days: shifts, classes, rooms or repairs.

## Composition

The headline runs across the top at full width. Under it, a narrow column on the left holds the sentence, the button and the view switch, and the chart fills the rest of the screen. On phones they stack in the same order, with the chart as wide as the screen.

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

- Largest words ("One plan, three sides.") at 1440px wide: Unbounded, 113.1px, weight 800, line height 1, letter spacing -0.065em. At 390px wide: 45.2px.
- Body text: Unbounded, 18px, weight 500, line height 1.35, letter spacing -0.02em, in `#2f0d3c`.
- Main button "Plan your week": 56px tall, corners 0px, side padding 24px, 17px at weight 700, `#f8f2dc` on `#2f0d3c`. Full width on phones.

## Interaction

The page opens on the chart by person, after one short turn that shows it is solid. Drag to turn the block in any direction, with momentum. Close to a straight view it clicks into place and the names and days appear. The switch does the same turn, and the blocks part a little on the way. Press a block to finish that job: it turns pale on every side, and the number of jobs left goes down.

## Accessibility and fallbacks

The headline is a real h1. The views are radio buttons, and each block is a button that says its job, person, project and days, and whether it is finished. With reduced motion the view changes at once. Without scripting the jobs stand as a list of coloured blocks.

## Content

Headline: "One plan, three sides." Sentence: "See the week by person, by project or by job." Button: "Plan your week". People: Ines, Omar, Kit. Projects: Site, Shop, Party. Nine jobs of one or two days, and a line that says they are samples. To put in your own words, type over the heading: plain text is split into lines and fitted. Each job is one button in the HTML with its name and "person, project, days"; the script reads people, projects and rows from there, and the names of the days from the block. Keep to three people and three projects, and give a project one job a day, or one block hides another. No photo is needed.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Unbounded comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `swk` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The page rests on a flat, readable chart with names on the left and days on top.
- Each of the three straight views is a full rectangle without holes.
- A finished job is finished in all views.
- Text on the blocks is never mirrored or upside down in a straight view.
- The headline never covers a name, a day or a block.
- The headline, sentence and button are visible at 1280 by 800.
