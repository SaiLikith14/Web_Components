# First Squeeze

An opening screen for something with flavours. A close photo of cut fruit fills the screen, wet and moving. Scroll, or press a flavour, and the next fruit bursts out of the core in fingers of juice and flying drops. The name is part of the flesh: it bends with it, and it is always as wide as the page. A pointer dents the fruit, and a tap runs through it as a ring.

**Good for:** juice and other drinks, ice cream, tea, cosmetics, any product in two to five varieties.

## Use it

Copy `FirstSqueeze.tsx` and `FirstSqueeze.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { FirstSqueeze } from './FirstSqueeze';

<FirstSqueeze
  title="Pressed this morning"
  action="Order"
  flavours={[
    { name: 'ORANGE', line: 'Seven oranges.', price: '€4', href: '/orange', ink: '#3a1500', photo: { src: '/orange.jpg', core: [0.5, 0.5], zoom: 1.6 } },
    { name: 'LEMON', line: 'For the brave.', price: '€4', href: '/lemon', ink: '#2c2600', photo: { src: '/lemon.jpg', core: [0.4, 0.5], zoom: 1.8 } },
  ]}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `flavours` | three | Two to five. See below. |
| `title` | sample | The words on the round sticker. |
| `action` | `Add to basket` | The words on the button. |
| `pace` | `1.1` | Screens of scrolling for each change, 0.6 to 2. |

Each flavour has a `name` of up to 12 letters, a `line`, an optional `price` and `href`, the colour of the letters as `ink`, and a `photo` with `src`, `srcSet`, `core` (the centre of the fruit, in parts of the photo) and `zoom` (1 is as high as the screen, 1.5 to 1.8 works best).

Use a close photo of a cut fruit, at least 2000 pixels wide. Where the photo ends, the other side of the fruit continues. Choose an `ink` that stands out well. Photos from another server must allow cross-origin use (CORS); Unsplash does.

## Good to know

- The flavour buttons are real buttons, and scroll and buttons always agree.
- With reduced motion, without JavaScript and without WebGL 2, the photo stands still and the buttons change it at once.
- The typeface is Anybody (SIL Open Font License), from Google Fonts. It has a width axis, which is how short and long names become equally wide. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence: lime by [pegah_mz](https://unsplash.com/@pegah_mz), grapefruit by [santonii](https://unsplash.com/@santonii), kiwi by [abushihabmarey](https://unsplash.com/@abushihabmarey). The products and prices are samples.
