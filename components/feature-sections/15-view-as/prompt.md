# View As

Build a feature section for Cabinet, a fictional app for sharing documents. Its feature is that every line can have its own readers. The section shows one kitchen quote and lets visitors choose who is reading; whatever that person may not see is blacked out on the spot.

## Composition

Two columns. The left one, five parts of twelve, holds the headline and, at the bottom, the four readers as large lines and one sentence about the chosen one. The right one, seven parts, holds the document as a white sheet that runs off the bottom edge of the section. On phones the readers come first, two by two, then the sheet.

## Art direction

A saturated leaf green field, near-black type and a white sheet. STIX Two Text, a serif made for documents, 500 for the headline and 400 for the sheet. The bars are solid near-black, the height of the text. No shadows, lock icons, badges or avatars.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#50c369` bg (page background, fills)
- `#061308` ink (text, fills)
- `#fafdfa` paper (fills)
- `#c5cdc6` line (lines)
- `#338c4a` rule (lines)
- `#061308` focus (focus ring)

**Type and sizes**

- Largest words ("Same page. Different eyes.") at 1440px wide: STIX Two Text, 80.5px, weight 500, line height 1.02, letter spacing -0.045em. At 390px wide: 58.5px.
- Body text: STIX Two Text, 16px, weight 400, line height 1.45, letter spacing 0, in `#061308`.

## Interaction

Choosing a reader covers or uncovers each line in 250ms, the bar growing from the left. The sentence says how many of the nine details that reader can see, counted from the document. Default: you, who sees everything.

## Accessibility and fallbacks

The readers are radio buttons, so arrow keys work. A covered detail is hidden from screen readers and replaced by the word "hidden". The count is status text. Reduced motion covers the lines at once. With scripting off, the full document is shown. In a real product the hidden text must never be sent to the browser at all; this is a demonstration.

## Content

Headline: "Same page. Different eyes." A sample quote for a kitchen with nine details, each marked with the readers who may see it. Readers: "You", "Your client", "Your accountant", "Anyone with the link".

## Dependencies

Plain HTML, CSS and JavaScript in one file. STIX Two Text comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `va` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The count equals the number of uncovered details for all four readers.
- Covered text cannot be read, selected or found by a screen reader.
- The sheet does not change height when the reader changes.
- Arrow keys move between readers.
- The sheet stays readable at 320px.
