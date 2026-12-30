# Matchboxes

Your projects as old matchboxes on a dark wooden table, the kind that bars and hotels used to give away. A match is struck and burns. Scrolling carries it from box to box, its light finds the next label, and the box slides open with real matches inside. With a mouse, the visitor holds the match.

**Good for:** studios, photographers, restaurant and hotel groups, portfolios with a handful of projects.

## Use it

Copy `Matchboxes.tsx` and `Matchboxes.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { Matchboxes } from './Matchboxes';

<Matchboxes
  title="Our restaurants"
  boxes={[
    { name: 'Harbour', text: 'Fish, straight from the boat next door.', link: { label: 'Book a table', href: '/harbour' }, photo: '/harbour.jpg', color: '#1c4fa8' },
    { name: 'Hillside', text: 'Wood fire and a long view.', link: { label: 'Book a table', href: '/hillside' }, photo: '/hillside.jpg', color: '#b3202c' },
  ]}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `boxes` | four samples | Two to eight. `name`, a short `text`, a `link`, a wide `photo` for the label, and the `color` of cardboard and match heads as six hex digits. |
| `title` | `Places we helped light up` | Small heading at the top left. |

The photos must allow use from other sites (CORS).

## Good to know

- Photos with one clear subject read best in the warm light.
- A click on a box goes to it. A click on the open box follows its link.
- Tab moves to the link of the next box and carries the match there.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is a grid of the projects with photos, texts and links.
- The typefaces are Yesteryear (Apache License) and Proza Libre (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [visuallaurence](https://unsplash.com/@visuallaurence), [rgaleriacom](https://unsplash.com/@rgaleriacom), [chrisbair](https://unsplash.com/@chrisbair) and [heftiba](https://unsplash.com/@heftiba). Table, boxes, matches and flame are drawn. The projects are made up.
