# Plasma Globe

A call to action with a plasma globe on a dark wooden table. Lightning wanders through the glass by itself. Where the pointer or a finger touches the glass, the bolts gather and glow, and a click sends a surge through them. Point at the button, and the lightning reaches for it.

**Good for:** a science museum, an event, a festival, a tech product, or any button that deserves attention.

## Use it

Copy `PlasmaGlobe.tsx` and `PlasmaGlobe.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { PlasmaGlobe } from './PlasmaGlobe';

<PlasmaGlobe
  title="Please touch the science"
  text="Two hundred experiments, all of them switched on."
  action={{ label: 'Get tickets', href: '/tickets' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `string`, `ReactNode` | samples | Words beside the globe. |
| `action` | `{ label, href }` | sample | The button. |
| `colors` | `[inner, outer]` | violet, pink | Colours of the lightning near the middle and near the glass. They also light the wall and the table. |
| `table` | `string` | sample | Photo of a table top, seen straight from above. From another server it must allow cross-origin use (CORS). |
| `className`, `style` | | | Added to the section. |

## Good to know

- The globe is decoration. Everything a visitor needs is in the text and the button, and the bolts also reach for the button when it gets keyboard focus.
- On phones a finger on the glass works while the page can still be scrolled.
- The light flickers softly, and a click makes it brighter for less than a second. Only thin lines flicker, never the whole screen.
- Without WebGL 2 the words and the button stand on the darkened table photo.
- Windows and macOS have a switch that turns animation off. For visitors who use it the lightning stands still, and so it will for you when you test.
- The typefaces are Michroma and Sen (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [mockup_photos](https://unsplash.com/@mockup_photos). The globe itself is drawn by the component.
