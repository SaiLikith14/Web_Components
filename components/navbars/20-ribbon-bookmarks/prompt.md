# Ribbon Bookmarks navbar

Build the header of Margin Notes, an independent bookshop, where the navigation is a row of fabric bookmark ribbons hanging from the top edge of the page. Each link is a notched grosgrain ribbon in its own jewel tone: emerald, garnet, sapphire, amber, plum. Pointing at or tabbing to a ribbon pulls it down to show a short note under its label, and the current page hangs longest with its note showing. The wordmark sits on the left in a soft Fraunces. Tactile and bookish, a little playful, never a costume.

## Composition

- Container 1240px max; padding 16px, 24px from 768px, 40px from 1024px. A 6px ink band along the top covers the ribbons' top ends, so they seem to come out from under it.
- 768px and up: one row, at least 116px tall. Wordmark left (name, then "An independent bookshop"); ribbons right. Each is as wide as its name needs, within limits, and a long name takes two lines, so one ribbon more still fits.
- Each ribbon is a 200px link with its content at the bottom (label, a two-line note area, 28px for the tail), pulled up with `translateY(-88px)`. Its `li` is 116px tall with `clip-path: inset(0 -24px -200px -24px)`, which clips only above the header, so ribbons hang freely over the page.
- Under 768px: the wordmark and one ink "Menu" ribbon, 76px wide, that hangs over the page without making the header taller. It drops a full-width list under the header; each row has a small notched swatch in its colour, the label at 18px and the note.

## Art direction

- `--rb-paper` oklch(98.6% 0.004 90), `--rb-paper-2` oklch(95.5% 0.008 90), `--rb-ink` oklch(21% 0.015 265), `--rb-ink-soft` oklch(43% 0.015 265), `--rb-rule` oklch(88% 0.008 265); ribbons `--rb-emerald` oklch(46% 0.11 162), `--rb-garnet` oklch(43% 0.15 18), `--rb-sapphire` oklch(43% 0.14 258), `--rb-amber` oklch(80% 0.15 78), `--rb-plum` oklch(41% 0.12 340); `--rb-on-dark` oklch(98% 0.006 90) for labels (ink on amber); `--rb-sheen` and `--rb-shade` at low alpha for the fabric.
- Each `li` sets `--rb-c` and `--rb-on`. The cloth is the link's `::before` behind its content (`isolation: isolate`): 1px sheen ribs every 3px over the colour, 3px inset shade at both selvedges, and `clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 18px), 0 100%)` for the notch. A `drop-shadow` on the link follows the notch.
- Fraunces 600 with `"SOFT" 100, "opsz" 72` for the wordmark (24 to 32px); Rethink Sans 600 at 15px for labels, 13px for notes.

## Interaction

- Rest: `translateY(-88px)`, notes at opacity 0 with their space kept.
- Hover and focus: the ribbon drops 28px (420ms, `cubic-bezier(0.16, 1, 0.3, 1)`) and the note fades in after 80ms.
- Current (`aria-current="page"`): rests at `-44px` with its note shown and drops 8px more on hover, so it always hangs longest.
- Active: the shadow tightens, as if pressed to the page.
- Phones: Menu is a button with `aria-expanded` and `aria-controls`. Opening drops it 28px and unrolls the list with `clip-path: inset()` over 320ms. Esc closes and returns focus; outside taps, link choices and tabbing out close it.

## Accessibility and fallbacks

- Skip link to `#main` first. Links in `<nav aria-label="Main">`; each reads "Books, New this week" thanks to a visually hidden comma.
- Focus: 2px ink outline 3px outside the ribbon, which also drops. Targets 44px or taller.
- Reduced motion: ribbons change state instantly; the list appears without unrolling.
- No JavaScript: desktop ribbons are pure CSS; on phones the links show as the swatch list.
- Labels and notes pass 4.5:1 on every ribbon.

## Content

Brand, tagline, labels and notes are placeholders. To make it yours, type over the names and notes, give each `<li>` one of the five colour classes, and move `aria-current="page"`. Keep notes to about three words so they fit two lines.

## Dependencies

Google Fonts: Fraunces (variable opsz, wght, SOFT) and Rethink Sans (400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: render ribbons from `{ label, note, href, colour }` and set `aria-current` from the router. The only script is the phone menu: one `open` state plus Esc and outside-click listeners in an effect.
- Vue: the same with `v-for`.
- Plain HTML: paste as is.
- Map `--rb-*` onto your tokens and keep selectors under `.rb` (the link reset is `.rb :where(a)`). Ribbons hang about 44px below the header, so pad the first content block.

## Acceptance checks

- [ ] Five ribbons in five colours hang from under the top band at 768px and wider.
- [ ] Hover or Tab drops a ribbon and shows its note.
- [ ] The current ribbon hangs longest with its note showing.
- [ ] Under 768px the header ends just below the shop name, and the Menu ribbon opens the list; Esc closes it and focus returns.
- [ ] Every label and note passes 4.5:1.
- [ ] With reduced motion ribbons switch instantly.
- [ ] With scripting off every link is reachable at every width.
- [ ] No horizontal scroll from 320px to 1920px.
