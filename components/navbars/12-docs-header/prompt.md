# Docs Header navbar

Build the header for the documentation of Lattice, a UI library. It is a two-tier tool: a top row with a product switcher (Lattice, Lattice Icons, Lattice Charts), a version selector, a search field, three links (Docs, Components, Blog) and a light/dark toggle that really re-themes the page; under it, a breadcrumb that says where you are, including the version. Choosing an older version rewrites the breadcrumb and raises a plain note with a way back to the latest.

## Composition

- Sticky `<header class="dh">` with a 1px rule under it. Both rows are capped at 1400px and centred.
- 960px and up, row 1 (at least 64px): the lattice logo (a link) and the product switcher, the version chip, the search field (`flex: 0 1 360px`), `<nav aria-label="Main">` pushed right, and an icon-only theme button. The tools wrapper uses `display: contents` here so everything sits in one flex row.
- Row 2: `<nav aria-label="Breadcrumb">` with Lattice, v3.2, Components, Button (current), separated by small chevrons; the older-version note and a search status follow.
- Under 960px: logo, product switcher and a Menu button. Menu opens a full-height sheet below the bar with the version selector (its list opens inline), search, the links as 52px rows and the theme toggle with its label. The breadcrumb row scrolls sideways.
- The product menu, the version menu and the breadcrumb row are each marked "optional" in the HTML. Delete the ones you do not need and the rest keeps working.

## Art direction

- Light and dark sets on `:root`, mapped onto working tokens (`--dh-page`, `--dh-surface`, `--dh-pop`, `--dh-text`, `--dh-muted`, `--dh-rule`, `--dh-accent`, `--dh-accent-soft`, `--dh-block`) that both the header and the page use.
  - Light: page oklch(99.2% 0.002 270), surface oklch(96.4% 0.004 270), text oklch(24% 0.012 270), muted oklch(47% 0.012 270), rule oklch(89% 0.006 270), indigo oklch(49% 0.19 272), soft indigo oklch(94.5% 0.028 272).
  - Dark: page oklch(17% 0.006 270), surface oklch(23% 0.008 270), text oklch(94% 0.005 270), muted oklch(73% 0.01 270), rule oklch(31% 0.01 270), indigo oklch(78% 0.12 275), soft indigo oklch(28% 0.05 275).
- Atkinson Hyperlegible 400 and 700. Body 16px, product name 18px bold, breadcrumb 15px.
- Indigo marks the current link, the version crumb, the selected menu item (soft indigo fill plus a check), the current link (the same soft fill), the pressed theme button and focus rings. No gradients.
- Menus are 12px-radius panels with a 1px rule and no shadow. The version chip has a 1px border; the product name does not.

## Interaction

- Dropdowns are `<details>` disclosures, enhanced: only one opens at a time; ArrowDown or ArrowUp on the summary opens it and focuses the current or last item; arrows, Home and End move inside; Esc, an outside click or focus leaving closes it, returning focus to the summary when focus was inside.
- Product: updates the switcher label and the first breadcrumb.
- Version (v3.2 latest, v3.1, v2.9, labelled "Sample versions"): updates the chip and the version crumb. An older choice fills a `role="status"` note, "You are viewing an older version, v3.1.", with a "Go to v3.2" link.
- Theme: `aria-pressed` toggle that sets `data-dh-theme` on `<html>` and remembers it; with no choice the page follows the system.
- Search: `/` focuses it (opening the sheet on narrow screens); submitting prints "Demo: nothing was searched".
- Sheet: 180ms fade and 8px slide, focus trapped within the bar and sheet, page scroll locked, Esc closes and returns focus to Menu.

## Accessibility and fallbacks

- Skip link to `#main` first, visible on focus. Selected items use `aria-current="true"`; the current link and crumb use `aria-current="page"`.
- Focus rings 2px indigo, instant. Targets at least 44px.
- Reduced motion: no menu fade, chevron turn or sheet slide.
- Without JavaScript the details menus still open, every link works, the tools wrap below the bar on narrow screens, the theme follows the system and the toggle stays hidden.

## Content

Lattice, the products and descriptions, version numbers and labels, link names and the Button breadcrumb are placeholders. To make it yours, type over them in the lists: the script reads every name from there, and the first version in the list counts as the latest. Move `aria-current="page"` to the page you are on.

## Dependencies

Google Fonts: Atkinson Hyperlegible (400, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: drive versions from your docs config and route to `/v3.1/...`; derive the breadcrumb from the route. Use your theme provider, setting the attribute before paint. Keep `<details>` or use a headless disclosure with the same keys.
- Vue, VitePress or Docusaurus: swap the stock header and wire the version list to your versioned docs.
- Plain HTML: paste as is.
- Map the `--dh-*` sets to your tokens; keep component selectors under `.dh`.

## Acceptance checks

- [ ] The theme button switches the whole demo and the choice survives a reload.
- [ ] Choosing v3.1 changes the chip and the crumb and shows the older-version note; "Go to v3.2" clears it.
- [ ] Product and version menus work with arrow keys, Esc and outside clicks; only one is open.
- [ ] With the product menu, the version menu and the breadcrumb deleted, search, links, theme and the phone menu still work.
- [ ] `/` focuses search; submitting says nothing was searched.
- [ ] Under 960px Menu opens a sheet that traps focus, locks scroll and closes on Esc.
- [ ] With scripting off every link is reachable.
- [ ] Text passes 4.5:1 in both themes.
- [ ] No horizontal scroll from 320px to 1920px.
