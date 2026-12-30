# Mixed Animals

The children's book with cut pages, on a website. Four animals look at you, each cut into forehead, eyes and mouth. Drag a page, click it, or press the button, and you get an animal nobody has seen yet. The pages on the left put its name together: a gorilla's forehead, a kangaroo's eyes and an alpaca's mouth make a "Gogaca".

**Good for:** a zoo, a children's brand, a team page, a shop where things can be combined, or simply a page that should make people smile.

## Use it

Copy `MixedAnimals.tsx` and `MixedAnimals.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { MixedAnimals } from './MixedAnimals';

<MixedAnimals
  title="Nobody has seen this one yet"
  text="Turn the pages, or let the book decide."
  button="Mix again"
  animals={[
    { name: ['Go', 'ril', 'la'], src: '/gorilla.jpg', alt: 'A gorilla', eyes: [0.48, 0.47], zoom: [1.5, 1.6], color: '#ffc62e' },
    { name: ['Al', 'pa', 'ca'], src: '/alpaca.jpg', alt: 'An alpaca', eyes: [0.5, 0.38], zoom: [1.4, 1.6], color: '#ff7a59' },
    { name: ['Kan', 'ga', 'roo'], src: '/kangaroo.jpg', alt: 'A kangaroo', eyes: [0.5, 0.42], zoom: [1.4, 1.6], color: '#7fd1ae' },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading. |
| `text` | `ReactNode` | sample | One short sentence below it. |
| `button` | `string` | sample | The button that mixes all three parts. |
| `animals` | `{ name, src, alt, eyes, zoom, color }[]` | four samples | Three to eight. `name` has three pieces. |
| `start` | `[top, middle, bottom]` | `[2, 0, 1]` | The animals at the start, counted from 0. |
| `className`, `style` | | | Added to the section. |

## Your own faces

1. Take portraits that look straight into the camera, best on a dark background.
2. Set `eyes` to the point between the eyes, from 0 to 1 across and down the photo. All eyes then meet at the same height.
3. Change `zoom` until nose and mouth are in the lowest part. The two numbers are across and down, and a small difference between them does not show.

## Good to know

- Each half of each part is a real button, so the book also works with the keyboard. The new name is read aloud.
- Pages follow the finger, and a quick swipe throws them over. Scrolling up and down still works on them.
- When the book comes into view for the first time, it mixes itself once.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. For visitors who use it the parts change at once, and so they will for you when you test.
- Without JavaScript or WebGL 2, the photos stand in a row with their names.
- The typeface is Grandstander (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [robpotter](https://unsplash.com/@robpotter) (gorilla), [felipelabate](https://unsplash.com/@felipelabate) (alpaca), [davidclode](https://unsplash.com/@davidclode) (kangaroo) and [thesaboo](https://unsplash.com/@thesaboo) (tiger).
