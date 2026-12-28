# Sign-up Form

Build a sign-up hero for Portico, a fictional tool that gives small studios a private page for each client. The whole trial form is in the hero. As visitors type the name of their studio and choose a colour, the portal beside the form becomes theirs, so they have started using the product before they press the button.

## Composition

A slim top row holds the brand and a log in link. Below it, two columns: the headline, one sentence and the form on the left, up to 500px wide, and the portal preview on the right. The preview is one white sheet that runs off the right and bottom edges of the screen, so only its top left corner is round. Its upper part is a block of the chosen colour with the studio name set very large and the address above it. Three rows of shared work follow. On phones the coloured block with the name stands as a low strip above the fields and stays in view while they are filled in, and the shared work follows after the button.

## Art direction

A clear sky blue field, near-black red ink and a deep oxblood for the main button. The colour choices are oxblood, forest, cobalt and graphite. Set everything in Schibsted Grotesk, 700 for the headline and the studio name with tight spacing. Fields are white with a 2px ink edge and 10px corners. No shadows and no drawn browser window.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#9fdafa` bg (page background, fills)
- `#331415` ink (text, lines, focus ring)
- `#503534` soft (text)
- `#fbfeff` white (fills, text)
- `#d3dce1` line (lines)
- `#860f23` red (lines, text, fills)
- `#620817` red deep (hover)
- `#155834` green
- `#1649ae` blue
- `#2f3339` grey
- `#331415` focus (focus ring)

**Type and sizes**

- Largest words ("Juniper Studio") at 1440px wide: Schibsted Grotesk, 90.2px, weight 700, line height 0.92, letter spacing -0.05em. At 390px wide: 44px.
- Body text: Schibsted Grotesk, 19px, weight 400, line height 1.45, letter spacing 0, in `#503534`.
- Main button "Start my free trial": 56px tall, corners 10px, side padding 28px, 18px at weight 700, `#fbfeff` on `#860f23`. Full width on phones.

## Interaction

Typing the studio name updates the large name and the address, which is the name in lower case with hyphens. An empty name shows "Your studio". Choosing a colour repaints the block with a short crossfade. Sending the form checks the name and the email, puts the first mistake beside its field and moves focus there. A good form answers in the page and says that nothing was sent.

## Accessibility and fallbacks

Every field has a visible label. Colours are native radio buttons with spoken names, so arrow keys work. Errors are tied to their fields with `aria-describedby` and `aria-invalid`. The result uses a status region. White text on all four colours reaches 4.5:1. Reduced motion removes the crossfade. With scripting off, the form and a sample portal are both in the page.

## Content

Headline: "One front door for every client." Sentence: "Name your portal and see it take shape before you sign up." Button: "Start my free trial". Three believable rows of shared work, labelled as a sample. To use your own words, type over the heading, the labels, the address and the three rows in the HTML. The first name and colour come from the form itself. The block can show anything a customer names first: a portal, a shop, a team or a pet. No photo is needed, but one fits well behind the name.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Schibsted Grotesk comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `su` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The studio name changes as each letter is typed.
- On a phone the name and colour can be seen changing while the fields are filled in.
- A 28 letter name never leaves its block.
- The address contains only lower case letters, numbers and hyphens.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- A wrong email address gets a clear message and focus.
- At 1920px the sheet still reaches the right edge of the screen.
