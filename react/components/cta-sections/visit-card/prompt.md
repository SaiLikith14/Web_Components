# Visit Card

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `VisitCard`. It must work with no props at all.

## What it is

A card over a full-screen photo that asks for a visit. The visitor chooses what to see and gets a ready e-mail.

## Layout and style

A misty lake photo fills the section. A cream card in the middle holds a small line, a large serif heading, a menu and a dark green button.

Colours in use: #f6f3ea, #252f27, #ba834e, #f8f5ea, #24392f. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

The button opens the visitor's mail program with the subject and the text already filled in for the chosen option. Nothing is sent by the page.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
