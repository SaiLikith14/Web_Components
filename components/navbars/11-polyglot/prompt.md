# Polyglot navbar

Build the header of Kettle & Co, a tea merchant selling in four languages. A tea-leaf green band holds a shipping note and a language menu; below it run the links and a bag button. The wordmark is a tin label: a paper tag with a double brass rule that hangs across both bands and a little below the header. The language menu is a list of links to the same page in each language, so it works with any site, and every language is named in itself. Calm, well made, quietly international.

## Composition

- Container 1240px max; gutters 16px, 24px from 640px, 40px from 960px.
- Container grid `auto minmax(0, 1fr)` with areas `"tag band" "tag main"`. The tag spans both rows with a negative bottom margin (16px, 20px on desktop) so it hangs over the header's 1px bottom rule.
- Band (44px minimum, 13px text): shipping note left, language menu right. The green reaches both screen edges through a `::before` with `inset: 0 -100vmax` and `z-index: -1`, which neither uses `100vw` nor clips the popup.
- Main row from 960px: Teas, Teaware, Gifts, Our gardens, Journal on the left, bag on the right, 72px tall. Under 960px: bag (icon and count) and Menu; links and languages move into a sheet.
- Tag: leaf mark, wordmark, tagline, centred.
- Sheet: fixed right, `min(360px, 100%)`: head with title and Close, links at 22px with hairlines, then the language links in a 2 by 2 grid.

## Art direction

- `--pg-leaf` oklch(37% 0.075 150) (band, count, selection), `--pg-paper` oklch(98.6% 0.004 120), `--pg-paper-2` oklch(95.5% 0.012 125), `--pg-ink` oklch(24% 0.03 150), `--pg-ink-soft` oklch(42% 0.03 150), `--pg-brass` oklch(56% 0.1 78) (tag rules, popup border, current underline), `--pg-brass-light` oklch(82% 0.09 85), `--pg-on-leaf` oklch(96.5% 0.012 120), `--pg-rule` oklch(88% 0.015 130).
- Noto Sans 400, 500, 700; Noto Sans JP through `.pg:lang(ja)` and `[lang="ja"]`. Wordmark 700 at 18 to 22px, links 15px medium, band 13px, tagline 12px.
- The double rule: a 1px brass border plus `box-shadow: inset 0 0 0 4px paper, inset 0 0 0 5px brass`.
- Bag and Menu are square outlined buttons in ink; the count is a small green square.

## Interaction

- Language menu (960px up): a button with `aria-expanded` and `aria-controls`, labelled "Language" plus the current name. It opens the list of links. Arrow keys open it and move through it; Esc closes and returns focus; tabbing out or an outside click closes it. The page you are on has a tick.
- Choosing a language is following a link: the browser opens that page. The sample page has no translated sisters, so a small script inside the sample block swaps the words instead, to show how each language sits in the bar. It goes when you delete the sample.
- Sheet (under 960px): slides in from the right over 320ms with a scrim, locks scroll, traps focus and focuses Close. Esc, Close or the scrim return focus to Menu. The script copies the language links into it, so they are written once.

## Accessibility and fallbacks

- Skip link to `#main`. Links in `<nav aria-label="Main">`; Teas carries `aria-current="page"`, and the language of this page carries `aria-current="true"`. Each language link has `hreflang` and `lang`.
- Focus: 2px ink outline, light on the band, instant. Targets 44px or taller.
- Reduced motion: no slides or fades.
- No JavaScript: the band shows the languages as plain links, and nav links stay visible, wrapping on small screens.
- Light text on leaf and ink on paper both pass 4.5:1.

## Content

Brand, tagline, shipping note and the sample translations are placeholders; have native speakers check yours. The bag count starts at 0. To make it yours, type over the names, put the address of each translated page in its `href`, and mark the current one. Two languages or eight work the same way. On each translated page set `<html lang>` and write the header in that language.

## Dependencies

Google Fonts: Noto Sans (400, 500, 700) and Noto Sans JP (400, 500, 700). Japanese files load only when Japanese text renders.

## Integrating into an existing codebase

- React or Next.js: build the language links from your locale routes and the current path. Keep `<html lang>` right for each page.
- Vue: the same with your router's locale routes.
- Plain HTML: paste as is and edit the four links in `.pg-lang-list`.
- Map `--pg-*` onto your tokens, keep selectors under `.pg` (the link reset is `.pg :where(a)`), and test the longest language at 960px.

## Acceptance checks

- [ ] Each language link leads to its own address once the sample is deleted. In the sample, Español, Deutsch and 日本語 change the header and the text at once.
- [ ] Japanese renders in Noto Sans JP.
- [ ] The language menu works with arrows, Enter, Esc and Tab, returning focus.
- [ ] Under 960px the sheet traps focus, locks scroll and offers the same languages.
- [ ] German fits the row at 960px, and so do two longer names and one more link at 1024px.
- [ ] With scripting off, language and nav links are visible.
- [ ] No horizontal scroll from 320px to 1920px.
