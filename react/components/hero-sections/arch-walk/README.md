# Arch Walk

A hammered gold ring floats in the doorway of a red wall. Scroll, and you follow it through seven coloured arches, past sharp sunlight and polished floors, until the walls end and there is only sky. There the ring turns to face you, grows, and becomes the frame for your last words.

**Good for:** a jeweller, a watchmaker, a wedding brand, an art fair, or any opening that should feel like a walk through a building.

## Use it

Copy `ArchWalk.tsx` and `ArchWalk.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { ArchWalk } from './ArchWalk';

<ArchWalk
  opening={{ title: 'Hammered by hand, once', text: 'Nine hundred small blows, and no two rings alike.' }}
  closing={{ title: 'Yours next?', action: { label: 'Book a fitting', href: '/fitting' } }}
  metal="#ffc56b"
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `opening` | `{ title, text, action }` | sample | Beside the ring at the start. `text` and `action` can be left out. |
| `closing` | `{ title, text, action }` | sample | Inside the ring at the end. Keep it very short. |
| `walls` | `string[]` | seven colours | Colours of the walls, from the first to the last. Fewer than seven repeat. |
| `metal` | `string` | `#ffc56b` | The ring. Try `#e8e6e1` for silver or `#f0a07c` for rose gold. |
| `sky` | `string` | sample | Photo of a sky, with the horizon at the bottom. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- There is no 3D model to load. The walls, the light and the ring are worked out in the browser, only the sky is a photo.
- The first wall stands behind your heading. Keep it light enough for dark text, or change `color` of `.aw` in the CSS.
- Move the pointer from side to side and the ring turns with it a little.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the first view as a still picture, with both texts, and so will you when you test.
- Without JavaScript or WebGL 2, the texts stand on the photo of the sky.
- The typefaces are Marcellus and Questrial (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [tengyart](https://unsplash.com/@tengyart) (sky). The maker of the ring is made up.
