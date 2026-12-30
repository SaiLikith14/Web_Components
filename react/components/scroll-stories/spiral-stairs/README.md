# Spiral Stairs

A story that goes down the inside of a lighthouse. The visitor scrolls, and the spiral staircase turns towards them, flight after flight, without an end in sight. The beam of the lamp sweeps over the stone, a counter counts the steps, and parts of the story wait at certain steps. Then a small bright dot appears far below. It grows into a star on the floor, and there is the button.

**Good for:** a museum, a monument, a distillery, a hotel with history, or any story with a way down and something at the bottom.

## Use it

Copy `SpiralStairs.tsx` and `SpiralStairs.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { SpiralStairs } from './SpiralStairs';

<SpiralStairs
  title="257 steps down to the star"
  text="Mind your head. The rail is on the right."
  steps={257}
  landings={[
    { step: 41, title: 'The keeper slept here', text: 'One bed, one lamp, one window.' },
    { step: 104, title: 'Oil came up by hand', text: 'Forty litres every evening, in two cans.' },
    { step: 163, title: 'The storm of 1899', text: 'Nobody climbed for nine days.' },
  ]}
  end={{ title: 'You are down', action: { label: 'Plan your climb', href: '/visit' } }}
/>
```

No parent may have `overflow: hidden`, or the picture will not stay in place while scrolling. Use `overflow: clip` instead.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `string` | samples | The beginning. |
| `landings` | `{ step, title, text }[]` | four samples | Three to six parts. Spread the steps evenly, so that each has time to be read. |
| `steps` | `number` | `257` | Number of stairs down to the floor. |
| `end` | `{ title, text, action }` | sample | Stands on the floor. |
| `unit` | `string` | `Step` | Word beside the number. |
| `length` | `number` | `1.3` | How far one part scrolls, in screen heights. |
| `className`, `style` | | | Added to the section. |

## Good to know

- The endless staircase is one photo that is laid into itself, 1.86 times smaller and turned by 5 degrees. Those values, and the middle of the spiral, belong to this photo. For another photo, change the constants above the shader.
- All texts are real headings and paragraphs. Without JavaScript or WebGL 2 they stand below each other on the photo.
- Windows and macOS have a switch that turns animation off. For visitors who use it the staircase only comes closer while they scroll, without turning, beam or blur, and so it will for you when you test.
- The typefaces are Staatliches and Mada (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [jeanlucbenazet](https://unsplash.com/@jeanlucbenazet). The story and the numbers are made up.
