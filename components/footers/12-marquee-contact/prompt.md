# Marquee Contact footer

Build a contact footer for Brightside, a fictional small creative studio, where the email address is the whole show. A thick electric-orange band, tilted two degrees, scrolls the address across the footer at poster size. The band is one big button: press it and the address is on your clipboard. Above it the same address stands as a plain link; below it sit a pause switch, the links, the street address and the copyright. Loud, friendly, and easy to stop.

## Composition

- A charcoal field across the page; text rows in a centred container capped at 1280px.
- Order at every width: the heading and the mail link; the band, full bleed, a little wider than the page so its tilted ends always run off both edges; the pause switch and the status line; a base row above a hairline.
- From 768px the base row is a grid: name and links, then address and copyright. On phones it stacks.

## Art direction

- Charcoal, off-white text and one electric orange, darker while pressed, with near-black type on it.
- Unbounded throughout: 800 for the band, 500 for the heading, 15px for the small text.
- The sign between two addresses is an eight-point star in the colour of the type. No logos, no emoji.
- The band is turned by -2 degrees; the “Copied” label turns back so it reads level.

## Interaction

- The script reads the address from the mail link and repeats it until one group is wider than the screen, then doubles the group for a seamless loop. The speed is constant (80 pixels a second), so a short and a long address move alike.
- The band stops on hover, on focus, and while “Pause motion” is ticked; that switch is pure CSS.
- Press: the address is copied, a “Copied” label appears over the band for 1.8 seconds and the status line says so. If copying is blocked, both point to the link above.

## Accessibility and fallbacks

- A real `<button>` with the hidden name “Copy our email address” lies over the whole band; the moving text under it is `aria-hidden`, so the address is not read twice. The status line is `role="status"`.
- Motion can always be paused. Focus shows an inset outline on the band and instant outlines elsewhere; targets are at least 44px tall.
- Reduced motion: no scrolling; the address stands still, sized to fit.
- Without JavaScript the band does not show; the heading, the mail link, the links and the address do.

## Content

- Your own words: change the address once, in the mail link; the band follows. Then type over the heading, the name, the links and the street address. A short phrase works in the link too, but the band copies exactly what it says. There is no photo; swap the star in the `<template>` for your own small sign.
- Names, addresses and link targets are samples.

## Dependencies

Google Fonts: Unbounded (400, 500, 700, 800). No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS and the script; delete the sample page.
- React or Next.js: a client component that renders both groups from one `address` prop; clear the timer on unmount. Keep the pause switch a real checkbox.
- Vue: the same with `ref()` and `onBeforeUnmount`.
- Map the orange to your loudest brand colour and keep 4.5:1 for the type on it.

## Acceptance checks

- The band scrolls with no jump at the loop, for a short and for a long address.
- Hover, focus or “Pause motion” stops it.
- Pressing the band copies the address written in the link.
- With reduced motion one still address is fully visible.
- With JavaScript off the mail link works and no empty band shows.
