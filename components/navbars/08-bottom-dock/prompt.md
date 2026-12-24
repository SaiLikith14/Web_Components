# Bottom Dock navbar

Build the main navigation for Pace, a running app, mobile first. On phones it is a deep navy tab bar along the bottom edge: five tabs (Today, Runs, Plan, Clubs, Profile), each an inline SVG icon over a short label, with a coral pill sliding behind the active icon. From 768px it lifts off the edge into a floating dock, centred above the bottom of the viewport, where icons near the pointer swell and rise like a desktop dock.

## Composition

- `<header class="dk">` is `position: fixed` at the bottom. It holds a skip link, the dock, and `<nav aria-label="Main">` with the tab list and one indicator element.
- Mobile (under 768px): the dock spans the width with 20px top corners and bottom padding of `max(8px, env(safe-area-inset-bottom))`. Five equal tabs (`flex: 1 1 0`), each at least 64px tall: a 56 by 32px icon box, then a 12px label. The wordmark is hidden here.
- Desktop (768px and up): the header is a full-width, click-through strip 24px above the bottom; the dock inside is `fit-content`, centred, 24px radius, 8px 12px padding. It starts with the Pace wordmark (a coral stride mark plus "Pace") behind a 1px divider, then five 80px tabs, at least 68px tall.
- The sample page above holds one panel per tab, with real photographs and text so the bar can be judged in use. Bottom padding keeps content clear of the bar, and `scroll-padding-bottom` keeps anchors clear too.

## Art direction

- Tokens with the `dk` prefix: page oklch(96.5% 0.008 255), page ink oklch(27% 0.04 262), page muted oklch(47% 0.025 260), blocks oklch(91% 0.012 255), navy oklch(23% 0.05 262), divider oklch(37% 0.05 262), text oklch(97% 0.008 255), slate labels oklch(79% 0.025 255), coral oklch(73% 0.16 32), ink on coral oklch(22% 0.05 262), focus oklch(86% 0.1 40), shadow oklch(23% 0.05 262 / 0.28).
- Sora 500 to 700. Labels 12px medium, active label semibold white, wordmark 18px bold at -0.03em.
- Icons: 24px (26px on desktop), 1.8 stroke, round caps, `currentColor`.
- Mobile active state: a 56 by 32px coral pill behind the icon, the icon in navy. Desktop: the icon turns coral and the marker becomes a 24 by 3px coral bar under the tab.
- The desktop dock floats on one soft navy shadow; no border.

## Interaction

- Indicator: one element a fifth of the nav wide, moved with `translateX(calc(var(--dk-i) * 100%))` over 340ms on `cubic-bezier(0.3, 0.75, 0.2, 1)`.
- Tabs: the script upgrades the links to the tabs pattern. Click, Enter or Space selects; ArrowLeft and ArrowRight move and select with wrap-around; Home and End jump. Only the selected tab is in the tab order; the others are `tabindex="-1"`. Inactive panels get `hidden`.
- Magnification (desktop, mouse only): on `pointermove`, each icon's distance d to the pointer gives `f = max(0, 1 - (d / 150)^2)`; the icon gets `scale(1 + 0.5f)` and `translateY(-10f px)`, origin at its bottom, batched in `requestAnimationFrame` through `--dk-s` and `--dk-y`. Transitions run at 90ms while the pointer moves and 240ms when it leaves. Layout never changes.
- Press: the icon dips to 0.92 scale. Hover brightens the label.

## Accessibility and fallbacks

- Skip link to `#main` first, fixed top-left and visible on focus.
- With scripting: `tablist` labelled "Pace sections", `tab`s with `aria-selected` and `aria-controls`, `tabpanel`s labelled by their tab and focusable.
- Focus ring: 2px light coral, inset 2px, instant. Every tab is at least 64px tall.
- Reduced motion: no slide, no magnification, no press.
- Without JavaScript the tabs are anchor links with `aria-current="page"` on Today, all five panels show stacked, and each link jumps to its panel.
- Labels pass 4.5:1 on navy.

## Content

Pace, the five tab names and every panel line ("Sample: an easy 5 km is planned for this evening") are placeholders.

## Dependencies

Google Fonts: Sora (500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: if tabs are routes, render plain links with `aria-current` and let the router change pages; keep the indicator index in state. If they swap in-page views, keep the tabs pattern. Attach the magnifier in an effect with cleanup.
- Vue: the same, with a reactive index and `:aria-selected`.
- Plain HTML: paste as is.
- Map the `--dk-*` tokens to your theme, keep selectors under `.dk`, and add the bottom padding to your page wrapper.

## Acceptance checks

- [ ] At 390px the bar sits on the bottom edge with five tabs, clear of the home indicator.
- [ ] At 1440px it floats as a centred dock with the wordmark.
- [ ] Tapping or clicking a tab slides the coral marker and swaps the panel.
- [ ] Arrow keys, Home and End move between tabs.
- [ ] On desktop, icons near the pointer grow and lift without shifting layout.
- [ ] Reduced motion removes slide and magnification.
- [ ] With scripting off every link reaches its panel.
- [ ] Page content is never hidden behind the bar.
