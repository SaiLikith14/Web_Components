# Long Zoom

One unbroken fall, driven by scrolling. The visitor starts at the whole Earth, 29,000 km up, and drops through cloud, a planted hill, a branch and a bean, down to a cup of coffee that lands in exactly the place where the Earth was. Large words come up out of the depth and pass by, and a counter shows the distance.

**Good for:** the opening of a brand site, the story of where something comes from, a product launch, an annual report.

## Use it

Copy `LongZoom.tsx` and `LongZoom.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LongZoom } from './LongZoom';

<LongZoom
  brand={{ label: 'Low Orbit Coffee', href: '/' }}
  scenes={[
    { src: '/earth.jpg', alt: 'The whole Earth', words: ['Every cup', 'starts up here'], text: 'Look for the warm band.', distance: 29000000, disc: { x: 0.5, y: 0.5, r: 0.228 }, air: 'glow' },
    { src: '/clouds.jpg', alt: 'Ridges under cloud', words: ['Down through', 'the weather'], distance: 11000, focus: [0.62, 0.5] },
    { src: '/cup.jpg', alt: 'A cup of coffee', words: ['And down', 'to you'], distance: 0, disc: { x: 0.49, y: 0.515, r: 0.245 }, air: 'steam' },
  ]}
  action={{ label: 'Order the first bag', href: '/order' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `scenes` | `ZoomScene[]` | six | Two or more, from far to near. See below. |
| `brand`, `shortcut` | `{ label, href }` or `null` | sample | The two links at the top. They stay in view. |
| `action` | object or `null` | sample | Button in the last scene, with an optional `note`. |
| `hint` | `string` | Scroll to fall | Shown until the fall begins. |
| `pace` | `number` | `1.5` | Screens of scrolling for each scene. |
| `depth` | `number` | `6` | How far each dive goes, 2 to 12. |
| `locale` | `string` | `en-US` | Writes the counter in that language. |
| `ink` | CSS colour | `#fff6e8` | The type and the button. |
| `className`, `style` | | | Added to the section. |

A scene has `src`, `alt`, `words` (two short lines), and optional `life` (what moves while nobody scrolls: `clouds`, `shadows`, `breeze` or `heat`), `srcSet`, `text`, `distance` in metres, `focus` (the point to dive into, 0 to 1), `disc` and `air`. Use `disc` for a round subject on black, such as a planet, a plate or a watch: give the centre and radius as parts of the photo, and all discs are drawn at the same size and place.

## Choosing photos

- Sharp, landscape, at least 1920 pixels wide. Choose a calm centre, because the next photo appears there.
- They work best when each one could really lie inside the one before.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.

## Good to know

- It never stands still: the Earth flies in on load and turns, clouds drift, shadows cross the hill, leaves stir, smoke rises and the coffee turns. Letters arrive and leave one by one.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- It follows the normal scroll bar and never takes scrolling over.
- Links in a scene can be reached with Tab, and the page scrolls to them.
- With reduced motion, and without JavaScript, the scenes stand below each other as full photos with their text.
- Without WebGL 2 the photos fade and grow with CSS instead.
- The typefaces are Gilda Display and Albert Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: the Earth by [NASA](https://unsplash.com/@nasa), clouds by [antonme](https://unsplash.com/@antonme), the hill by [jaume_galofre](https://unsplash.com/@jaume_galofre), cherries by [egorghetto](https://unsplash.com/@egorghetto), beans by [nate_dumlao](https://unsplash.com/@nate_dumlao), the cup by [matthiasthijsen](https://unsplash.com/@matthiasthijsen). The brand, texts and price are samples.
