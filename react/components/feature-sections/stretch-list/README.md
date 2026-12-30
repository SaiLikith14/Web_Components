# Stretch List

A list whose words are made of rubber. The open row pulls its word tall and opens its photo wide, and all the other rows squeeze together. Then it springs on to the next.

**Good for:** the parts of a product, services, steps, or a menu of a few things.

## Use it

Copy `StretchList.tsx` and `StretchList.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { StretchList } from './StretchList';

<StretchList
  title="Six parts. Everything else is air."
  action={{ label: 'Build yours', href: '/build' }}
  rows={[
    { word: 'Grips', text: 'Cork, wound by hand.', src: '/grips.jpg', alt: 'Orange handlebar grips' },
    { word: 'Hub', text: 'Turned from one block.', src: '/hub.jpg', alt: 'Golden wheel hub' },
    // four to seven rows
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` | sample | One short line at the top. |
| `action` | `{ label, href }` | sample | The button. |
| `rows` | `StretchRow[]` | sample | Four to seven rows. |
| `colors` | `[wall, type, open]` | turquoise, dark red, red | The colours. `open` is the word of the open row. |
| `length` | `number` | `1` | Length of the scroll, 0.5 to 4. |
| `className`, `style` | | | Added to the section. |

A **row** has `word`, `text`, `src` and `alt`, and optional `srcSet` and `focus` (a CSS `object-position`).

## Good to know

- Scrolling opens the rows in order. With a mouse, pointing at a row opens it. On touch screens, a tap goes to it.
- Words of three to seven letters look best. Each row needs a different word.
- Keep each text under 12 words, so that it fits next to the photo on phones.
- The words use a typeface that can really get narrower and wider. With another typeface they are only scaled.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- With reduced motion or without JavaScript, every row is open and nothing moves.
- The typeface is Archivo (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [danielcgold](https://unsplash.com/@danielcgold), [nicoli_](https://unsplash.com/@nicoli_), [mitchel3uo](https://unsplash.com/@mitchel3uo), [markuswinkler](https://unsplash.com/@markuswinkler), [opticonor](https://unsplash.com/@opticonor) and [bilal_ayadi](https://unsplash.com/@bilal_ayadi). The bicycle maker is a sample.
