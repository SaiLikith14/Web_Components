# Folder Tabs navbar

Build a navbar for Ledgerly, a bookkeeping service, made of manila file-folder tabs. The header sits on a kraft-paper desk: the wordmark and two actions on top, then a row of overlapping folder tabs (Overview, Invoices, Expenses, Payroll, Reports) standing on the edge of a ledger sheet. The selected tab is the same manila as the sheet and joins it seamlessly, as if you pulled that folder forward; the others are a shade darker and tucked behind the paper. Orderly, warm and a little tactile, like a tidy filing drawer.

## Composition

- `<header class="ft">` has a `.ft-wrap` capped at 1200px. The sheet (your page surface, `<main>`) uses the same cap, so the tabs stand exactly on its top edge; kraft shows either side on wide screens.
- Desk row: wordmark left (a ledger-book SVG glyph plus "Ledgerly"); "Sign in" and an ink-blue "Book a call" button right.
- Tab row: `<nav aria-label="Main">` with a flex list. Tabs overlap by 12px (16px from 768px) and stack back to front from left to right (`z-index` 5 to 1); the selected tab's item jumps to the top.
- Mobile and tablet: the row scrolls sideways with `scroll-snap-type: x mandatory` and no visible scrollbar; a tab cut off at the edge hints at more. Desktop: all five fit, inset 24px.

## Art direction

- Desk: `--ft-kraft: oklch(71% 0.065 72)` with two tiled flecks as tiny radial-gradient dots.
- Folders: `--ft-manila: oklch(93% 0.055 93)` for the sheet and the selected tab; `--ft-manila-2: oklch(87% 0.065 89)` and `--ft-manila-3: oklch(83% 0.07 86)` alternate on back tabs; `--ft-edge: oklch(64% 0.07 76)` outlines them.
- Ink: `--ft-ink: oklch(38% 0.17 262)` ballpoint blue for the selected label, headings and the button; `--ft-text: oklch(26% 0.035 60)` elsewhere; `--ft-red: oklch(56% 0.19 25)` for the sheet's double margin rule; faint blue ruled lines every 32px.
- Tab shape: a `::before` with a 12px top radius and `transform: perspective(48px) rotateX(3deg)` from the bottom edge, narrowing the top into a trapezoid while keeping round corners.
- Lexend only: tabs 500 (600 when selected) at 16 to 17px; wordmark 600 at 20 to 24px with -0.02em tracking.

## Interaction

- The script upgrades the links to a real tabs pattern: `role="tablist"`, `role="tab"` with `aria-selected`, `aria-controls` and roving `tabindex`, and `role="tabpanel"` sections.
- Click, Enter or Space selects. Arrow Left and Right move and select (wrapping); Home and End jump to the ends.
- Back tabs rest at `translateY(6px)`, clipped by the row so they look tucked behind the sheet; hover raises one to 3px. The selected tab lifts to 0 over 200ms (`cubic-bezier(0.2, 0.7, 0.2, 1)`).
- On narrow screens the row scrolls just enough to show the selected tab with 16px to spare. A matching URL hash selects its tab on load.

## Accessibility and fallbacks

- Skip link to `#main` first, then the wordmark, Sign in and Book a call, then the tabs.
- Focus-visible draws a 3px ink outline around the tab label, inside the tab, so the clipping row never cuts it. Panels are focusable with their own outline.
- Tabs are at least 52px tall. Ink on manila and text on kraft clear 4.5:1.
- Reduced motion: no lift transition and no smooth scrolling.
- No JavaScript: plain links to anchors, `aria-current="page"` on Overview (styled as selected), all five panels visible. The script swaps `aria-current` for `aria-selected`.

## Content

"Ledgerly", "Sign in", "Book a call", the five tab labels, and the panel contents. All placeholders; the panels stand in for your page.

## Dependencies

Google Fonts: Lexend (`family=Lexend:wght@400;500;600`). No libraries.

## Integrating into an existing codebase

- React or Next.js: if the tabs are separate pages, render links with `aria-current` and skip the tab roles; the look still works. If they switch views, keep `selected` in state and run the scroll-into-view logic in an effect. Load Lexend with `next/font/google`.
- Vue: `ref(0)`, `@keydown` on the list, `nextTick` before scrolling.
- Plain HTML: paste the header, the CSS and the script; give each panel the `id` its tab links to.
- Your page surface must use `--ft-manila` (or your surface token mapped to it) and the same max width, or the selected tab will not join it.
- Keep selectors under `.ft`; the ledger rules on the sheet are optional.

## Acceptance checks

- [ ] At 1440px five tabs overlap in one row; the selected one meets the sheet with no line between.
- [ ] Clicking a tab lifts it and shows only its panel.
- [ ] Arrow keys, Home and End switch tabs; Tab moves from the selected tab into the panel.
- [ ] At 390px the row scrolls with snapping, and selecting the last tab scrolls it fully into view.
- [ ] Screen readers announce a tab list, the selected tab and its panel.
- [ ] With JavaScript off, every panel is visible and every tab link jumps to it.
- [ ] No colour or font family appears outside the token block.
