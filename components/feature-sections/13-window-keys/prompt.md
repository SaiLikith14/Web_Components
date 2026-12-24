# Window Keys

Build a feature section for Tack, a fictional window manager for people who work on one small screen. Its four features are four keys. Pressing a key rearranges three working panels, exactly as the app would. It should feel fast, exact and a little like an instrument.

## Composition

Three bands, full width. The top one holds the headline on the left and one sentence on the right. The middle one is the desk: three panels in one of four arrangements. The bottom one is a row of four giant keys, each with its number and its name. On phones the desk is 440px high and the keys form two rows of two.

## Art direction

Light warm grey field, darker grey panels, near-black type and one strong orange for the chosen panel. Sometype Mono for everything, 700 for the headline and the key numbers. Keys are plain near-black rectangles; a pressed one is orange. Panels have a name and a few lines of text, and no window buttons or bars.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#e0deda` bg (page background, fills, text)
- `#110f0d` ink (text, fills)
- `#c6c4bf` pane (fills)
- `#fe7222` hot (fills)
- `#34332f` over (hover)
- `#110f0d` focus (focus ring)

**Type and sizes**

- Largest words ("One key.") at 1440px wide: Sometype Mono, 56px, weight 700, line height 0.98, letter spacing -0.065em. At 390px wide: 40.6px.
- Body text: Sometype Mono, 16px, weight 400, line height 1.5, letter spacing 0, in `#110f0d`.
- Main button "NotesTack, version twoRemember where win": 518px tall, corners 0px, side padding 20px, 16px at weight 400, `#110f0d` on `#fe7222`.

## Interaction

Key 1 puts the panels side by side, 2 makes the chosen one large with the others beside it, 3 stacks them, and 4 shows only the chosen one. Clicking a panel chooses it. Arrow left and right swap the chosen panel with its neighbour. Panels glide to their new places in 220ms.

## Accessibility and fallbacks

Keys and panels are buttons with a pressed state. The keyboard shortcuts only work while the focus is inside the section, so they never take keys from the rest of the page. The arrangement is announced in words. Reduced motion moves the panels at once. With scripting off, the first arrangement and all explanations show.

## Content

Headline: "One key. Everything in its place." Keys: "Side by side", "One big", "Stacked", "Only this". Three sample panels: notes, mail and a timer. The app is fictional.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sometype Mono comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wk` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The number keys work after clicking anywhere in the section.
- The number keys do nothing while the focus is elsewhere.
- The chosen panel stays chosen when the arrangement changes.
- With "Only this", the others are hidden from screen readers too.
- No panel text is cut in half in any arrangement.
