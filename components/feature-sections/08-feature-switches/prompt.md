# Feature Switches

Build a feature section for Sieve, a fictional email app. Each feature is a real switch, and beside them is a sample inbox with twelve emails. Turning a feature on changes the inbox at once, and one giant number shows how many emails are left to read. The visitor proves the claim without being told it.

## Composition

Two columns. The left one, five parts of twelve, holds the headline, with the count as its first line, and four switch rows underneath. The right one, seven parts, is the inbox on white, running to the top, right and bottom edges. On phones the switches come first and the inbox follows, and the headline stays pinned to the top so the number is always in sight.

## Art direction

Bright sky blue field, ink type, white inbox. Anek Latin, a variable font: extra wide at 800 for the number, normal width for everything else. Rows in the inbox are divided by thin lines, senders in bold. No avatars, icons or coloured labels.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#68cbfb` bg (page background, fills)
- `#06192c` ink (text, lines, fills)
- `#fafcfe` paper (fills)
- `#ccd6dd` line (lines)
- `#4592bd` rule (lines)
- `#455562` dim (text)
- `#06192c` focus (focus ring)

**Type and sizes**

- Largest words ("12") at 1440px wide: Anek Latin, 260.8px, weight 800, width 112%, line height 0.82, letter spacing -0.07em. At 390px wide: 80px.

## Interaction

"Fold newsletters" turns four newsletters into one line. "File receipts" takes three receipts out and leaves a note at the bottom. "People first" moves mail from people to the top. "Quiet robots" removes two automatic notices. Rows slide to their new places in 400ms and rows that leave fade out.

## Accessibility and fallbacks

Every feature is a native checkbox with the switch role and its sentence as the description. The count is status text and is read as a full sentence. The inbox is a list. Reduced motion shows the new inbox at once. With scripting off, the full inbox and the four explanations are shown.

## Content

Headline: the number and "left to read". Twelve sample emails with a sender and a subject, each with a kind: person, newsletter, receipt or robot. The count is worked out from the list.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Anek Latin comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fs` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- All sixteen combinations of switches give the right count.
- With every switch on, only people and one newsletter line are left.
- Turning a switch off brings every email back in its old place.
- Rows never overlap once they have settled.
- The headline is readable as one sentence by a screen reader.
