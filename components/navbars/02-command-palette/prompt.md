# Command Palette navbar

Build the top bar of Tally, an analytics SaaS. It is compact and dark: a tally-mark logo, four quiet links, a search pill reading "Search or jump to" with a Ctrl K hint (Cmd K on Mac), a Sign in link and one mint "Start free" button. Newcomers press the button; people who know the product press a shortcut, type three letters and land. The palette lights each matched letter in mint, so you see why a result matched.

## Composition

- Sticky `<header class="cp">` with a 1px rule under it. The bar is capped at 1200px, centred, at least 64px tall, 16px side padding.
- 768px and up: logo and wordmark, `<nav aria-label="Main">` with Dashboards, Reports, Integrations, Pricing, then the pill, Sign in and Start free. The pill takes the room that is left: when it gets narrow, container queries drop the key hint first and then the words, so the links never do.
- Under 768px: logo left; the pill shrinks to a 44px round search icon (label and hint visually hidden) beside Start free and a Menu button. The links and Sign in move into a sheet that drops from under the bar, one 52px row each.
- The palette is a native `<dialog>`, 640px wide, 96px from the top (12px on phones): an input row, results grouped under Pages and Actions, and a footer with key hints and "Sample destinations".

## Art direction

- Tokens with the `cp` prefix: page oklch(17% 0.006 250), bar oklch(21% 0.007 250), dialog oklch(23% 0.008 250), surface oklch(26% 0.008 250), raised oklch(31% 0.01 250), rule oklch(35% 0.01 250), text oklch(96% 0.004 250), muted oklch(74% 0.01 250), mint oklch(86% 0.14 166), ink on mint oklch(23% 0.04 166), scrim oklch(10% 0.01 250 / 0.62).
- Onest 400 to 700. Body 15px, wordmark 20px bold at -0.02em, palette input 17px.
- Mint is rationed: Start free, the logo, a 2px bar under the current link, the selected result's left edge and icon, matched letters, the input underline and focus rings.
- The pill is fully rounded with a 1px rule. Keys are small `<kbd>` caps with a 2px bottom edge. The palette has a hairline edge and no drop shadow; the scrim separates it.

## Interaction

- Open: click the pill, or press Ctrl K, Cmd K, or `/` outside a text field. Ctrl or Cmd K again closes. Opening clears the query, lists everything, selects the first result and focuses the input, with a 160ms fade, 8px drop and 0.98 scale.
- Filter: a substring match ranks highest, with a bonus at a word start; otherwise letters must appear in order, scored by runs and word starts. Hidden keywords help ("people" finds Invite a teammate). Results sort by score within their group.
- Up and Down move and wrap, Enter goes, Esc closes. Pointer movement selects, click goes.
- A page result goes to its address, like any link. In this sample the addresses are anchors, so `aria-current` moves and a toast says "Demo: jumped to Reports". An action closes the palette and says what it would do.
- Empty state: "No matches for" plus the query, and a suggestion.
- Sheet: Menu toggles it with a 180ms fade and slide; Esc, a tap outside, choosing a link, tabbing out or widening past 768px close it.

## Accessibility and fallbacks

- A skip link to `#main` comes first and appears instantly on focus.
- The input is a `combobox` with `aria-controls`, `aria-activedescendant` and `aria-autocomplete="list"`; results are `option`s in labelled `group`s inside a `listbox`. A hidden live region announces the count or "No matches".
- Focus returns to the opener. Page scroll is locked while the palette is open.
- Focus rings are 2px mint, instant. Targets are at least 44px.
- Reduced motion: no dialog animation, sheet slide or press.
- Without JavaScript the pill is a link to `#search`, the links show on desktop and wrap into a scrolling row on mobile, and Menu stays hidden.

## Content

The Tally name, the four links and the palette entries are placeholders. The palette says "Sample destinations". To make it yours, type over the links and move `aria-current="page"`; the places the palette can find are links in the HTML, in `[data-cp-items]`, each with its address, its group and a few extra search words.

## Dependencies

Google Fonts: Onest (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: build the item list from your routes plus registered actions, render options from state, register the global key listener in an effect with cleanup, and use `router.push` instead of the hash.
- Vue: a composable that owns the query, results and active index.
- Plain HTML: paste as is and edit the links in `[data-cp-items]`.
- Map the `--cp-*` tokens onto your dark theme tokens and keep every selector under `.cp`.

## Acceptance checks

- [ ] Ctrl K, Cmd K on Mac and `/` open the palette; `/` typed in a field does not.
- [ ] "rpt" finds Reports with R, P and T lit in mint.
- [ ] Up, Down, Enter and Esc work, and focus returns to the opener.
- [ ] A query with no hits shows the empty state and announces it.
- [ ] Groups appear only when they have results.
- [ ] Under 768px Menu opens the sheet; Esc and outside taps close it. Start free stays in the bar.
- [ ] At 1024px two longer names and one more link still fit in one row.
- [ ] With scripting off every link is reachable.
- [ ] No horizontal scroll from 320px to 1920px.
