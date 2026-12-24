# Product Split

Build a split hero for Duebird, a fictional tool that writes payment reminders for small studios. The left half makes the promise and takes an email address. The right half is a small working piece of the product, so visitors see what it does before they sign up.

## Composition

Two equal halves that fill the screen, white on the left and deep green on the right, with a hard edge between them. On the left: the brand and a log in link, then a three-line headline, one sentence, and an email field with a button on the same line. On the right: a list of three late invoices with a total above it, then a white panel with a three-way tone choice, the email it writes and a button to schedule it. Keep the words within a 720px column that meets the middle of the page. On phones the white half comes first and the green half follows at full width.

## Art direction

White, a very dark green for text and the main button, a rich green field, and one lime used only for the chosen invoice and the schedule button. Set everything in Hanken Grotesk with a tight 700 weight headline. Corners are 12 to 16px. There are no pictures, shadows or gradients.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fcfefd` white (page background, fills, text)
- `#0d1f16` ink (text, focus ring, fills)
- `#4a5a50` muted (text)
- `#d1dad5` line (fills)
- `#6e7f75` field line (lines)
- `#075030` green (hover, fills, focus ring)
- `#033b22` green deep (fills)
- `#3d7757` green line (lines)
- `#ecf9ee` on green (text)
- `#c0ddc5` on green muted (text)
- `#c9f14c` lime (focus ring, text, fills)
- `#b6dd30` lime deep (hover)
- `#af2d18` late (lines, shadow, text)

**Type and sizes**

- Largest words ("Get paid without chasing.") at 1440px wide: Hanken Grotesk, 91.2px, weight 700, line height 0.96, letter spacing -0.045em. At 390px wide: 48px.
- Body text: Hanken Grotesk, 20px, weight 400, line height 1.4, letter spacing 0, in `#4a5a50`.
- Main button "Start free": 56px tall, corners 12px, side padding 24px, 17px at weight 600, `#fcfefd` on `#0d1f16`. Full width on phones.

## Interaction

Choosing an invoice changes the name, amount, days late and invoice number in the email. Choosing Kind, Clear or Firm changes the wording. The total is worked out from the list. The email form checks the address and answers in the page. The schedule button confirms what will be sent.

## Accessibility and fallbacks

Invoices and tones are native radio buttons, so arrow keys work without extra code. The field has a visible label, and errors are tied to it. Text reaches 4.5:1 on both halves. Focus is a 3px outline that suits each side. With scripting off, the first invoice and its kind email are already in the page.

## Content

Headline: "Get paid without chasing." Sentence: "Duebird writes the awkward reminder, so you can get back to work." Use three invented customers, and say quietly that the invoices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file, with Hanken Grotesk from Google Fonts. No libraries, images or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real sign-up or booking flow. In React, keep the sample data in state and let the markup follow it, and remove observers and listeners on unmount.

## Acceptance checks

- The headline, sentence and email form are visible at 1280 by 800 without scrolling.
- All nine combinations of invoice and tone read naturally.
- The total always equals the sum of the list.
- A wrong email address gets a clear message beside the field.
- At 1920px the colour still fills each half while the text stays in its column.
