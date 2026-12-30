# Product Blueprint

A feature section with a product you can examine: one half is an ink drawing, the other half is the real thing. Drag the line between the two, take the product apart, turn it, and press a part to read what it does.

**Good for:** kitchen and home products, tools, bikes, audio, watches, furniture, hardware launches.

## Use it

Copy `ProductBlueprint.tsx` and `ProductBlueprint.css` into the same folder of your project, then install three.js:

```
npm install three
npm install -D @types/three
```

```tsx
import { ProductBlueprint } from './ProductBlueprint';

<ProductBlueprint title="Five parts and a flame" cta={{ label: 'Buy the coffee maker', href: '/buy' }} />
```

three.js is large, so load the section only when it is needed: `const ProductBlueprint = lazy(() => import('./ProductBlueprint'))`.

## Your own product

The coffee maker is a sample, built in code. Pass `parts` to show something else. A part can be any three.js object, also a mesh from a loaded GLTF model. One unit is a centimetre, y points up, and every part stands where it belongs in the finished product.

```tsx
const PARTS: BlueprintPart[] = [
  { name: 'Shade', fact: 'Spun steel', text: 'Turns in every direction.', lift: 6, make: () => new THREE.Mesh(new THREE.ConeGeometry(8, 9, 48), steel) },
  { name: 'Foot', fact: 'Cast iron', text: 'Heavy enough to stay put.', lift: -3, make: () => footFromModel.clone() },
];
```

Keep the array outside your component. The drawing, the outlines and the height are worked out from the shapes. Very dense models make a busy drawing, so use a light version. The section disposes of the geometry and materials when it goes away, so return fresh ones from `make`.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `children` | `string`, `ReactNode` | sample text | Heading and lead. |
| `cta` | `{ label, href }` or `null` | Buy the coffee maker | The main link. |
| `parts` | `BlueprintPart[]` | the coffee maker | `name`, `text`, `fact`, `lift`, `make`. |
| `paper`, `ink` | CSS colour | `#f3d8d0`, `#560d17` | The drawing side and the type. |
| `tint` | CSS colour | `#e89a8b` | Fills the chosen part. |
| `backdrop` | CSS colour | `#7a1522` | Behind the real product. The metal reflects it. |
| `defaultSplit` | `number` | `0.5` | Where the line starts, 0 to 1. |
| `defaultApart` | `number` | `0` | How far apart it starts, 0 to 1. |
| `labels` | object | English | `apart`, `split`, `whole`, `height`. |
| `onSelect` | `(part, index) => void` | none | Runs when a part is chosen or closed. |
| `className`, `style` | | | Added to the section. |

Your own typeface: delete the `@import` line and set `--pb-font`.

## Good to know

- It draws only while something changes.
- Keyboard: the parts are buttons, the line and the slider move with the arrow keys. With reduced motion every change is immediate.
- Without WebGL the heading, the list of parts and the button remain.
- three.js is MIT licensed. The typeface is Darker Grotesque (SIL Open Font License), from Google Fonts.
