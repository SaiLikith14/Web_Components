# Fogged Glass

A steamed-up window at night. While you scroll, a finger writes one sentence after another on the glass, and the neon street behind it shows through the letters. Drops run down from the writing. Between sentences a sleeve wipes the window clean, and the steam comes back. Visitors can wipe the glass too.

**Good for:** a restaurant, a bar, a hotel, a film, or any few sentences that deserve a mood.

## Use it

Copy `FoggedGlass.tsx` and `FoggedGlass.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { FoggedGlass } from './FoggedGlass';

<FoggedGlass
  lines={['The last train left', 'Nobody got up', 'So we made more soup']}
  text="Noodles until four in the morning."
  action={{ label: 'Find the door', href: '/visit' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `lines` | `string[]` | three samples | One to five short sentences. |
| `text` | `ReactNode` | sample | Shown at the end on the clean window. |
| `action` | `{ label, href }` | sample | The button at the end. |
| `photo` | `{ src, srcSet, alt, focus }` | sample | The view. `focus` is the point that stays in view, from 0 to 1. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Keep sentences to about five words. They are written as large as they fit.
- Photos with many small lights look best through the steam.
- The sentences stay real text, so they can be found and read aloud.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see all sentences on one still window, and so will you when you test.
- Without JavaScript or WebGL 2, the sentences stand on the darkened photo.
- The typefaces are Reenie Beanie and Sora (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [mansonyms](https://unsplash.com/@mansonyms). The noodle bar is a sample. The signs in the photo belong to their owners.
