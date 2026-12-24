# Ten for Two

Build a referral section for Larder, a fictional grocery box. The offer is simple: ten dollars for a friend and ten for you. Typing the friend's first name puts it straight into the headline, and the invitation is written for you, ready to copy.

## Composition

The headline takes the top half in two giant lines, one for the friend and one for you, sized by the length of the name so that it always fits. Below, two columns: on the left the name field, three tones and the terms in one sentence; on the right the finished message in large type with the copy button under it. A thick line separates the halves. On phones the message follows the form.

## Art direction

Peach field and deep green ink, with a tomato red used only for the friend's name. SUSE at 800 for the headline and 600 for the message, which is set large like a quote. No boxes, no coupon shapes, no confetti. The name is underlined with a thick line so that it reads as a blank that was filled in.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fec89f` bg (page background, fills)
- `#022f18` ink (text, lines, fills)
- `#124c2c` lift (hover)
- `#a71b18` red (text)
- `#fff3e4` pale (fills, text, hover)
- `#022f18` focus (focus ring)

**Type and sizes**

- Largest words ("$10 for Sam.") at 1440px wide: SUSE, 240px, weight 800, line height 0.92, letter spacing -0.06em. At 390px wide: 67.5px.
- Body text: SUSE, 17px, weight 400, line height 1.45, letter spacing 0, in `#022f18`.
- Main button "Copy Sam’s invitation": 60px tall, corners 10px, side padding 28px, 19px at weight 800, `#fff3e4` on `#022f18`. Full width on phones.

## Interaction

The headline updates on every keystroke, with the first letter made a capital and the length kept to 12 characters so that the line never breaks badly. Three tones, "Friendly", "Short" and "Nagging", rewrite the message. The button reads "Copy Sam's invitation" and copies the full text with the link. On devices with a share sheet, a second button opens it.

## Accessibility and fallbacks

The field has a visible label and a hint. The headline is not announced on each key; the button text and the status line carry the result. The tones are radio buttons. If the clipboard is blocked, the message is selected so it can be copied by hand. There is no movement in the section. With scripting off, the headline reads "$10 for a friend."

## Content

Headline: "$10 for Sam. $10 for you." Terms: "You both get $10 off the first box. It lands in your account when theirs is delivered." Three messages in the voice of one person writing to another, each with the code. The code and the amounts are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. SUSE comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `rf` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- An empty field reads "a friend" everywhere.
- The copied text is exactly the text on screen.
- A 12-letter name fits on one line at 320px.
- The tone changes the message and nothing else.
- The share button appears only where sharing works.
