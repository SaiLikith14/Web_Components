# Folding Screen

A range of products, printed on the leaves of a tall folding room screen. It stands folded up, opens on load, and then swings one leaf after another flat to face the visitor as they scroll. The room takes the colour of the product in front, and the polished floor reflects it. A mouse can also pull the screen along.

**Good for:** furniture, fashion, posters and art, plants, any range of three to nine products with upright photos.

## Use it

Copy `FoldingScreen.tsx` and `FoldingScreen.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { FoldingScreen } from './FoldingScreen';

<FoldingScreen
  title="New lamps"
  action="See the lamp"
  panels={[
    { name: 'Dot', price: '€90', text: 'For a desk.', href: '/dot', photo: { src: '/dot.jpg' }, wall: '#c9932a', ink: '#2b1a02' },
    { name: 'Arc', price: '€240', text: 'For a sofa.', href: '/arc', photo: { src: '/arc.jpg' }, wall: '#17594d', ink: '#ffffff' },
    { name: 'Pin', price: '€60', text: 'For a wall.', href: '/pin', photo: { src: '/pin.jpg' }, wall: '#7a9fa3', ink: '#0c1f22' },
  ]}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `panels` | six chairs | Three to nine. See below. |
| `title` | `Take a seat` | Stands behind the screen. Keep it under 16 letters. |
| `action` | `See the chair` | The words of the link on each panel. |
| `pace` | `0.75` | Screens of scrolling for each panel, 0.4 to 1.5. |

Each panel has a `name`, an optional `price` and `text`, a `href`, a `photo` with `src`, `srcSet` and `at` (what stays in view, such as `50% 100%`), the colour of the room as `wall`, and the colour of the words as `ink`. Use upright photos, 2:3 or slimmer, with the product low and a plain wall above it, because the words stand there.

## Good to know

- Each panel is one real link. A click on a folded panel brings it to the front, and a click on the front panel follows the link. Tab does the same as scrolling.
- The 3D is plain CSS, so it needs no WebGL.
- With reduced motion or without JavaScript, the panels are a row that scrolls sideways.
- The typeface is Darker Grotesque (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [xcrap](https://unsplash.com/@xcrap), [whoishaleylawrence](https://unsplash.com/@whoishaleylawrence), [ranurte](https://unsplash.com/@ranurte), [suchitpoojari](https://unsplash.com/@suchitpoojari), [asapbg](https://unsplash.com/@asapbg) and [kkalerry](https://unsplash.com/@kkalerry). Names, prices and texts are samples.
