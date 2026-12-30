# Red Stitches

A sentence is sewn into linen. At first the letters are only drawn on the cloth in blue. While the visitor scrolls, a needle goes from letter to letter and fills each one with red thread, stitch by stitch. The thread comes from a real spool in the corner, and the cloth is pulled together a little around every letter.

**Good for:** fashion, textiles, a workshop, a craft brand, or any promise that something is made with care.

## Use it

Copy `RedStitches.tsx` and `RedStitches.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { RedStitches } from './RedStitches';

<RedStitches
  title="Made slowly, by two hands"
  text="Shirts, sheets and tablecloths from a workshop of six people."
  action={{ label: 'See the workshop', href: '/workshop' }}
/>
```

No parent may have `overflow: hidden`, or the cloth will not stay in place while scrolling. Use `overflow: clip` instead.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The sentence, up to 60 letters. Three to six short words look best. Letters after the 64th are left out of the sewing. |
| `text`, `action` | `ReactNode`, `{ label, href }` | samples | Below the sentence, always visible. |
| `thread`, `cloth` | CSS colour | red, light blue | The button has the colour of the thread, with white text on it. |
| `spool` | `boolean` | `true` | The spool in the corner. Its photo is red, so leave it out with another thread colour. |
| `length` | `number` | `2` | How far the section scrolls, in screen heights. |
| `className`, `style` | | | Added to the section. |

## Good to know

- The sentence is a real `h2`. The needle reads its letters, sizes and line breaks from it, so your own typeface works too: set `--rs-display`. Bold letters look best, thin ones have no room for stitches.
- Letters are taken one by one, so scripts with joined letters, such as Arabic, are not suitable.
- Without JavaScript or WebGL 2 the sentence stands on the linen in the colour of the thread.
- Windows and macOS have a switch that turns animation off. For visitors who use it everything is already sewn and the section has normal height, and so it will be for you when you test.
- The typefaces are Sansita and Istok Web (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: linen by [loganvoss](https://unsplash.com/@loganvoss), spool by [zulfugarkarimov](https://unsplash.com/@zulfugarkarimov).
