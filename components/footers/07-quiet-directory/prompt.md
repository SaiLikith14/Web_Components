# Quiet Directory footer

Build a fine-print directory footer for Lumen, a maker of desk lamps and small hardware, in the restrained manner of a large hardware maker's store footer: small grey type on pale grey paper, a breadcrumb that tells you where you are, five dense link columns, and a legal row whose details follow the visitor's region. It should feel calm and orderly, a directory you scan rather than a section you read.

## Composition

- Container capped at 1080px and centred. Padding 32px top and 24px sides from 768px; 24px top and 16px sides on phones.
- Order at every width: a footnote (sample price and tax wording), a breadcrumb (Lumen, Desk lamps, Arc 2) above a hairline, the directory, a "More ways to shop" line, then the legal row above a hairline.
- Directory from 1024px: `repeat(5, minmax(0, 1fr))`, 24px gap: Shop, Support, Lumen and you, For business, About. Tablet (768px to 1023px): three columns, two groups wrap to a second row.
- Mobile: one column of `<details>` disclosures, each a 44px summary row with a chevron and a hairline; links inside are 16px and 44px tall.
- Legal row from 1024px: grid `auto minmax(0, 1fr) auto` with the copyright, the policy links split by thin vertical rules, and the region selector on the right. On tablets the policies take their own row; on phones everything stacks.

## Art direction

- OKLCH tokens on `:root`:
  - `--qd-paper` oklch(96.6% 0.002 260), the footer
  - `--qd-text` oklch(46% 0.006 260), links and fine print, about 5.9:1 on the paper
  - `--qd-strong` oklch(25% 0.006 260), heads, hover, focus rings, current crumb
  - `--qd-rule` oklch(86% 0.003 260), hairlines
  - `--qd-field` oklch(99.2% 0.001 260) and `--qd-field-edge` oklch(62% 0.004 260), the select
- Type: Hanken Grotesk 400, 500, 600. Links and fine print 13px at 1.45; column heads 13px semibold on desktop, 16px medium in the phone disclosures. Host page body text stays 16px.
- No accent, no shadows, no cards: only 1px hairlines and space. Chevrons are two CSS borders in `currentColor`; the breadcrumb lamp is a 16px stroked SVG.

## Interaction

- The region selector (United States, United Kingdom, Germany, Japan) rewrites:
  - the copyright entity (Lumen Lighting Inc., Ltd., GmbH, K.K.);
  - the footnote's sample price, via `Intl.NumberFormat` in the region's locale and currency;
  - the tax wording (before sales tax, including VAT, including consumption tax);
  - one extra policy link where needed (Impressum for Germany, Specified commercial transactions for Japan).
- A hidden `role="status"` line announces "Region set to Germany. Sample prices shown in euros including VAT."
- Phones: opening a disclosure fades the list in and lifts it 6px over 280ms (`cubic-bezier(0.2, 0.7, 0.2, 1)`); the chevron turns over 240ms. From 768px the script opens every section, removes the summaries from the tab order and ignores clicks on them, so they read as plain heads.
- Hover darkens a link to `--qd-strong` and underlines it, instantly.

## Accessibility and fallbacks

- Three labelled `<nav>` landmarks: Breadcrumb, Directory, Legal. The current crumb has `aria-current="page"`; column heads are `<h2>` inside each `<summary>`.
- Focus: 2px `--qd-strong` outline, 2px offset, instant, on links, summaries and the select.
- Targets are 44px on phones and any coarse pointer; on a fine pointer from 768px they tighten to 32px rows to keep the directory dense. Keep 44px if your product is touch-first.
- Reduced motion: disclosures and chevrons change instantly.
- No JavaScript: every `<details>` ships `open`, so all links show at every width, and the region stays United States.

## Content

All link labels, the product name, legal entities and sample prices are placeholders. The footnote says "Sample price"; replace it with real pricing or remove it.

## Dependencies

Google Fonts: Hanken Grotesk (400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: render columns from an array of `{ title, links }`, keep `REGIONS` as a typed constant, and take the region from your i18n router if it already knows the locale. Run the disclosure logic in an effect on `matchMedia('(min-width: 768px)')`.
- Vue: the same with a `ref` for the region and a computed formatter.
- Plain HTML: paste as is.
- Map the four neutrals onto your grey scale and keep every selector under `.qd`. If the site already has a region switcher, wire this select to it rather than adding a second source of truth.

## Acceptance checks

- [ ] At 1440px, five columns sit in one row inside a 1080px container.
- [ ] At 390px, the groups are closed disclosures that open by tap, Enter and Space.
- [ ] Germany shows "Lumen Lighting GmbH", a euro price and an Impressum link; Japan shows yen and its commerce act link.
- [ ] A screen reader announces the region change.
- [ ] With JavaScript off, every link is visible at every width.
- [ ] Every interactive element shows an instant focus outline.
- [ ] With reduced motion, disclosures open without animation.
- [ ] No horizontal scroll from 320px to 1920px.
