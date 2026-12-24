# Case Study Tabs testimonial section

Build the testimonial section for Tidewater Ops, a fictional logistics software company. Visitors pick the operation closest to their own (Warehouses, Fleets or Ports) from sand-coloured folder tabs. The chosen tab turns navy and opens into one navy panel: a large serif quote from someone who works that yard, facing a short "What changed" list of three unquantified changes and a "Read the full story" link. A calm B2B case-study desk, not a wall of praise.

## Composition

- `<section class="cs" aria-labelledby="cs-title">` on sand, content capped at 1180px.
- Head, 900px and up: `7fr` and `5fr` columns. The h2 "Three kinds of yard, in their own words" on the left, a one-line lede on the right aligned to the bottom, the sample label across both.
- A tab row 40px below: 56px-tall buttons with a 24px line icon (shed, truck, crane) and a label, top corners rounded 12px.
- The panel sits flush under the tabs: navy, 16px radius with a square top-left corner, 48px padding, `7fr` quote and `5fr` changes with a 1px rule between.
- Quote column: an orange quote mark, the quote, then the figcaption with a 48px orange-ringed initials monogram, the name and the role.
- Changes column: h3 "What changed", three items between hairlines with an orange dash, the story link pinned to the bottom.
- Under 900px everything is one column and the changes move under the quote. Under 600px the tabs share the width with the icon above a 14px label.

## Art direction

- Tokens with the `cs` prefix: sand oklch(94.5% 0.022 80), sand deep oklch(89% 0.035 78), sand hover oklch(85% 0.045 76), ink oklch(25% 0.055 255), muted oklch(42% 0.04 255), navy oklch(27% 0.065 255), on-navy oklch(95% 0.018 80), on-navy muted oklch(81% 0.025 80), navy rule oklch(41% 0.055 255), signal orange oklch(70% 0.18 47).
- IBM Plex Serif 400 for quotes, 22 to 30px, 1.38 leading. IBM Plex Sans 400 to 600 for the rest; the h2 is 32 to 52px, 600, capped at `11cqi` so the longest word never breaks.
- Orange is only for marks: the active tab's top bar, the quote mark, monogram rings, dashes and the link underline.

## Interaction

- The WAI-ARIA tabs pattern with automatic activation: Left and Right (and Up and Down) move and wrap, Home and End jump to the ends, and only the selected tab is in the tab order.
- The selected tab fills navy and its orange bar grows from the left (`scaleX`, 260ms, ease-out).
- Panels share one grid cell, so the area keeps the tallest story's height and nothing below jumps. The leaving panel fades out over 240ms; the new one fades in and rises 8px over 320ms after an 80ms delay. Hidden panels use `visibility: hidden`, leaving the tab order and the accessibility tree.
- Hover darkens inactive tabs and turns the story link orange; buttons and the link press 1px.

## Accessibility and fallbacks

- `role="tablist"` with a label, tabs with `aria-selected` and `aria-controls`; the script adds `role="tabpanel"` and `aria-labelledby` to panels.
- Each story link carries a visually hidden company name so the three are distinct.
- Focus rings are 3px and instant: ink on sand, orange on navy. Tabs are at least 56px tall.
- Reduced motion: no bar growth, fade, rise or press.
- Without JavaScript the tab row is hidden (gated by `[data-js]`) and the three panels stack, each labelled with its customer type.

## Content

All quotes, names, roles and companies (Brannock Cold Storage, Tallow Creek Haulage, Saltmere Container Terminal) are fictional samples, as the visible label says. Use only real, attributable quotes that customers have permitted, and keep or adapt the label until every quote is real. Keep "What changed" qualitative unless the customer confirms a figure. Point the `#` story links at real case studies.

## Dependencies

Google Fonts: IBM Plex Sans (400, 500, 600) and IBM Plex Serif (400). No libraries.

## Integrating into an existing codebase

- React or Next.js: hold the selected index in state, render tabs and panels from one array of stories, handle the keys on the tablist, and keep every panel mounted so the shared grid cell holds the height.
- Vue: a `ref` index and `v-for`, binding `aria-selected`, `tabindex` and `is-active`.
- Plain HTML: paste it; add a story with a tab and a panel whose ids match.
- Map the `--cs-*` tokens onto your own and keep every selector under `.cs`.

## Acceptance checks

- [ ] Clicking a tab shows its panel and its orange bar.
- [ ] Arrow keys, Home and End move between tabs and wrap; Tab goes from the tab into the panel's link.
- [ ] Content below the section does not jump when switching.
- [ ] Each story link has a distinct accessible name.
- [ ] With scripting off, all three stories are readable and no tabs show.
- [ ] Reduced motion switches panels instantly.
- [ ] At 390px the three tabs fit on one row.
- [ ] The sample label is visible and no aggregate proof appears.
