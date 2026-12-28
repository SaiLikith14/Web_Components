# QR Handoff

Build a call to action for Pocket Choir, a fictional app that teaches people to sing in harmony. On a computer the visitor needs the app on another device, so the section is mostly a QR code. It is drawn by the page itself, and it changes with the voice the visitor picks, so the app opens on the right part.

## Composition

Two halves on desktop. On the left are the headline, one sentence, four voices to choose from and the copy button. On the right, a square code fills the height of the section with a clear border around it. Under it stand one line that says to point a phone at it, and the link it holds. On phones there is no code, because nobody can scan their own screen: the section is the headline, the voices and a direct button to the app.

## Art direction

Light periwinkle field, deep ink, and a pale square behind the code. The chosen voice is filled with ink. Parkinsans at 700 for the headline and 500 for the controls. The modules of the code are plain squares in one path; never round them, tint them or put a logo in the middle, because it has to scan.

## Interaction

The voices are Soprano, Alto, Tenor and Bass. Choosing one changes the link, redraws the code and wipes it in from top to bottom in 420ms. The page contains a small QR encoder: byte mode, versions 1 to 5, error correction level L, with all eight masks scored by the standard rules. "Copy the link" copies the same address and says so.

## Accessibility and fallbacks

The voices are radio buttons. The code is an image with a label that says where it leads, and the link is also there as text, so nobody depends on a camera. The result of copying is announced. If copying is blocked, the link is selected instead. With reduced motion the code changes at once. With scripting off, the link remains.

## Content

Headline: "Learn your part by ear." Line: "Pocket Choir plays the other three parts. It listens and tells you when you drift." Under the code: "Point your phone at the code." Link: `https://pocketchoir.example/alto`. Phone button: "Open the app". The app is invented, so the link leads nowhere real. To use your own, type over the words and put a full link in the `value` of each choice, up to 106 characters; the code, the button and the text under it all follow. With one link only, delete the choices and write the link in `data-link`. It fits a menu, a ticket, a museum guide or a loyalty card.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Parkinsans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `qr` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The code decodes to exactly the link written under it, for all four voices.
- There are at least four modules of clear space around the code.
- Phones show the direct button and no code.
- With the choices deleted, the code holds the link written in the page.
- Copying gives the link for the chosen voice.
- The code stays dark on light in every theme.
