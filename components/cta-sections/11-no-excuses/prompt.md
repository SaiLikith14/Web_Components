# No Excuses

Build a call to action for Slow Miles, a fictional running club for slow runners. The section says the visitor's excuses out loud, as big as the page, and lets them strike each one out. Every excuse gets a short, kind reply.

## Composition

The headline and one sentence share the top row at a modest size. Four excuses fill the middle, one per line, in type so large that the longest nearly touches the right edge. The reply to a struck excuse appears at the right end of its own line. The button sits at the bottom left with the place and time beside it. On phones the reply drops under its excuse.

## Art direction

Bright yellow, black and one red. Antonio at 700 for the excuses, 600 for the headline and 400 for replies. The strike is a thick red bar with slightly uneven ends, a little tilted, drawn across the full words. Struck excuses fade to a darker yellow so the replies come forward. No runners, no shoes, no motion lines.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fcda00` bg (page background, fills, text)
- `#100d04` ink (text, fills)
- `#8a6e00` gone (text)
- `#39331a` lift (hover)
- `#d90c14` red (fills)
- `#100d04` focus (focus ring)

**Type and sizes**

- Largest words ("I am too slow") at 1440px wide: Antonio, 121px, weight 700, line height 1.14, letter spacing -0.045em. At 390px wide: 47.6px.
- Body text: Antonio, 20px, weight 400, line height 1.45, letter spacing 0, in `#100d04`.
- Main button "Come on Tuesday": 68px tall, corners 0px, side padding 32px, 24px at weight 600, `#fcda00` on `#100d04`. Full width on phones.

## Interaction

Each excuse is a toggle. Pressing it draws the strike from left to right in 260ms and shows the reply. Pressing again brings the excuse back. The button counts along: "Come with 3 excuses", then "Come with one excuse", and finally "No excuses left. Come on Tuesday". The button works in every state, because excuses are welcome too.

## Accessibility and fallbacks

Each excuse is a button with a pressed state, and its reply is linked to it as a description. The replies are real text in the page, hidden until they are needed. The count is announced through the button text and a status line. The strike is not the only sign: the colour and the reply change as well. Reduced motion shows the strike at once. With scripting off, all replies are visible.

## Content

Headline: "What is stopping you?" Excuses: "I am too slow", "It might rain", "I only own old shoes", "I will be the only new one". Replies are one sentence each. Meeting point: the bandstand, Tuesday at 6.30. The club is invented. No body talk, no calories, no shame.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Antonio comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `nx` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- All four excuses can be struck and brought back.
- The button always counts the excuses that are left.
- The strike covers the words at every width, even when an excuse wraps.
- Replies never push the lines around on desktop.
- The button is visible at 1280 by 800.
