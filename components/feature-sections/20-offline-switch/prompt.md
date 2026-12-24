# Offline Switch

Build a feature section for Treebook, a fictional app for people who survey trees in the woods. It has one feature worth showing: it works without a signal. Visitors turn the signal off themselves, keep working, turn it back on, and see that nothing was lost.

## Composition

Two columns. The left one, half the width, holds the headline, a giant switch and one sentence about what is happening. The right one holds the list of records on the same field, with a button to add a tree above it. On phones the switch comes right after the headline, then the button and the list.

## Art direction

With a signal the field is a fresh apple green; without one it is a flat pale grey. Type is near-black throughout. Signika, a sign-lettering face, at 700 for the headline. The switch is 240px wide with a black knob. Records are plain lines with a rule between them. No cloud icons, spinners or badges.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#93d94c` bg (page background, fills)
- `#d0d1cf` off (fills, text)
- `#0d1409` ink (text, lines, fills)
- `#747e6c` line (lines)
- `#2f3929` over (hover)
- `#0d1409` focus (focus ring)

**Type and sizes**

- Largest words ("No signal? Keep counting.") at 1440px wide: Signika, 91.7px, weight 700, line height 0.9, letter spacing -0.05em. At 390px wide: 62.4px.
- Main button "Add a tree": 56px tall, corners 8px, side padding 28px, 19px at weight 500, `#d0d1cf` on `#0d1409`.

## Interaction

Records added with a signal are sent at once. Without one they are kept and marked "Not sent yet". When the signal comes back they are sent one after another, 450ms apart, and the sentence counts them. The signal can be lost again halfway, and the rest wait. The list holds the latest seven.

## Accessibility and fallbacks

The switch is a native checkbox with the switch role and a visible label. The state of each record is written in words, never only a colour. The sentence is a polite live region and gives a total, not every record. Reduced motion changes the colour at once. With scripting off, a finished list is shown.

## Content

Headline: "No signal? Keep counting." Eight sample trees with a species, a girth and a place in the wood, added in turn. The sentence is worked out from the list.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Signika comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `of` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- No record is ever lost, whatever order the buttons are pressed in.
- Records are sent in the order they were added.
- The number waiting always equals the lines marked as waiting.
- Turning the signal off while sending stops the sending.
- The state is clear in black and white.
