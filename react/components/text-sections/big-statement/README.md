# Big Statement

Giant words cut from real cloth, on real denim. The lines slide in from opposite sides as the visitor scrolls, loose and flapping, and a needle sews them down one letter after another. At the end the whole statement lies flat, held by one long seam.

**Good for:** a promise or a motto in the middle of a page, repair services, fashion, craft, second-hand shops, workshops.

## Use it

Copy `BigStatement.tsx` and `BigStatement.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { BigStatement } from './BigStatement';

<BigStatement
  lines={['Wear it out.', 'Bring it in.', 'Take it home.', 'Again.']}
  text="We mend jeans, coats and anything else you refuse to give up on."
  action={{ label: 'Send us something', href: '/send' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `lines` | `string[]` | four | The statement. Three to five lines of up to about 14 letters. Each fills the width. |
| `cloths` | `{ src, scale }[]` | five | Flat photos of fabric. Every word takes the next one. A larger `scale` enlarges the weave. |
| `ground` | `{ src, scale }` | denim | The fabric underneath. |
| `thread` | CSS colour | `#5ccbff` | The seam, the small stitches and the frame of the button. |
| `text` | text | sample | One sentence at the bottom left. |
| `action` | `{ label, href }` or `null` | sample | The button. |
| `ink` | CSS colour | `#f6eee0` | The sentence and the button label. |
| `length` | `number` | `3.2` | Screens of scrolling for the whole seam. |
| `as` | `'h1'`, `'h2'`, `'h3'` | `'h2'` | Heading level. |
| `className`, `style` | | | Added to the section. |

## Good to know

- On a phone every line breaks in two, so the letters stay large.
- It never stands still: loose letters flap in a draught, folds move through the denim, and the lamp wanders, or follows the pointer.
- Scrolling back unpicks the seam.
- Heavy typefaces work best. Set `--bs-display` to use your own; the letters are cut from whatever it draws.
- Choose cloths that stand out from the ground and from the thread.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- The statement is a real heading for search engines and screen readers. With reduced motion, without JavaScript or without WebGL 2, the words are filled with the same cloth and stand still.
- The typefaces are Alfa Slab One and Karla (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: denim by [saifee_art](https://unsplash.com/@saifee_art), gingham by [graphicsstocks](https://unsplash.com/@graphicsstocks), yellow and orange weave by [marcusurbenz](https://unsplash.com/@marcusurbenz), cream felt by [safwan_thottoli](https://unsplash.com/@safwan_thottoli), green felt by [heathergreengreen](https://unsplash.com/@heathergreengreen). The texts are samples.
