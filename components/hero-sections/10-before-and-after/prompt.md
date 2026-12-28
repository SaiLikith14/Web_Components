# Before and After

Build a hero for Plainly, a fictional writing tool that shortens emails. The screen is split into a wordy draft and the version Plainly returns. A divide between them can be dragged. The more the white side opens, the harder the message is cut, from a light trim to one line, and the larger it is set. The headline runs across both.

## Composition

Two colour fields fill the screen from top to bottom and meet at the divide, which starts at 54%. A slim top row and one very large headline lie across both fields. Under the headline, each side has a word count and its text. The bottom row has the button and the sentence on the left, and the three lengths on the right. A round handle sits on the divide at the height of the text. On phones there is no divide: the headline and button come first, then the draft on green, then the short version on white with the three lengths under it.

## Art direction

Pistachio green for the draft and plain white for the result, with one near-black green ink for all text on both. Set everything in Bricolage Grotesque, 700 for the headline and 400 for the draft. The result is set at 500, because it has less to say and can say it larger. The handle is a solid ink circle. No red crossings out, no shadows.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fdfefb` bg (page background, fills, text)
- `#101f0d` ink (text, fills, hover)
- `#badd77` green (fills)
- `#2d4127` soft (text, hover)
- `#101f0d` focus (focus ring)

**Type and sizes**

- Largest words ("Say it in fewer words.") at 1440px wide: Bricolage Grotesque, 132.8px, weight 700, line height 0.92, letter spacing -0.06em. At 390px wide: 66.3px.
- Body text: Bricolage Grotesque, 29.6px, weight 400, line height 1.38, letter spacing -0.015em, in `#101f0d`.
- Main button "Shorten an email": 56px tall, corners 28px, side padding 28px, 18px at weight 500, `#fdfefb` on `#101f0d`. Full width on phones.

## Interaction

The divide follows the pointer exactly and stops at 28% and 72%. Set each side as a size container and give its text a size in container units, so it grows and shrinks with its side and never clips. Arrow keys move the divide by 4%, Home and End go to its limits. Above 62% the short side shows the light trim, below 45% the shortest version, and the short version between them. Pressing a length slides the divide to its place in a quarter of a second. The word counts are worked out from the texts.

## Accessibility and fallbacks

The handle is a slider with a spoken value such as "Short, 15 words". The three lengths are native radio buttons, so dragging is never needed. Word counts are real text. With reduced motion the divide jumps to its place. With scripting off, the draft and the short version are shown side by side without the controls.

## Content

Headline: "Say it in fewer words." Sentence: "Paste a long email and get back the one you meant." Button: "Shorten an email". One believable draft about a late delivery, and three shorter versions of it. Every version must keep the facts that matter. To use your own words, type over the heading, the draft and the three versions in the HTML; anything with a long and a short form works, such as a contract and its summary, or a text and its translation. For a before and after in pictures, put a photo in each half in place of its text. The section itself has no photo.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bricolage Grotesque comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ba` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Neither text is ever cut off between the limits of the divide.
- The word counts match the visible texts.
- Opening the white side gives fewer and larger words, and they fill its height.
- Every version keeps the number and the days of the draft.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- The handle works with a finger without scrolling the page.
