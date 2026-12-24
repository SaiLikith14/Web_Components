# Polyglot navbar

Build the header of Kettle & Co, a tea merchant selling in four languages. A tea-leaf green band holds a shipping note and a language switcher; below it run the links and a bag button. The wordmark is a tin label: a paper tag with a double brass rule that hangs across both bands and a little below the header. Choosing a language re-labels every link, the note, the tagline and the buttons live from an inline dictionary, and sets `lang` on the header. Calm, well made, quietly international.

## Composition

- Container 1240px max; gutters 16px, 24px from 640px, 40px from 960px.
- Container grid `auto minmax(0, 1fr)` with areas `"tag band" "tag main"`. The tag spans both rows with a negative bottom margin (16px, 20px on desktop) so it hangs over the header's 1px bottom rule.
- Band (44px minimum, 13px text): shipping note left, switcher right. The green reaches both screen edges through a `::before` with `inset: 0 -100vmax` and `z-index: -1`, which neither uses `100vw` nor clips the popup.
- Main row from 960px: Teas, Teaware, Gifts, Our gardens, Journal on the left, bag on the right, 72px tall. Under 960px: bag (icon and count) and Menu; links and languages move into a sheet.
- Tag: leaf mark, wordmark, tagline, centred.
- Sheet: fixed right, `min(360px, 100%)`: head with title and Close, links at 22px with hairlines, then a Language group of four buttons in a 2 by 2 grid.

## Art direction

- `--pg-leaf` oklch(37% 0.075 150) (band, count, selection), `--pg-paper` oklch(98.6% 0.004 120), `--pg-paper-2` oklch(95.5% 0.012 125), `--pg-ink` oklch(24% 0.03 150), `--pg-ink-soft` oklch(42% 0.03 150), `--pg-brass` oklch(56% 0.1 78) (tag rules, popup border, current underline), `--pg-brass-light` oklch(82% 0.09 85), `--pg-on-leaf` oklch(96.5% 0.012 120), `--pg-rule` oklch(88% 0.015 130).
- Noto Sans 400, 500, 700; Noto Sans JP through `.pg:lang(ja)` and `[lang="ja"]`. Wordmark 700 at 18 to 22px, links 15px medium, band 13px, tagline 12px.
- The double rule: a 1px brass border plus `box-shadow: inset 0 0 0 4px paper, inset 0 0 0 5px brass`.
- Bag and Menu are square outlined buttons in ink; the count is a small green square.

## Interaction

- Switcher (960px up): a button with `aria-haspopup="listbox"`, `aria-expanded` and `aria-controls`, labelled "Language" plus the current name. It opens a `role="listbox"` that takes focus and tracks the highlight with `aria-activedescendant`. Up, Down, Home, End and first-letter typeahead move; Enter or Space chooses; Esc closes and returns focus; Tab closes; outside clicks close. Options are written in their own language with their own `lang`; the chosen one has a tick. The popup fades and drops 4px over 180ms.
- Choosing: every `[data-i18n]` element takes its string, the header's `lang` changes, the choice is saved in `localStorage`, and a polite live region announces it in the new language.
- Sheet (under 960px): slides in from the right over 320ms with a scrim, locks scroll, traps focus and focuses Close. Esc, Close or the scrim return focus to Menu. Its language buttons use `aria-pressed`.

## Accessibility and fallbacks

- Skip link to `#main`, translated too. Links in `<nav aria-label="Main">`; Teas carries `aria-current="page"`.
- Focus: 2px ink outline, light on the band, instant. Targets 44px or taller.
- Reduced motion: no slides or fades.
- No JavaScript: the band shows the four languages as plain `?lang=xx` links with `hreflang` for the server, and nav links stay visible, wrapping on small screens.
- Light text on leaf and ink on paper both pass 4.5:1.

## Content

Brand, tagline, shipping note and every translation are placeholders; have native speakers check them. The bag count starts at 0.

## Dependencies

Google Fonts: Noto Sans (400, 500, 700) and Noto Sans JP (400, 500, 700). Japanese files load only when Japanese text renders.

## Integrating into an existing codebase

- React or Next.js: replace the dictionary with your i18n library and let the switcher call its locale setter; move `lang` to `<html>` once the whole page is translated. The `?lang=` links become locale routes.
- Vue: the same with vue-i18n.
- Plain HTML: paste and edit `DICT`.
- Map `--pg-*` onto your tokens, keep selectors under `.pg` (the link reset is `.pg :where(a)`), and test the longest language at 960px.

## Acceptance checks

- [ ] Español, Deutsch and 日本語 re-label links, note, tagline, bag, Menu and Close at once.
- [ ] Japanese renders in Noto Sans JP with `lang="ja"` on the header.
- [ ] The listbox works with arrows, Home, End, Enter, Esc and Tab, returning focus.
- [ ] The choice survives a reload.
- [ ] Under 960px the sheet traps focus, locks scroll and offers the four languages.
- [ ] German fits the row at 960px.
- [ ] With scripting off, language and nav links are visible.
- [ ] No horizontal scroll from 320px to 1920px.
