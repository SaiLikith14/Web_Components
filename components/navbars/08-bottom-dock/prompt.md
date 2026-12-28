# Bottom Dock navbar

Build the main navigation for Pace, a running app, mobile first. On phones it is a deep navy bar along the bottom edge: five links (Today, Runs, Plan, Clubs, Profile), each an inline SVG icon over a short label, with a coral pill sliding behind the active icon. From 768px the same bar stands at the top of the page, with the wordmark on the left and each icon beside its label, and the coral pill lies behind the whole current link. Icons near the pointer swell a little, like a desktop dock.

## Composition

- `<header class="dk">` holds a skip link, the bar, and `<nav aria-label="Main">` with the list and one indicator element. It is `position: fixed` at the bottom on phones and `position: sticky; top: 0` from 768px.
- Mobile (under 768px): the dock spans the width with 20px top corners and bottom padding of `max(8px, env(safe-area-inset-bottom))`. Equal places, each at least 64px tall: a 56 by 32px icon box, then a 12px label that may take two or three lines. The wordmark is hidden here.
- Laptops (768px and up): a solid navy bar across the page. The wordmark (a coral stride mark plus "Pace") is a link on the left; the links stand on the right, icon beside a 15px label.
- The room under the page for the phone bar is body padding in the nav's own CSS. The sample page holds one section per link, with real photographs and text so the bar can be judged in use.

## Art direction

- Tokens with the `dk` prefix: page oklch(96.5% 0.008 255), page ink oklch(27% 0.04 262), page muted oklch(47% 0.025 260), blocks oklch(91% 0.012 255), navy oklch(23% 0.05 262), text oklch(97% 0.008 255), slate labels oklch(79% 0.025 255), coral oklch(73% 0.16 32), ink on coral oklch(22% 0.05 262), focus oklch(86% 0.1 40).
- Sora 400 to 700. Labels 12px on phones and 15px on laptops, the active label semibold, wordmark 22px bold.
- Icons: 1.8 stroke, round caps, `currentColor`.
- Phones: a 56 by 32px coral pill behind the icon, the icon in navy, the label white. Laptops: the pill fills the whole link, icon and label in navy on coral.

## Interaction

- Indicator: one element moved with `translateX(var(--dk-x))` and sized by `--dk-w`, both measured from the current link, so names of any length work. It slides over 340ms.
- Pages or tabs: normal links go to their page. When every link points at a section that exists on the same page (`href="#dk-runs"`), the script upgrades them to the tabs pattern: click, Enter or Space selects; arrows move and select with wrap-around; Home and End jump; inactive sections get `hidden`.
- Magnification (laptops, mouse only): on `pointermove`, each icon's distance d to the pointer gives `f = max(0, 1 - (d / 150)^2)` and the icon gets `scale(1 + 0.3f)`, batched in `requestAnimationFrame` through `--dk-s`. Layout never changes.
- Press: the icon dips to 0.92 scale. Hover brightens the label.

## Accessibility and fallbacks

- Skip link to `#main` first, fixed top-left and visible on focus.
- As tabs: `tablist`, `tab`s with `aria-selected` and `aria-controls`, `tabpanel`s labelled by their tab and focusable. As pages: a plain list of links with `aria-current="page"`.
- Focus ring: 2px light coral, inset 2px, instant. Every link is at least 48px tall, 64px on phones.
- Reduced motion: no slide, no magnification, no press.
- Without JavaScript the links work as anchors, the current one keeps its coral pill, and all sections show stacked.
- Labels pass 4.5:1 on navy, and navy on coral.

## Content

Pace, the five names and every line of the sample page are placeholders. To make it yours, type over the names, put your page addresses in `href`, move `aria-current="page"`, and swap the icons. Three to six links fit on a phone.

## Dependencies

Google Fonts: Sora (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: if tabs are routes, render plain links with `aria-current` and let the router change pages; measure the current link in a layout effect. If they swap in-page views, keep the tabs pattern. Attach the magnifier in an effect with cleanup.
- Vue: the same, with a reactive index and `:aria-selected`.
- Plain HTML: paste as is.
- Map the `--dk-*` tokens to your theme, and keep selectors under `.dk`.

## Acceptance checks

- [ ] At 390px the bar sits on the bottom edge with five links, clear of the home indicator.
- [ ] At 1024px and 1440px it is a bar at the top with the wordmark and all links, and it stays there while you scroll.
- [ ] Tapping or clicking a tab slides the coral pill and swaps the section.
- [ ] With the sample page deleted the links still work and the pill still marks the current one.
- [ ] Arrow keys, Home and End move between tabs.
- [ ] On laptops, icons near the pointer grow without shifting layout.
- [ ] Reduced motion removes slide and magnification.
- [ ] With scripting off every link reaches its panel.
- [ ] Page content is never hidden behind the bar.
