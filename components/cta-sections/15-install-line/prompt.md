# Copy Line

Build a call to action whose button is the thing people need to copy. The sample is Tarn, a fictional shop for cold water swimmers, and the thing is a discount code. It fills the section and copies itself when pressed. The same section works for a gift code, a wifi password, an address, or a command for a developer tool.

## Composition

The headline and one sentence are at the top left, with the choice of code at the top right. The code takes the middle, as large as it fits: one line when it is short, two or three lines broken at its spaces when it is long. A bar along the bottom says what the code gives you on the left and leads to the shop on the right. On phones the choices sit under the headline and the shop button is full width.

## Art direction

Very dark pine and one sharp lime. Reddit Mono everywhere, at 700 for the code, 500 for the headline and 400 for the rest. The whole code area turns lime with dark text when hovered or copied. No coupon shape, no dashed border, no scissors, no glow.

## Interaction

Choosing an option swaps the code and the line that explains it. Pressing the code copies it, turns the area lime, says "Copied. Paste it at the checkout." and fills the shop button, because that is the next step. After a few seconds it goes back. The size of the code is measured, so it never breaks in the middle of a word and never leaves the screen.

## Accessibility and fallbacks

The code is a real button named "Copy FIRSTDIP". The choices are radio buttons, so arrow keys work. The result is announced. If the clipboard is blocked, the code is selected instead. Both colour pairs are above 7:1. The colour change is instant under reduced motion. With scripting off, the first code shows at a safe size.

## Content

Headline: "Copy your code. Pay less." Line: "Tarn makes warm kit for cold lakes. Paste the code at the checkout." Choices: "First order" gives FIRSTDIP, "Clubs" gives COLDCLUB, "Gifts" gives WARMGIFT. To use your own, change the `value` and `data-note` of each choice in the HTML; the script reads them. Delete the choices if you have one code, and type it in the button. For an install command, use values such as `brew install tarn` and name the choices Mac, Windows and Linux. The shop, the codes and the discounts are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Reddit Mono comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `in` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The copied text is exactly the code shown, on one line.
- A code of 4 to 40 characters fits at 320px and at 1920px.
- The section works with the choices deleted.
- The copied state clears itself.
- What the code gives is visible before any press.
- The shop button is visible at 1280 by 800.
