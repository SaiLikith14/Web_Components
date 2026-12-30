# Magnetic Island

A floating navigation bar that behaves like a drop of liquid. Its edge swells towards the pointer, the bag bead fuses with it, a coloured drop runs behind the item you point at, and the bar pours open to show the links.

**Good for:** shops, travel and leisure, food brands, studios, any site with four to six main pages.

## Use it

Copy `MagneticIsland.tsx` and `MagneticIsland.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { MagneticIsland } from './MagneticIsland';

<MagneticIsland
  brand="Tidemark"
  items={[
    { label: 'Swim', links: [{ label: 'Suits', note: 'Cut for long days', href: '/suits' }] },
    { label: 'Tides', href: '/tides', current: true },
  ]}
  action={{ label: 'Bag', badge: count, onClick: openBag }}
/>
```

It floats at the top of the window. Leave about 110px free at the top of your page. To place it inside a box instead, add a class with `position: absolute`.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `brand`, `brandHref` | `ReactNode`, `string` | `Tidemark`, `#` | Name or logo, and where it leads. |
| `items` | `IslandItem[]` | four | `label`, and either `href` or `links`. Also `picture` (`src`, `alt`) and `current`. |
| `action` | object or `null` | Bag | The bead: `label`, `icon`, `href` or `onClick`, `badge`. It jumps when `badge` goes up. |
| `skin` | CSS colour | `#fffdf5` | The liquid. |
| `ink` | CSS colour | `#0d2b2e` | Text and icons. |
| `accent` | CSS colour | `#ffcf24` | The drop behind the active item. Keep the ink readable on it. |
| `magnet` | `number` | `1` | How far the edge reaches for the pointer, 0 to 2. |
| `bounce` | `number` | `1` | 0.5 is thick like honey, 1.5 is lively. |
| `menuLabel` | `string` | `Menu` | The button on narrow screens. |
| `className`, `style` | | | Added to the header. |

Your own typeface: delete the `@import` line and set `--mi-font`.

## Good to know

- Each link in a menu is `{ label, href, note }`.
- Below 760px of its own width the items move into one sheet that opens from the same drop.
- Keyboard: Tab, Enter or Space to open, Tab into the links, Escape to close.
- The outline is drawn with SVG and moves only while something happens. With reduced motion it keeps its shape and opens at once.
- Without JavaScript a plain bar with the main links shows.
- On React 18, replace `inert={!on}` with `{...(!on && { inert: '' })}`.
- The typeface is Gabarito (SIL Open Font License), from Google Fonts. `demo.tsx` and `demo.css` show it on a page; you do not need them.
