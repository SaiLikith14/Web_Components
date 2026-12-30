# Hidden Photo

Two photos and two headlines in the same place. The first pair floats on calm water. The cursor parts the water like liquid and shows the second pair underneath, and then the water closes again. Scrolling dives right through.

**Good for:** the opening of a site with something to reveal: snorkel and dive trips, an aquarium, a restoration, a before and after, a product and its inside.

## Use it

Copy `HiddenPhoto.tsx` and `HiddenPhoto.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { HiddenPhoto } from './HiddenPhoto';

<HiddenPhoto
  surface={{ src: '/sea.jpg', alt: 'A canoe on calm water, from above' }}
  below={{ src: '/turtle.jpg', alt: 'A turtle over a reef, from above' }}
  words={['Looks', 'empty']}
  hiddenWords={['Never', 'was']}
  text="Stroke the water."
  hiddenText="Small snorkel trips, from April to October."
  action={{ label: 'See the trips', href: '/trips' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `surface`, `below` | `{ src, alt, srcSet, focus, zoom }` | sample | The photo on top and the one it hides. `focus` is the part to keep in view, 0 to 1. |
| `words`, `hiddenWords` | `string[]` | sample | One string per line. Use the same number of lines in both, up to about 6 letters each. |
| `text`, `hiddenText` | text | sample | One sentence for each side. |
| `brand`, `action` | `{ label, href }` or `null` | sample | Name at the top left, button at the bottom right. |
| `links` | `{ label, href }[]` | two | Links at the top right. |
| `hint` | `string` | Scroll to dive | Shown until the dive begins, on wide screens. |
| `ink`, `hiddenInk` | CSS colour | `#06363a`, `#ffe6bd` | The type on the surface and underneath. |
| `reach` | `number` | `1` | Size of the opening, 0.3 to 3. |
| `closing` | `number` | `2.6` | Seconds until the water has closed again. |
| `dive` | `number` | `1.2` | Screens of scrolling for the dive. `0` keeps the section one screen high. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Both photos work best from the same viewpoint, such as straight from above.
- It never stands still: when nobody touches the water, an opening wanders over the hidden photo by itself. Light moves over the reef and the fins paddle slowly. That paddling is made for a subject in the middle of the photo.
- On a phone a finger opens the water, and normal scrolling still works.
- Photos from another server must allow cross-origin use (CORS). Unsplash does. Otherwise both photos are shown one below the other.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- Both headlines are real text for search engines and screen readers. With reduced motion, without JavaScript or without WebGL 2, the two photos stand below each other with their words.
- The typefaces are Dela Gothic One and Onest (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: the canoe by [nath_lays](https://unsplash.com/@nath_lays), the turtle by [ruizra](https://unsplash.com/@ruizra). The brand and texts are samples.
