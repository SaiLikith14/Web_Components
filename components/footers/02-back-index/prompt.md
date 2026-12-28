# Back Index footer

Build a footer for Field & Margin, a fictional independent book publisher, that reads like the index at the back of one of its books: a large “Index” heading, an A to Z letter rail, and the pages of the site listed under their letters. The ten pages most readers want show first; one button opens the whole index, and a filter finds any page as you type. Quiet, bookish and useful.

## Composition

- Root `<footer class="bi">` on pale blue-grey paper; the inner container is capped at 1360px and centred.
- Desktop (1100px and up): a 12-column head row with “Index”, an italic description and the filter (label, 48px input, live count), bottom-aligned. Then the rail between two hairlines. Then the entries in four CSS columns with a 1px column rule, each letter kept whole with `break-inside: avoid`. Then “Show every page”. Last, a hairline with the address, email and phone on the left, the solid “Order the catalogue” button, and the copyright.
- Tablet: three entry columns. Mobile: everything stacks, the rail in rows of nine, two entry columns with hanging indents.

## Art direction

- Navy ink on blue-grey paper, a paler blue for highlights, hairlines only, 2px radii on the input and the buttons.
- One family: Newsreader with optical sizing. “Index” at weight 300 and very large, group letters at 600, entries around 17px, cross references (“see Letters”) in italic.
- Letters without a page stay in the rail, thin, pale and struck through.

## Interaction

- At rest only entries whose `<li>` has `data-top` show. “Show every page” opens the rest and becomes “Show fewer pages”. With no `data-top` anywhere the whole index is always open.
- Filter: searches every page, also the hidden ones, ignoring case and accents. A match on a sub entry keeps its main entry; a match on a main entry keeps its sub entries. The matching letters are wrapped in `<mark>`. The count says “3 pages match”. Escape clears.
- No match: “Nothing in the index under “xyz”. Try a shorter word, or browse by letter.” and a “Clear the filter” button.
- Rail: a live letter opens the index if needed, scrolls its group into view, focuses the group heading and flashes a pale wash behind it. Arrow keys, Home and End move along the live letters.

## Accessibility and fallbacks

- The footer is labelled by “Index”; the rail and the entries are two labelled `<nav>` elements.
- Struck-out letters are plain text hidden from screen readers. The count is `aria-live="polite"`; the toggle carries `aria-expanded`.
- Instant 2px focus outlines; entries are 44px tall on touch screens.
- Reduced motion: instant jumps, no flash.
- Without JavaScript the whole index is open and every entry is a link; the rail and the toggle do not show.

## Content

- Your own words: one `<section class="bi-group">` for each letter, one `<li>` for each page; add `data-top` to the pages that matter most. The rail and the count are made from this list. The footer has no photo.
- The pages, the address and the link targets are samples.

## Dependencies

- Google Fonts: Newsreader (optical size, weight, and italic 400).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.bi` CSS and the script; delete the sample page.
- React or Next.js: hold the entries as data (`{ letter, items: [{ term, href, top, children }] }`), derive the rail from it, keep the query and the open state in state.
- Vue: the same data with a computed filtered list.
- Generate the entries from your sitemap; keep the `bi-` prefix.

## Acceptance checks

- Ten entries show at rest; “Show every page” shows them all.
- Typing “sub” leaves Submissions with its three sub entries, Subscriptions and Gift subscriptions.
- Nonsense shows the empty state; “Clear the filter” restores the list.
- Adding a page or a letter changes the count and the rail with no other edit.
- With JavaScript off, every link shows and works.
