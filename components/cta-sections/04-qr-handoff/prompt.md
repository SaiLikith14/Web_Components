# QR Handoff

Build a call to action for Pocket Choir, a fictional app that teaches people to sing in harmony. On a computer the visitor needs the app on another device, so the section is mostly a QR code. It is drawn by the page itself, and it changes with the voice the visitor picks, so the app opens on the right part.

## Composition

Two halves on desktop. On the left are the headline, one sentence, four voices to choose from and the copy button. On the right, a square code fills the height of the section with a clear border around it, and the link it holds is written underneath. On touch screens the code moves to the end and a direct button to the app comes first.

## Art direction

Light periwinkle field, deep ink, and a pale square behind the code. The chosen voice is filled with ink. Parkinsans at 700 for the headline and 500 for the controls. The modules of the code are plain squares in one path; never round them, tint them or put a logo in the middle, because it has to scan.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#bbc3f8` bg (page background, fills)
- `#15153a` ink (text, lines, fills)
- `#2f2f6a` lift (hover)
- `#f9faff` paper (hover, text, fills)
- `#15153a` focus (focus ring)

**Type and sizes**

- Largest words ("Point your phone here. Then sing.") at 1440px wide: Parkinsans, 93.8px, weight 700, line height 0.96, letter spacing -0.055em. At 390px wide: 50.7px.
- Body text: Parkinsans, 22px, weight 400, line height 1.35, letter spacing 0, in `#15153a`.
- Main button "Copy the link instead": 60px tall, corners 8px, side padding 28px, 18px at weight 700, `#f9faff` on `#15153a`. Full width on phones.

## Interaction

The voices are Soprano, Alto, Tenor and Bass. Choosing one changes the link, redraws the code and wipes it in from top to bottom in 420ms. The page contains a small QR encoder: byte mode, versions 1 to 5, error correction level L, with all eight masks scored by the standard rules. "Copy the link" copies the same address and says so.

## Accessibility and fallbacks

The voices are radio buttons. The code is an image with a label that says where it leads, and the link is also there as text, so nobody depends on a camera. The result of copying is announced. If copying is blocked, the link is selected instead. With reduced motion the code changes at once. With scripting off, the link remains.

## Content

Headline: "Point your phone here. Then sing." Line: "Pocket Choir listens and tells you when you drift." Link: `https://pocketchoir.example/alto`. Phone button: "Open the app". The app is invented, so the link leads nowhere real.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Parkinsans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `qr` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The code decodes to exactly the link written under it, for all four voices.
- There are at least four modules of clear space around the code.
- Touch screens show the direct button before the code.
- Copying gives the link for the chosen voice.
- The code stays dark on light in every theme.
