# Course Library

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `CourseLibrary`. It must work with no props at all.

## What it is

A catalogue that visitors can search and filter. Every card opens a short description, and saved courses stay saved on the device.

## Layout and style

A light page with a heavy tight title, a search field and two menus that stay at the top while you scroll, and white cards in four columns: colourful photo, title, teacher, tool and a save button that turns lime.

Colours in use: #faf9f6, #20201f, #3985e2, #ddd, #eee, #dafa4a, #aaa, #fff, #bbb. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

The search looks in title, teacher, topic and tool while you type, and a line says how many were found. Four cards show first, a button loads the rest. A card opens a native dialog. Saving writes to localStorage and still works when that is blocked. Cards rise a little as they enter the screen.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
