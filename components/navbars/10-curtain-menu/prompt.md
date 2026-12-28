# Curtain Menu navbar

Build the navigation for Northbound, a branding agency, as a nearly empty bar: the wordmark on the left, two key links (Work, Contact) and one oversized Menu button on the right. Menu drops a full-screen cobalt curtain over the page, and five giant, ultra-wide links rise into it one after another. Hovering or focusing a link underscores it in warm yellow and shows a one-line note beside it.

## Composition

- Root: `<header class="cm">` with a skip link, the bar (`.cm-bar`) and the curtain (`#cm-curtain`), which holds `<nav aria-label="Main">` with a list of five links, then a foot row.
- Bar: 72px (`--cm-bar`), capped at 1440px and centred, flex with space-between. Gutters 16px, 32px from 768px, 48px from 1200px. With scripting it is `position: sticky; top: 0`, so Close stays in reach.
- From 900px the links marked `data-bar` in the menu are copied into the bar beside Menu; the current page stands on yellow. Two is a good number. Under 900px the bar has only the wordmark and Menu.
- Curtain: `position: fixed; inset: 0`, scrolling inside. Its stage is a grid, `minmax(0, 1fr) auto`: links centred vertically, the foot row (email, city, three social links) at the bottom above a 1px rule.
- Each link is a grid. Below 1200px the word sits over its note, so touch screens always see the notes. From 1200px it is `auto minmax(0, 1fr)` with a 40px gap: the word, then the note beside it.

## Art direction

- Tokens: `--cm-paper` oklch(97.2% 0.006 95), `--cm-ink` oklch(27% 0.12 263), `--cm-cobalt` oklch(35% 0.17 263), `--cm-on-cobalt` oklch(96.5% 0.01 95), `--cm-soft-on-cobalt` oklch(84% 0.045 260) for notes, `--cm-rule-on-cobalt` oklch(50% 0.14 263), `--cm-yellow` oklch(86% 0.16 86). Hue stays at 263: blue, never purple.
- Type: Anybody only, variable width (50 to 150) and weight. Wordmark 800 at 125% width. Menu 800 at 130% width, 18px (22px from 768px). Links 800 at 150% width, `min(clamp(2.25rem, 1rem + 7.4vw, 7.5rem), 12.5dvh)`, line height 0.98, -0.02em. Notes 16 to 18px at 500, normal width.
- Menu is a pill with a 2px border in the current text colour, a label and two bars that cross when open. The wordmark has a small north-pointing needle in SVG.
- Yellow is only the underscore (`max(5px, 0.07em)` under the word), the current link in the bar, focus rings on cobalt and the button's hover fill on cobalt.

## Interaction

- Menu sets `data-open` and `data-dark` on the root and `aria-expanded="true"`; the label becomes Close. The curtain's `clip-path` goes from `inset(0 0 100% 0)` to `inset(0)` over 720ms `cubic-bezier(0.76, 0, 0.24, 1)`, falling from the top. Each word sits in an `overflow: hidden` mask and rises from `translateY(110%)` over 640ms, 70ms apart after 260ms. The foot fades in at 620ms.
- The bar sits above the curtain and turns off-white at once. On close the curtain lifts and `data-dark` is removed 560ms later, once the cobalt has cleared the bar.
- Hover or focus: the underscore scales in from the left (380ms); from 1200px with a pointer the note fades and slides in from 12px. The current page (Work, `aria-current="page"`) keeps its underscore.
- Esc or Close returns focus to the button. Choosing a link closes the curtain and follows the anchor. Page scroll is locked while open.

## Accessibility and fallbacks

- Skip link to `#main` first, visible on focus.
- The closed curtain is `inert`. While open, Tab cycles between the button and the curtain's links.
- Focus: 3px outline at 3px offset, ink on paper and yellow on cobalt, instant. Targets are at least 44px.
- Reduced motion: no clip, rise, fade or underscore animation.
- Without JavaScript: a `<noscript>` style hides Menu, the header is not sticky, and the curtain is a static cobalt block with every link and note visible.
- Off-white on cobalt is 10:1, notes 7:1, ink on paper 14:1.

## Content

Brand, link labels, notes, email, city and socials are placeholders. To make it yours, type over the words and notes in the menu list, put `data-bar` on the two pages people look for most, and move `aria-current="page"`. The stagger counts the links by itself.

## Dependencies

Google Fonts: Anybody (width 50 to 150, weight 400 to 900). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `open` and `dark` in state; set `inert` on the closed curtain; run the Esc and Tab listener only while open and restore page overflow in cleanup. Clear the `dark` timeout on unmount. Close on route change.
- Vue: refs and a watcher. Plain HTML: paste as is.
- If your site already has a sticky header, keep this one and remove the other. Map the `--cm-*` tokens onto yours and keep every selector under `.cm`.

## Acceptance checks

- [ ] At 390px and 768px the bar shows the wordmark and Menu; from 900px also the links marked `data-bar`.
- [ ] Menu drops the curtain from the top and the links rise in order.
- [ ] Hover or focus shows the yellow underscore; at 1440px the note appears beside the word.
- [ ] Below 1200px the notes are always visible.
- [ ] Esc and Close shut it; focus is trapped while open and returns to the button.
- [ ] The page does not scroll behind the curtain.
- [ ] Reduced motion shows the curtain instantly.
- [ ] With scripting off, every link is visible.
- [ ] No horizontal scroll from 320px to 1920px.
