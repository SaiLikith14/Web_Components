# Comparison Matrix pricing section

Build the plan comparison for Northstar, an app for keeping track of customers. It is one real table: a plan header row (Starter, Growth, Scale) with very large prices and actions stays pinned while you scroll eighteen feature rows in four collapsible groups. The plan to pick is a solid teal column from the header down to the last row; nothing else has colour. A "Show only differences" switch removes every row where all three plans agree, so a buyer sees what the extra money buys. Calm and exact: the table is the product, not an appendix. Insurance, hosting, agencies and gyms can use the same table.

## Composition

- `<section class="cx" aria-labelledby="cx-title">` inside `<main>`, content capped at 1120px and centred.
- Top row (flex, wraps): h2 "Every plan, row by row" and a lede on the left; the differences switch on the right (plus the plan picker on narrow screens).
- The table: a visually hidden `<caption>`, a `<colgroup>` with the feature column at 34% and three equal plan columns, `table-layout: fixed`.
- `<thead>`: a corner cell reading "Sample prices in US dollars, per user a month, billed monthly", then a `<th scope="col">` per plan with name, a one-line "for" note, price, "per user a month" and the action. The middle plan (Growth) is solid teal with light text, rounded 16px at the top and bottom, and has the only filled button.
- Four `<tbody>` groups (Contacts 5, Pipeline 5, Automation 4, Admin 4). Each starts with a full-width `<th scope="rowgroup" colspan="4">` holding the toggle button and a count; then feature rows with `<th scope="row">` and three cells.
- Under 720px: the plan picker appears and the table shows feature names plus one plan column.

## Art direction

- Tokens with the `cx` prefix: page oklch(97% 0.004 245), paper oklch(99% 0.002 245), band oklch(96.5% 0.006 245), group oklch(93% 0.01 245), ink oklch(25% 0.025 252), muted oklch(46% 0.02 252), faint oklch(62% 0.015 252), rule oklch(88% 0.01 250), teal oklch(44% 0.09 192), teal rule oklch(56% 0.08 192), on-teal oklch(99% 0.005 190).
- Red Hat Display 500 to 800 for heading, plan names, prices and group labels; Red Hat Text 400 to 600 for the rest. Heading 36 to 60px; prices 48 to 72px at 800, tabular.
- Hairline rules, banding on alternate visible rows, a 2px ink rule under the sticky header, group rows in a cool grey band. Checks are teal strokes, light on the teal column; exclusions are faint dashes. Group rows keep the teal column unbroken with a hard-stop gradient at 56% and 78%, matching the column widths.

## Interaction

- Sticky header: `position: sticky; top: 0` on the header cells, with `border-collapse: separate` and no overflow on ancestors.
- Group toggles: buttons with `aria-expanded` and `aria-controls` listing the row ids; the chevron rotates in 180ms.
- Differences switch: a `role="switch"` button. On, rows whose three cells read the same (icons compared by their hidden text) hide, leaving 14 of 18. Group counts change from "5 features" to "3 of 5 differ"; banding is recomputed.
- Plan picker: native radios in a segmented control with arrow keys; it sets `data-plan` on the table.
- Hover fills outline buttons and underlines group names; buttons press to 97%.

## Accessibility and fallbacks

- Real table semantics: column, row and rowgroup headers and a caption.
- Icon cells carry visually hidden "Included" or "Not included"; colour is never the only signal.
- The switch result is announced once through a polite status region, debounced by 300ms.
- Focus rings are 3px teal and instant; controls are at least 44px tall.
- Reduced motion: no switch slide, chevron turn or press.
- Without JavaScript the tools are hidden (gated by `[data-js]`), every row shows, and on narrow screens the table scrolls sideways.

## Content

Northstar, the plans, "for" notes, the $15, $39 and $79 sample prices and all eighteen features are placeholders. Keep the footer line ("Every plan includes email support and a 14-day trial.") true to your offer.

To make it yours: type over the heading, plan names, prices (any currency) and cells. Copy a whole `<tr>` to add a row, give it a new `id` and add that id to the group button's `aria-controls`. Put the plan you want people to pick in the middle. Change `--cx-teal` to your brand colour. The table is the picture, so there is no photo.

## Dependencies

Google Fonts: Red Hat Display (500, 700, 800) and Red Hat Text (400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: drive the table from `groups` of `{ name, rows: [{ label, values }] }`, compute `same` once, keep `diffOnly`, `collapsed` and `plan` in state, and toggle `hidden` rather than removing rows.
- Vue: the same data with a computed visible list per group.
- Plain HTML: paste and edit the rows; the script reads the cells.
- Map the `--cx-*` tokens to yours and keep selectors under `.cx`. With a sticky site header, set the table header's `top` to its height.

## Acceptance checks

- [ ] The plan header stays pinned through all four groups.
- [ ] Each group collapses by mouse, Enter and Space, updating `aria-expanded`.
- [ ] "Show only differences" leaves 14 rows: 3, 4, 4 and 3 per group.
- [ ] Every icon cell reads "Included" or "Not included" to a screen reader.
- [ ] Under 720px one plan column shows; the picker switches it with arrow keys.
- [ ] The teal column runs from the header to the last row without a break.
- [ ] With scripting off every row is visible.
- [ ] No horizontal page scroll from 320px to 1920px.
