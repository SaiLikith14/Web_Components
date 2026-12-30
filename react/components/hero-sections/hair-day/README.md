# Hair Day

A hero with a shaggy highland cow. Its fringe is made of more than eight thousand hairs that you can comb with the pointer. Hold the button to blow-dry it. Comb far enough and two eyes look back at you.

**Good for:** a barber, a groomer, a hair product, or any brand that can laugh.

## Use it

Copy `HairDay.tsx` and `HairDay.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { HairDay } from './HairDay';

<HairDay
  title="Bad hair day?"
  text="Walk in shaggy. Walk out a little less shaggy."
  action={{ label: 'Book a haircut', href: '/book' }}
/>
```

## Your own animal

```tsx
<HairDay
  photo={{
    src: '/dog.png',
    alt: 'A dog with long hair',
    span: [0.1, 1],
    hair: [0.5, 0.3, 0.2, 0.12],
    eyes: [[0.4, 0.38, 0.03], [0.6, 0.38, 0.03]],
  }}
/>
```

- **Photo:** the animal looks at the camera. A transparent background is easiest. A light grey or white sky works too, as long as the fur is brown, red or dark.
- `span`: the top of the head, and the lowest line that may be shown.
- `hair`: the middle of the hair, then half its width and half its height.
- `eyes`: the middle of each eye and half its width. Leave it out to show no eyes.
- `solid`: pale parts that are not sky, such as a nose. Middle and half size, four at most.

All numbers are parts of the photo, from 0 to 1.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `ReactNode` | sample | The heading and one sentence. |
| `action` | `{ label, href }` | sample | The button. |
| `photo` | `HairPhoto` | sample | The animal. |
| `colors` | `[wall, type]` | lavender, dark brown | The colours. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Keep the title to about 13 letters, so that it fits on one line.
- On touch screens, a finger combs while the page can still be scrolled.
- While nobody combs, a breeze moves the fringe.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the cow standing still, and so will you when you test.
- Without JavaScript or WebGL 2, the photo stands on the coloured wall.
- The typefaces are Chango and Work Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [nimisha_mekala](https://unsplash.com/@nimisha_mekala). The eyes are drawn. The barber shop is a sample.
