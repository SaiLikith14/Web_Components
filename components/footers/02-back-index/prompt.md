# Back Index footer

Build a footer for Field & Margin, a fictional independent book publisher, that reads like the index at the back of one of its books: a large "Index" heading, an A to Z letter rail, and the site's pages listed as entries grouped by letter, each with a page-style reference ("Authors, 12") that is the link. Letters with no entries stay in the rail but are visibly dead. A filter narrows the entries as you type. Quiet, bookish and useful.

## Composition

- Root `<footer class="bi">` on pale blue-grey paper; inner container capped at 1360px and centred; side padding 24px, 40px from 768px, 48px from 1100px.
- Desktop (1100px and up): a 12-column head row with "Index" in columns 1 to 4, an italic description in 5 to 8 and the filter (label, 48px input, live count) in 9 to 12, bottom-aligned. Then the rail: 26 equal cells between two hairlines. Then the entries in four CSS columns (`columns: 4 12rem`) with a 1px column rule, each group kept whole with `break-inside: avoid`. Last, a hairline and the address and copyright.
- Tablet: rail in two rows of 13, three entry columns. Mobile: everything stacks, rail in rows of 9, two entry columns with hanging indents.

## Art direction

- Tokens: `--bi-paper` oklch(94% 0.013 245), `--bi-page` oklch(98% 0.005 245), `--bi-field` oklch(98.5% 0.005 245), `--bi-ink` oklch(27% 0.075 262) navy, `--bi-ink-2` oklch(41% 0.06 262), `--bi-rule` oklch(74% 0.05 262), `--bi-off` oklch(60% 0.035 262) for dead letters, `--bi-mark` oklch(86% 0.045 245) for highlights.
- One family: Newsreader with optical sizing. "Index" at 56 to 104px, weight 300. Group letters 28px, weight 600. Entries 17px. Page numbers in tabular lining figures, secondary ink. Cross references ("see Letters") in italic.
- Rail letters 20px, weight 600; dead letters weight 300, lighter, struck through.
- Hairlines only; 2px radii on the input and button.

## Interaction

- Filter: entries whose term lacks the query (case and accent insensitive) hide; a sub-entry match keeps its parent; a parent match keeps its sub-entries. Matches are wrapped in `<mark>`. Empty groups hide and their letters go dead. The live count reads "29 entries", "3 entries match “sub”" or "No entries match". Escape clears.
- Empty state: "Nothing in the index under “xyz”. Try a shorter word, or browse by letter." and a "Clear the filter" button that clears and refocuses the input.
- Rail: a live letter scrolls its group into view (smooth, `block: nearest`), focuses the group heading and flashes a pale wash behind it (1.4s, opacity only). Arrow keys move along live letters with a roving tabindex; Home and End jump to the ends.
- Hover: letters get a wash, entries underline; 160ms.

## Accessibility and fallbacks

- One `<footer>` labelled by "Index"; the rail is `<nav aria-label="Index letters">`, the entries `<nav aria-label="Site index">`, each group a `<section>` labelled by its letter.
- Dead letters carry `role="link"` and `aria-disabled="true"` with no `href`.
- The input has a visible label and is described by the `aria-live="polite"` count.
- Instant 2px navy focus outlines; entries 44px tall on coarse pointers.
- Reduced motion: instant jumps, no flash.
- Without JavaScript every entry and live letter is a plain link and `:target` highlights the group; only the filter is inactive.

## Content

- 29 entries across 14 letters, from "About the press, 2" to "Translation list, 10", including socials (Instagram, Bluesky), a nested entry (Submissions: fiction, poetry, guidelines) and a cross reference (Newsletter, see Letters).
- Page numbers and `#` targets are placeholders; map entries to real routes.
- Address: 14 Corder Street, Norwich NR2 1AH, plus a copyright line.

## Dependencies

- Google Fonts: Newsreader (optical size and weight, italic 400).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.bi` CSS and the script.
- React or Next.js: hold entries as data (`{ letter, items: [{ term, page, href, children }] }`), derive the rail from it, keep the query in state and render `<mark>` by splitting the term. Load Newsreader with `next/font/google`; put the roving tabindex in a small hook.
- Vue: the same data with a computed filtered list.
- Map the ink, paper and rule tokens onto yours; keep the `bi-` prefix; generate entries from your sitemap.

## Acceptance checks

- Dead letters look different and cannot be focused or clicked.
- Typing "sub" leaves Submissions, its three sub-entries and Subscriptions, and the count says so.
- Nonsense shows the empty state; "Clear the filter" restores everything.
- Arrow keys move along live letters only; Enter jumps and focuses the group heading.
- With reduced motion, jumps are instant and nothing flashes.
- With JavaScript off, every link works and the index is complete.
