# Shortcut Sheet footer

Build the footer of a project-tracking SaaS called Relay that behaves like the app it belongs to. Beside three tidy link groups sit a segmented theme switch (Light, Dark, System) that really re-themes the footer, and a line, "Press ? for keyboard shortcuts", that opens a shortcut sheet in a native `<dialog>`. Calm, neutral and precise, with one teal accent, rewarding keyboard users the way the product does.

## Composition

- Container capped at 1200px and centred. Padding 80px top and 48px sides from 1024px, 64px and 32px on tablets, 48px and 16px on phones.
- Desktop (1024px and up): grid `minmax(0, 5fr) minmax(0, 7fr)`, 64px gap.
  - Left: the Relay mark (two linked nodes, a 28px teal SVG) and wordmark, one line of description, the theme switch under a "Theme" legend, then the shortcut hint.
  - Right: a `<nav>` with three groups, `repeat(3, minmax(0, 1fr))`: Product, Resources, Company.
  - A base row spans both columns above a 1px rule: copyright left; Privacy, Terms, Data processing right.
- Tablet (640px to 1023px): one column; the groups stay three across.
- Mobile: one column; the groups go two across.

## Art direction

- Two token sets on `:root`, mapped onto working tokens (`--ss-bg`, `--ss-surface`, `--ss-text`, `--ss-muted`, `--ss-rule`, `--ss-accent`, `--ss-kbd`, `--ss-shadow`) on `.ss`:
  - Light: bg oklch(98.6% 0.002 210), surface oklch(95% 0.004 210), text oklch(26% 0.012 225), muted oklch(46% 0.012 225), rule oklch(88.5% 0.006 220), teal oklch(50% 0.1 192).
  - Dark: bg oklch(19.5% 0.008 225), surface oklch(24% 0.01 225), text oklch(93% 0.005 220), muted oklch(73% 0.01 220), rule oklch(34% 0.012 225), teal oklch(79% 0.11 185).
  - `--ss-scrim` oklch(18% 0.012 225 / 0.55) behind the dialog.
- Type: IBM Plex Sans 400, 500, 600; IBM Plex Mono 500 only inside `<kbd>`. Body 15px at 1.55, group heads 14px semibold, wordmark 22px semibold.
- Teal appears only on the mark, the checked segment's icon, 2px link-hover underlines and focus rings.
- Segmented control (three equal segments under 480px, sized to content above): a 12px-radius track on the surface with a 1px rule; the checked segment is an 8px-radius pill on the background with a 1px rule and a small shadow.
- `<kbd>`: at least 28px square, 1px border with a 2px bottom edge, 6px radius.

## Interaction

- Theme: three visually hidden radios in flow, each followed by its label. CSS themes the footer with `.ss:has(#ss-theme-dark:checked)` and, inside `@media (prefers-color-scheme: dark)`, `.ss:has(#ss-theme-system:checked)`, so it works without JavaScript. The script only remembers the choice in `localStorage` (inside try/catch). Colour changes are instant.
- Shortcut sheet: clicking the hint, or pressing `?` anywhere except in a text field, calls `showModal()`. The dialog fades in and rises 8px over 200ms; focus lands on Close. Esc, Close or a backdrop click closes it, and focus returns to whatever opened it (the hint when clicked) without scrolling the page.
- On Mac, `Ctrl` keys read `Cmd`.
- Hover: links darken with a teal underline, segments darken, the hint's `<kbd>` border turns teal. Active: segments and Close press 1px down.

## Accessibility and fallbacks

- The switch is a `<fieldset>` with a `<legend>`, so arrow keys move between options and the group is announced as Theme.
- The dialog is labelled by its heading; shortcut groups are `<section>` elements with `<h3>` heads and `<dl>` rows.
- Focus: 2px teal outline, 2px offset, instant. Targets are at least 44px tall.
- Reduced motion: the dialog appears without animation; nothing presses down.
- No JavaScript: the theme switch still works; a `<noscript>` style hides the shortcut hint.
- Text passes 4.5:1 and the teal ring 3:1 in both themes.

## Content

Wordmark, description, link labels, legal entity and every shortcut are placeholders. The dialog says "Sample shortcuts for this demo"; replace the rows with your product's real shortcuts.

## Dependencies

Google Fonts: IBM Plex Sans (400, 500, 600) and IBM Plex Mono (500). No libraries.

## Integrating into an existing codebase

- React or Next.js: if the app has a theme provider, drive it from these radios and move the token mapping to `:root[data-theme]`. Open the dialog through a ref in an effect; register the `?` listener once and remove it on unmount. Share the shortcut data with your real keyboard handler so the sheet never drifts from the product.
- Vue: the same, with `v-model` on the radios.
- Plain HTML: paste as is.
- Map both sets onto your design tokens and keep every selector under `.ss`.

## Acceptance checks

- [ ] Dark and Light re-theme the footer; System follows the OS and updates when it changes.
- [ ] The choice survives a reload.
- [ ] `?` opens the sheet; typing `?` in a text field does not.
- [ ] Esc, Close and a backdrop click all close it, and focus returns to where it was.
- [ ] Arrow keys move between theme options; every control shows an instant teal ring.
- [ ] Both themes pass 4.5:1 for text.
- [ ] With reduced motion, the dialog opens without animation.
- [ ] No horizontal scroll from 320px to 1920px.
