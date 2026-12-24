# Loud Type

Build a type-only hero for Bellow, a fictional studio for names, logos and packaging. The headline is the picture: four words on three lines that fill the screen from edge to edge at every size, and react when the visitor moves over them.

## Composition

One full screen in three rows. A slim top row has the brand and one link. The headline takes all the space that is left, and each of its lines is exactly as wide as the page margins allow. The bottom row holds one short sentence, a range labelled Volume, and the main button. On phones the lines keep their full width at a smaller height, and the sentence, button and range stack below them.

## Art direction

Two colours only: a hot orange field and near-black ink. Set everything in Anybody, a variable font with a width axis, at weight 900 for the headline. No pictures, lines, corners or shadows. The button is a plain ink block with orange text.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fe630b` field (page background, fills, text)
- `#170c09` ink (text, focus ring, fills)

**Type and sizes**

- Largest words ("Bellow") at 1440px wide: Anybody, 24px, weight 900, line height 1.35, letter spacing -0.02em. At 390px wide: 24px.
- Body text: Anybody, 18px, weight 500, line height 1.35, letter spacing 0, in `#170c09`.
- Main button "Start a project": 64px tall, corners 0px, side padding 32px, 20px at weight 700, `#fe630b` on `#170c09`. Full width on phones.

## Interaction

Measure the width of each letter at five points on the width axis, then solve for the one width that makes a line fill its row. Under the pointer, nearby letters grow wider and the others give up the same space, so both edges never move. The Volume range changes the weight from thin to black and refits the lines at once. Ease the letters toward their goal, and stop the animation loop when they arrive.

## Accessibility and fallbacks

The real headline is an `h1` with a plain sentence as its label, and the single letters are hidden from screen readers. The range gives keyboards and touch screens the same control over the type. Reduced motion turns off the pointer effect. With scripting off, the headline is simply large text that wraps. Wait for the font to load before measuring it.

## Content

Headline: "We make brands loud." Sentence: "Bellow is a small studio for names, logos and packaging." Button: "Start a project". Link: "See the work".

## Dependencies

Plain HTML, CSS and JavaScript in one file, with Anybody from Google Fonts. No libraries, images or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real sign-up or booking flow. In React, keep the sample data in state and let the markup follow it, and remove observers and listeners on unmount.

## Acceptance checks

- All three lines touch both margins from 320px to 1920px.
- The edges stay still while letters swell.
- The button is visible at 1280 by 800 without scrolling.
- The lightest weight still fills each line.
- Hidden measuring text never makes the page wider.
