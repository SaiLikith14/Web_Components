# Bright Lights

A footer with your name in big enamelled letters, screwed to a corrugated steel wall and filled with real light bulbs. The letters come on one after the other as the visitor scrolls, flickering first, and light up the wall around them. When all are on, a wave of light runs through the sign. One bulb is a little loose.

**Good for:** theatres, cinemas, bars, venues, food halls, diners.

## Use it

Copy `BrightLights.tsx` and `BrightLights.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { BrightLights } from './BrightLights';

<BrightLights
  name="Palace"
  text="Doors open at seven."
  action={{ label: 'Get tickets', href: '/tickets' }}
  links={[{ label: 'Programme', href: '/programme' }]}
  note="1 High Street"
  letters="#1d4fa8"
  wall="#7c3b2e"
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `name` | `Orpheum` | The sign. Three to ten letters work best. The bulbs find their own places in any letters. |
| `text`, `action` | a sample | One or two sentences and a button. |
| `links` | four links | The menu. |
| `note` | an address | A small line at the bottom. |
| `letters` | `#c8261c` | Colour of the letters, six hex digits. |
| `wall` | `#1f6f73` | Colour of the wall, six hex digits. |

## Good to know

- Bulbs near the pointer burn brighter.
- The text and links are ordinary HTML and always readable, also before the lights are on.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is a normal footer with the name in big letters.
- The typefaces are Concert One and Overlock, from Google Fonts under the SIL Open Font License. `demo.tsx` is only for the preview.
- There are no pictures to load. The theatre is made up.
