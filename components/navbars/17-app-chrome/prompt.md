# App Chrome navbar

Build the top bar of Fieldwork, a CRM for small teams. It is working chrome, not marketing: a workspace switcher on the left, four primary links (Inbox, Deals, Contacts, Reports), a search field, a notifications bell with a red unread count, and an account menu. The three popovers behave as one system: only one is open at a time, Esc and outside clicks close them, and focus always lands back on the control that opened it. Quiet greys, one blue, and red reserved for the count.

## Composition

- Sticky `<header class="ac">`, white, with a 1px rule under it. The bar is capped at 1440px, at least 60px tall, 16px side padding, 8px gaps.
- 900px and up, left to right: the workspace switcher (a 32px blue initial tile, the workspace name, a chevron); `<nav aria-label="Main">` behind a 1px divider; the search field (up to 280px, pushed right; it gives way first when the names are long); the bell; the account avatar (32px circle with initials).
- Under 900px: a menu button, the workspace tile with its name (only the first word under 480px), then a search icon, the bell and the avatar on the right. Menu drops a sheet under the bar with the links as 48px rows; the search icon drops a row with the field. Popover panels span the bar with 12px insets.
- Popovers: workspaces (three sample workspaces and "Create a workspace"), notifications (360px: title, Mark all read, four sample items, "Sample notifications"), account (name, email, Profile, Preferences, Keyboard shortcuts, Sign out).

## Art direction

- Tokens with the `ac` prefix: app background oklch(97.2% 0.003 250), bar and panels oklch(100% 0 0), surface oklch(95.6% 0.004 250), hover oklch(93.6% 0.005 250), rule oklch(90% 0.005 250), text oklch(25% 0.012 255), muted oklch(48% 0.012 255), blue oklch(52% 0.18 255), soft blue oklch(94.5% 0.03 255), red oklch(52% 0.2 27) with near-white text.
- Public Sans 400 to 700. Bar text 15px, current link semibold, panel titles 15px bold, meta 13px muted.
- The current link is a soft blue capsule with blue text. Hover is a grey capsule.
- Red appears only on the count: a pill at the bell's corner with a 2px white ring.
- Unread notifications are semibold with a 3px blue inset edge; read ones are muted. Panels are 12px-radius white with a 1px rule, no shadow.

## Interaction

- Popovers are `<details>` disclosures, enhanced: opening one closes the others and the narrow sheets; ArrowDown on a summary opens it and focuses the first item; arrows, Home and End move inside; focus leaving closes it. Panels fade and drop 4px over 140ms.
- Workspace: choosing one moves the check, updates the tile and name from the text in the list, closes the panel and announces "Switched to Harbor Studio".
- Notifications: opening an unread item marks it read and lowers the count; Mark all read clears them, hides the badge, disables itself and announces it. The bell's hidden label tracks the count.
- Account links and notifications only announce what would happen in the demo. Search submits nowhere and says so in a toast.
- Narrow sheets: 160ms fade and slide; outside taps, Esc, choosing a link, focus leaving or widening past 900px close them.

## Accessibility and fallbacks

- Skip link to `#main` first, visible on focus. Summaries carry hidden text ("switch workspace", "Notifications, 3 unread", "Account"); unread rows say "Unread". Toasts use `role="status"`.
- Esc closes whatever is open and returns focus to its summary or button.
- Focus rings: 2px blue, instant. Targets at least 44px.
- Reduced motion: no fades, slides or press.
- Without JavaScript the popovers still open natively, links and search show on every width (wrapping under the bar on phones), and Mark all read stays hidden.

## Content

Fieldwork, the workspaces, the person, email, notification text and times are placeholders, labelled "Sample" where they stand in for data. To make it yours, type over the links and move `aria-current="page"`; the names of the workspaces are written once, in the list. Not every product needs all three menus: delete the ones you do not use.

## Dependencies

Google Fonts: Public Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: lift "which popover is open" into one state value so only one can be open; drive the count from your notifications store and mark-read endpoint; use your router for links and workspace switching.
- Vue: a small composable for the open popover and the count.
- Plain HTML: paste as is.
- Map the `--ac-*` tokens to your design tokens, keep red only for counts, and keep selectors under `.ac`.

## Acceptance checks

- [ ] Opening any popover closes the others.
- [ ] Esc and outside clicks close them and focus returns to the opener.
- [ ] Switching workspace updates the tile, name and check.
- [ ] Mark all read removes the red badge and announces it.
- [ ] Under 900px links sit in a menu sheet and search opens from an icon.
- [ ] With scripting off every link is reachable.
- [ ] Every control is at least 44px with an instant blue focus ring.
- [ ] No horizontal scroll from 320px to 1920px.
