# Pin Badges

A photo wall where every photo is a shiny tin badge, pinned on white fur. Drag a badge and it pushes the others aside and stays where you drop it. Throw it and it slides. Click it and it spins. The fur bends around the badges, and a window shines in the lacquer.

**Good for:** a team, regular guests, pets, members, or any set of portraits with a sense of humour.

## Use it

Copy `PinBadges.tsx` and `PinBadges.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { PinBadges } from './PinBadges';

<PinBadges
  title="Our regulars"
  text="Good dogs only. Touch one to say hello."
  badges={[
    { name: 'Miso', text: 'Bites. Politely.', src: '/miso.jpg', alt: 'A small curly dog', crop: [0.5, 0.58, 0.3] },
    { name: 'Duke', text: 'Afraid of one particular bin.', src: '/duke.jpg', alt: 'A brown dog', crop: [0.47, 0.33, 0.29] },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` | sample | The heading in the middle. |
| `text` | `ReactNode` | sample | The line below it, until a badge is touched. |
| `action` | `{ label, href }` | none | A button below the text. |
| `badges` | `Badge[]` | nine samples | Five to nine badges. |
| `badges[].crop` | `[x, y, radius]` | | The round part of the photo that is printed. All three are parts of the photo's width, also the vertical one. |
| `badges[].name`, `text` | `string` | | They show in the middle when the badge is touched. |
| `ground` | `string` | sample | A photo of fur, wool or cloth. |
| `color` | `string` | dark purple | Colour of the type. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Photos with one bright, plain background look best.
- Keep the title to about 13 letters.
- On touch screens a tap shows the name and spins the badge. Dragging stays off, so that the page can be scrolled.
- Badges can be reached with Tab, and Enter spins them.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. For visitors who use it, the badges stay in place, and so they will for you when you test.
- Without JavaScript or WebGL 2, the photos stand in a grid of circles.
- The typefaces are Rubik and DM Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [_karsten](https://unsplash.com/@_karsten) (Miso and Noodle), [ngilfanov](https://unsplash.com/@ngilfanov), [victor_vector](https://unsplash.com/@victor_vector), [charlesdeluvio](https://unsplash.com/@charlesdeluvio), [tugnelson](https://unsplash.com/@tugnelson), [ciabattespugnose](https://unsplash.com/@ciabattespugnose), [tandemxvisuals](https://unsplash.com/@tandemxvisuals), [janethomson](https://unsplash.com/@janethomson) and [susan_wilkinson](https://unsplash.com/@susan_wilkinson) (the fur). The names and habits of the dogs are made up.
