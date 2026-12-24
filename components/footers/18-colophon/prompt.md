# Colophon footer

Build a footer for The Long Room, a fictional independent print magazine, set like the colophon page of the printed issue: the name over a double rule, then tidy ruled columns for the editors, the typefaces, the paper and printer, and the subscription and back-issue links. Hovering, focusing or tapping a typeface name sets a large specimen of that face ("Aa" and a short pangram) in a panel beside the columns. Calm, exact, a little proud of its type.

## Composition

- Root `<footer class="co">` on a cool off-white band with a hairline above; inner container capped at 1360px and centred, side padding 24px, 40px from 640px, 48px from 1024px.
- Masthead: "The Long Room" large on the left; an italic one-line description and the issue line on the right at desktop; a 3px double rule underneath.
- Desktop (1024px and up): a 12-column grid with no gap and 1px hairline dividers. Editors in columns 1 to 3 and Typefaces in 4 to 6 on row one; Paper and print in 1 to 3 and Reading in 4 to 6 on row two; the specimen spans 7 to 12 over both rows with a hairline on its left.
- Tablet (640 to 1023px): two columns with grid areas: editors and typefaces, then the specimen full width, then print and reading.
- Mobile: one column in reading order, blocks divided by hairlines.
- Legal row: copyright and Privacy in small type.

## Art direction

- Tokens: `--co-paper` oklch(95.5% 0.007 240), `--co-page` oklch(98.5% 0.003 240), `--co-wash` oklch(91.5% 0.008 240) for the selected face, `--co-ink` oklch(21% 0.01 60) warm black, `--co-ink-2` oklch(40% 0.01 60), `--co-rule` oklch(76% 0.006 240). No accent colour, and no terracotta.
- Type: EB Garamond for the colophon at 18px and the name at 44 to 88px, weight 500; Karla for block heads (15px, sentence case), roles and small text. The four specimen faces are tokens: `--co-face-garamond`, `--co-face-karla`, `--co-face-dmserif`, `--co-face-mono`.
- Each typeface button shows its name set in that face (20px) with its role below in Karla 14px.
- Specimen: "Aa" at 112 to 208px, "Sphinx of black quartz, judge my vow." at 24 to 34px (max 22ch), and a Karla caption naming the face and its job.
- 1px hairlines, one 3px double rule, no shadows, no radii.

## Interaction

- Idle: EB Garamond selected (`aria-pressed="true"`, pale wash, underlined name), and the specimen shows it.
- Mouse hover (`pointerenter` with `pointerType === 'mouse'`), keyboard focus, or a tap or click selects a face; the selection stays after the pointer leaves.
- Swap: the specimen fades out over 120ms, changes face, fades in over 240ms with `cubic-bezier(0.22, 1, 0.36, 1)`. Only opacity animates.
- Hover gives a wash or darker underline (160ms).

## Accessibility and fallbacks

- One `<footer>`; reading and legal links in labelled `<nav>`s; each block a `<section>` labelled by its heading; editors and print details in `<dl>`.
- Typeface controls are `<button>`s with `aria-pressed` and `aria-controls` on the specimen; the caption is `aria-live="polite"`, so the new face is announced. The "Aa" is `aria-hidden`.
- Instant 2px focus outlines; controls at least 44px tall.
- Reduced motion: the specimen swaps without the fade.
- Without JavaScript the colophon is complete and the specimen shows EB Garamond.
- Contrast: body text above 14:1, secondary ink above 8:1.

## Content

- Masthead: four fictional editors with their roles. Typefaces: EB Garamond (text), Karla (captions), DM Serif Display (headlines), Space Mono (listings).
- Paper and print: 300gsm uncoated cover, 90gsm recycled text, printer Harrow & Lind, Leeds (fictional).
- Reading: Subscribe, Back issues, Stockists, Write to the editors, and "Four issues a year, posted from Leeds." Replace everything with your publication's real colophon.

## Dependencies

- Google Fonts: EB Garamond, Karla, DM Serif Display, Space Mono.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.co` CSS and the script.
- React or Next.js: keep the selected face in state; map `{ id, name, role, token }` to buttons and to the specimen's `font-family`; load the faces with `next/font/google` as CSS variables; fade with a short timeout or a keyed transition.
- Vue: the same array, a `ref` for the face, `:aria-pressed` and a `<Transition>`.
- Reuse faces your site already loads; map `--co-ink`, `--co-paper` and `--co-rule` onto your tokens; keep the `co-` prefix.

## Acceptance checks

- At 1440px the specimen spans both rows beside four ruled blocks.
- At 768px the blocks pair up around a full-width specimen; at 390px everything reads in one column.
- Hovering, tabbing to or tapping each typeface sets the specimen in that face and announces it.
- Only one typeface is pressed at a time.
- With reduced motion the specimen swaps instantly.
- With JavaScript off, all text and links are visible.
