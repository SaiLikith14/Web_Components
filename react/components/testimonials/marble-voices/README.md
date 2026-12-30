# Marble Voices

Large portraits with short quotes, for people or for statues. While you scroll, a portrait turns to dust, the grains fly across the room, and they settle as the next portrait. Two coloured lights follow the pointer.

**Good for:** testimonials, a team, speakers, or a museum with a sense of humour.

## Use it

Copy `MarbleVoices.tsx` and `MarbleVoices.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { MarbleVoices } from './MarbleVoices';

<MarbleVoices
  title="The residents about the visitors"
  action={{ label: 'Book a late night', href: '/tickets' }}
  voices={[
    {
      quote: 'You whisper. I am stone, not deaf.',
      name: 'The emperor',
      role: 'Room 4',
      src: '/emperor.jpg',
      alt: 'Marble bust of a frowning man',
      head: [0.44, 0.5, 0.86],
      lights: ['#ffd166', '#e0453a'],
    },
    // three to seven voices
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` | sample | A short heading in the lower corner. |
| `action` | `{ label, href }` | sample | The button. |
| `voices` | `Voice[]` | sample | Three to seven voices. |
| `length` | `number` | `1` | Length of the scroll, 0.5 to 4. |
| `className`, `style` | | | Added to the section. |

A **voice** has `quote`, `name`, `src`, `alt` and `head`, and optional `role`, `srcSet`, `side` (`left` or `right`) and `lights` (two colours).

`head` tells where the head is in the photo: the middle from the left, the middle from the top, and the height of the head, each as a part of the photo from 0 to 1. All heads are shown at the same size.

## Good to know

- Photos need a black or very dark background. Leave some room around the head.
- Colours in the photos are replaced by the two lights.
- Keep quotes under 14 words. Use only real quotes, with permission, when you show real people.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- With reduced motion, without JavaScript or without WebGL 2, the portraits and quotes stand in a plain grid.
- The typefaces are Rozha One and Libre Franklin (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [liammward](https://unsplash.com/@liammward), [europeana](https://unsplash.com/@europeana), [i_m_noble](https://unsplash.com/@i_m_noble), [jindujiong](https://unsplash.com/@jindujiong) and [adi_botica](https://unsplash.com/@adi_botica). The quotes are invented.
