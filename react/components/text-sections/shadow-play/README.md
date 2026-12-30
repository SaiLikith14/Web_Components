# Shadow Play

A shadow theatre. Dancers stand behind a sheet, and two coloured lamps throw their shadows on it. Scroll, and the lamps come closer until one shadow swallows the whole screen. In that darkness a sentence lights up. Then the light returns, with the next dancer.

**Good for:** a theatre, a film, a festival, a fashion label, or three sentences that need a pause between them.

## Use it

Copy `ShadowPlay.tsx` and `ShadowPlay.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { ShadowPlay } from './ShadowPlay';

<ShadowPlay
  title="The quiet show"
  action={{ label: 'Get a seat', href: '/seats' }}
  acts={[
    { line: 'Nobody says a word for an hour.', src: '/one.jpg', alt: 'The shadow of a dancer', crop: [0.15, 0.35, 0.68, 0.57], cut: 0.32, heart: [0.55, 0.48] },
    { line: 'You will hear your neighbour breathe.', src: '/two.jpg', alt: 'The shadow of a dancer', cut: 0.5 },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | Stands beside the first shadow. |
| `acts` | `ShadowAct[]` | three samples | Two to five acts, each with `line`, `src` and `alt`. |
| `acts[].crop` | `[left, top, width, height]` | whole photo | The part of the photo to use, from 0 to 1. |
| `acts[].cut` | `number` | `0.45` | Everything darker than this becomes shadow. |
| `acts[].heart` | `[x, y]` | middle | The point inside the body that you scroll into, as parts of the crop. |
| `action` | `{ label, href }` | sample | The button under the last sentence. |
| `lamps` | `[string, string]` | orange, blue | Colours of the two lamps. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Any photo of a dark figure on a bright, plain background works. The cut-out is made in the browser.
- Put `heart` where the body is widest, or light will leak in at the edges.
- Keep sentences to about seven words.
- The mouse moves the lamps, and the shadows with them.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the first shadow with all sentences below it, and so will you when you test.
- Without JavaScript or WebGL 2, the photos stand in a row above the sentences.
- The typefaces are Bricolage Grotesque and Asta Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [renolaithienne](https://unsplash.com/@renolaithienne), [mostafahunter](https://unsplash.com/@mostafahunter) and [natedefiesta](https://unsplash.com/@natedefiesta). The show is a sample.
