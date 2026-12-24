# Three Views

Build a product hero for Slatework, a fictional planning tool. Under a centred headline sits one small plan of seven tasks. Switching between Board, Timeline and List sends the same seven tasks to new places, which shows at a glance that it is all one plan.

## Composition

One centred column capped at 1160px. A slim top row, a headline on one line, and one sentence. Then a control row: tasks done on the left, the three-way view switch in the middle, the main button on the right. The plan fills the rest of the screen with no frame around it. Board has three columns, Timeline has five days with a bar per task, and List has one row per task. On phones the button comes right after the sentence, and the board stacks its three groups.

## Art direction

A charcoal field and off-white text. Colour belongs to the tasks only: grey for to do, rust for doing, deep green for done. Set everything in Onest with a tight 600 weight headline. Tasks have 10px corners and no borders. Do not draw a fake app window around the plan.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#1b1d21` field (page background, fills)
- `#2d3035` raise (fills)
- `#3f4349` line (hover, fills)
- `#f7f8fa` white (text, focus ring, fills)
- `#b3b8bf` muted (text, hover)
- `#484d55` todo (fills)
- `#a33e25` doing (fills)
- `#175740` done (fills)
- `#13161b` ink (text)

**Type and sizes**

- Largest words ("One plan. Three ways to see it.") at 1440px wide: Onest, 75.2px, weight 600, line height 1, letter spacing -0.05em. At 390px wide: 44.9px.
- Body text: Onest, 19px, weight 400, line height 1.4, letter spacing 0, in `#b3b8bf`.
- Main button "Start a plan": 52px tall, corners 14px, side padding 28px, 17px at weight 600, `#13161b` on `#f7f8fa`. Full width on phones.

## Interaction

Work out the place of every task in pixels for the chosen view. On a change, read where each task is now, put it in its new place, and animate the difference with `transform`, with a short delay between tasks. Use `clip-path` when a task gets wider, so its text never stretches. Ticking a task marks it done, moves it on the board and updates the count. Unticking sends it back.

## Accessibility and fallbacks

The view switch is a group of native radio buttons, and each task is a labelled native checkbox. The tasks stay in one list in a fixed order, so screen readers always meet the same plan. The count is a status region. Reduced motion places tasks at once. With scripting off, the plan is a plain list and the switch is hidden.

## Content

Headline: "One plan. Three ways to see it." Sentence: "Tick a task once and every view of the plan keeps up." Seven believable tasks for a website launch from Monday to Friday, with invented first names. Say that it is a sample plan.

## Dependencies

Plain HTML, CSS and JavaScript in one file, with Onest from Google Fonts. No libraries, images or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real sign-up or booking flow. In React, keep the sample data in state and let the markup follow it, and remove observers and listeners on unmount.

## Acceptance checks

- The same seven elements are used in all three views.
- Switching quickly never leaves a task in the wrong place.
- The board still fits when every task is done.
- Task names are readable on short timeline bars at 390px.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
