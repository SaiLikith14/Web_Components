# Quiet Directory footer

Build a quiet directory footer for Lumen, a fictional lamp maker, in the restrained manner of a large hardware maker’s store footer: small grey type on pale grey paper, one line with the name, phone, email, address and a button, five dense link columns, and a legal row that follows the visitor’s region. Calm and orderly, something you scan rather than read.

## Composition

- Container capped at 1080px and centred.
- Order at every width: the contact line, a hairline, the directory, a “More ways to shop” line, a hairline, the legal row.
- Contact line: small mark and name, phone, email, address, then “Visit a showroom” at the far right. It wraps on phones.
- Directory from 1024px: five equal columns. Tablet: three columns. Phone: one column of `<details>`, each a 44px row with a chevron; the first one is open, the rest are folded.
- Legal row: copyright, policy links split by thin upright rules, and the region selector on the right. The rule at the start of a wrapped line is clipped away. On phones it stacks.

## Art direction

- Greys only: pale paper, mid grey for links, near-black for heads, hover and the one button. No accent, no shadow, no cards; 1px hairlines and space do the work.
- Hanken Grotesk at 400, 500 and 600. Links and small print 14px, heads 14px semibold; 16px in the phone list. Chevrons are two CSS borders.

## Interaction

- The region selector rewrites the legal name in the copyright line and adds one local policy link where a region needs it (Impressum for Germany, Specified commercial transactions for Japan). Both are read from the chosen `<option>`.
- A hidden status line announces the region and the legal name.
- Phones: opening a group fades the list in and lifts it 6px while the chevron turns. From 768px the script opens every group and takes the heads out of the tab order, so they read as plain headings.
- Hover darkens and underlines a link at once. The button presses to 97%.

## Accessibility and fallbacks

- Labelled `<nav>` landmarks for the directory and the legal links; column heads are `<h2>` inside each `<summary>`; contact details in `<address>`.
- Instant 2px focus outlines on links, heads and the select.
- Targets are 44px on phones and any touch screen; with a mouse on wide screens the rows tighten to 32px to keep the directory dense.
- Reduced motion: groups open instantly.
- Without JavaScript every group is open at every width and the region stays as written.

## Content

- Your own words: type them over the name, the contact line, the heads and the links. For regions, edit the options: `data-entity` is the legal name, `data-link` and `data-link-text` add a policy link. Selling in one country only? Delete the region box and its label. There is no photo; swap the small lamp drawing for your logo.
- All names, addresses and legal names are samples.

## Dependencies

Google Fonts: Hanken Grotesk (400, 500, 600). No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.qd` CSS and the script; delete the sample page.
- React or Next.js: render the columns from an array of `{ title, links }`; take the region from your language router if it already knows it; run the folding in an effect on `matchMedia('(min-width: 768px)')`.
- Vue: the same with a `ref` for the region.
- If the site already has a region switch, wire this select to it.

## Acceptance checks

- At 1440px five columns sit in one row inside 1080px.
- At 390px name, phone, email, address and the first group show without a tap.
- Germany shows “Lumen Lighting GmbH” and an Impressum link; going back removes the link.
- A longer legal name or one more link wraps cleanly.
- With JavaScript off, every link is visible.
