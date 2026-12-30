# Loud Bird

An opening screen with one giant word on the wall and a real parrot in front of it. The bird opens its beak and calls, and the sound runs out in rings that shake the letters. It turns its head to the pointer. Click, and it calls at once. Scrolling turns the volume up.

**Good for:** a radio station, a podcast, a festival, a music label, a brand with a big mouth: any opening where one word and one face say it all.

## Use it

Copy `LoudBird.tsx` and `LoudBird.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LoudBird } from './LoudBird';

<LoudBird
  word="LOUD"
  text="The morning radio that talks back."
  action={{ label: 'Listen live', href: '/live' }}
  note="On air: Kiki and the Early Birds, until 10"
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `word` | `string` | `'LOUD'` | The giant word. Three to six letters. |
| `text`, `note` | `ReactNode` | sample | The sentence, and the small line next to the button. |
| `action` | `{ label, href }` | sample | The button. |
| `photo` | `{ src, srcSet, alt }` | the parrot | A subject on a plain backdrop. The backdrop is cut away in the browser. |
| `mouth`, `hinge` | `[x, y]` | for the parrot | The line along which the mouth opens: its tip and its hinge, as parts of the photo from the top left. The sound comes from the tip. |
| `head` | `[x, y, half]` | for the parrot | Middle of the head and half its width, as parts of the photo. |
| `tolerance` | `number` | `14` | How different from the backdrop a colour must be to stay. |
| `colors` | `[wall, word, echo, echo2]` | pink, cream, red, yellow | The four colours. |
| `volume` | `number` | `1` | Strength of the sound, 0 to 2. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Your own photo needs an even backdrop, best black or white, and a subject that looks to the right and leaves the photo at the left and the bottom edge. Set `mouth`, `hinge` and `head` for it.
- It makes no real sound.
- After a few quiet seconds the bird calls by itself, three or four times in a row.
- The word is a real `h1`, and the text and button are normal elements.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it get a still picture of the bird in the middle of a call, and so will you when you test.
- Without JavaScript or without WebGL 2, the word and the bird stand on black.
- The typefaces are Bowlby One and Golos Text (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: the lorikeet by [matthieur68](https://unsplash.com/@matthieur68). The radio station is a sample.
