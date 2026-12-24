# Mast Wordmark footer

Build a site footer for Halden, a fictional architecture studio, where the last thing on the page is the studio's name set as a giant wordmark spanning the full container width, cropped by the footer's bottom edge at its baseline. Above it sit one row of links (Work, Studio, Journal, Contact), the address and an email link. Hovering or focusing a link smoothly changes the wordmark's variable weight and width, each link owning its own setting. Calm and precise: graphite on pale warm-grey paper, typography doing all the work.

## Composition

- Root `<footer class="mw">`, full-bleed paper. `.mw-inner` is capped at 1360px and centred; side padding 24px, 40px from 640px, 48px from 1024px. At 1920px the gutters grow, not the measure.
- Desktop (1024px and up): 12 columns (`minmax(0, 1fr)`, 32px gap). Row one: a one-sentence studio line in columns 1 to 5; the links in 7 to 12, bottom-aligned and spread with `space-between`. Row two, after a hairline: address (1 to 3), email (4 to 6), copyright (7 to 9), and a readout of the mast's setting (10 to 12, right-aligned).
- Tablet (640 to 1023px): the line, then the four links in one row, then the meta row in two columns.
- Mobile: everything stacks; links form a 2 by 2 grid of 48px targets.
- The mast (`.mw-mast`) is the footer's last child with no bottom padding, clipped only at the bottom with `clip-path: inset(-100% 0 0 0)`.

## Art direction

- Tokens: `--mw-page` oklch(97.5% 0.004 85), `--mw-paper` oklch(91.5% 0.008 80), `--mw-ink` oklch(25% 0.006 70) graphite, `--mw-ink-2` oklch(40% 0.007 70), `--mw-rule` oklch(76% 0.008 80). No accent.
- One family: Bricolage Grotesque, variable on `opsz` 12 to 96, `wdth` 75 to 100, `wght` 200 to 800.
- Studio line 22 to 32px, weight 400, max 30ch. Links 20 to 26px, weight 500. Meta 16px, small text 14px.
- Wordmark at rest: weight 800, width 100, optical size 96, letter-spacing -0.035em, fitted to the container. Trim the box with `text-box: trim-both cap alphabetic` (line-height fallback) and nudge it down 0.035em so the baseline sits on the edge.
- One 1px hairline above the meta row. No shadows or texture.

## Interaction

- Hover or `:focus-visible` on a link sets the mast through CSS `:has()`: Work 800/75, Studio 250/100, Journal 200/75, Contact 560/86, email 420/75 (weight/width). Only `font-variation-settings` on the single wordmark changes, over 700ms `cubic-bezier(0.22, 1, 0.36, 1)`; leaving returns to rest the same way.
- Links show a 2px underline on hover and darker ink on `:active`.
- The readout ("Mast at weight 800, width 100") follows each link's `data-wght` and `data-wdth`.
- The script fits the wordmark by measuring a hidden clone at the rest setting after `document.fonts.ready` and on `ResizeObserver`. Without it, `font-size: 27cqi` comes close.

## Accessibility and fallbacks

- One `<footer>`; links in `<nav aria-label="Footer">`; the address in `<address>`.
- The wordmark and readout are `aria-hidden="true"`; the studio name is already in the copyright line.
- Instant 2px graphite `:focus-visible` outline, 4px offset. Targets at least 44px tall.
- Reduced motion removes the transition; the mast jumps to each setting.
- Without JavaScript the `:has()` effect still runs; only the readout and exact fitting need the script.
- Contrast: graphite on paper above 11:1, secondary ink above 7:1.

## Content

- Line: "Houses, schools and small public rooms, drawn in Aarhus since 2009."
- Links: Work, Studio, Journal, Contact (placeholder targets).
- Mejlgade 41, second floor, 8000 Aarhus C, Denmark; studio@halden.example; © 2026 Halden Arkitekter.
- Replace the name, copy and targets, and tune the axis settings to your own word.

## Dependencies

- Google Fonts: Bricolage Grotesque (opsz, wdth, wght).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.mw` CSS and the script; keep the tokens on `:root` or move them onto `.mw`.
- React or Next.js: a `MastFooter` component; load the font with `next/font/google` including `wdth` and `opsz`; run the fit in `useEffect` with a `ResizeObserver` and disconnect on unmount; keep the `:has()` rules in a CSS module.
- Vue: the same in a single-file component, fitting in `onMounted`.
- Map `--mw-ink`, `--mw-paper` and `--mw-rule` onto your tokens; keep axis numbers local and every selector prefixed with `.mw`.

## Acceptance checks

- At 390, 768 and 1440px the wordmark fills the container with no horizontal scroll.
- The letters sit on the footer's bottom edge, cropped at the baseline.
- Each link produces a visibly different weight and width, and the readout matches.
- Tabbing to each link gives the same change with an instant focus ring.
- With reduced motion the mast changes without animating.
- With JavaScript off, links and address show and the hover effect still works.
- Only `font-variation-settings` animates.
