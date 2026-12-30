# Key Rack

A menu like the board behind the desk of a small hotel. Under a dark wooden rail hangs a real old key for every page. Brush past them and they swing. Take one, and its hook stays empty for as long as you are on that page.

**Good for:** a guest house, an estate agent, a museum, an escape room, a bakery, or any small site with three to seven pages.

## Use it

Copy `KeyRack.tsx` and `KeyRack.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { KeyRack } from './KeyRack';

<KeyRack
  name="The Night Porter"
  items={[
    { label: 'Rooms', href: '/rooms' },
    { label: 'Kitchen', href: '/kitchen' },
    { label: 'Prices', href: '/prices' },
  ]}
  current="/rooms"
  action={{ label: 'Book a room', href: '/book' }}
/>
```

Put it at the top of the page, directly inside `body` or your main wrapper. It sticks to the top of the element that holds it.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name`, `home` | `string` | sample, `/` | Name of the site and its link. |
| `items` | `{ label, href }[]` | five samples | Three to seven pages with short names. |
| `current` | `string` | last one clicked | `href` of the page the visitor is on. |
| `action` | `{ label, href }` | sample | The yellow button. |
| `words` | `{ open, close }` | English | The button on phones. |
| `wood` | `string` | sample | Photo of the rail. |
| `onNavigate` | `(href, event) => void` | none | For routers. Call `event.preventDefault()` and go there yourself. |
| `className`, `style` | | | Added to the header. |

## Good to know

- **The keys hang about 280px down into your page.** Leave that much light, quiet space at the top. Once the visitor scrolls, they are pulled up behind the rail, and they come back when the pointer or the keyboard reaches it.
- Below 960px a button opens a page with all keys and larger names. Escape closes it. Set `--kr-wall` to your own light colour for it.
- The keys are cut out of a photo by an SVG filter that removes everything light. They need a light background behind them. The places in the photo are listed in `KEYS`.
- With six or seven items, keep the names short or check the width at 960px.
- Windows and macOS have a switch that turns animation off. For visitors who use it the keys hang still, and so they will for you when you test.
- The typeface is Coustard (SIL Open Font License), from Google Fonts. `demo.tsx` with the yellow wall is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [iolandino](https://unsplash.com/@iolandino) (keys) and [mockup_photos](https://unsplash.com/@mockup_photos) (wood). In the preview also [thomas2006](https://unsplash.com/@thomas2006) (wall).
