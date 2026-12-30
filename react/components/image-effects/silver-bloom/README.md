# Silver Bloom

The photo is silver grey until you touch it. Colour blooms around the pointer with a wet, uneven edge.

**Good for:** perfume, cosmetics, flowers, drinks, shops.

## Use it

Copy `SilverBloom.tsx` into your project. It needs React 19 and nothing else to install.

```tsx
import { SilverBloom } from './SilverBloom';

<SilverBloom
  src="/photos/yours.jpg"
  alt="Say what the photo shows"
/>
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `src` | `string` | Address of the photo. From another site it needs CORS, or the plain photo with a soft zoom is shown. |
| `alt` | `string` | Describes the photo for people who cannot see it. |
| `intensity` | `number` | Strength of the effect, 0.25 to 1.7. |
| `speed` | `number` | How fast it follows the pointer, 0.2 to 2. |
| `active` | `boolean` | Keeps the effect on without a pointer. |
| `disabled` | `boolean` | Shows the plain photo. |
| `className` | `string` | Extra class for the outer element. |
| `aspectRatio` | `string` | Shape of the frame, for example '4 / 5'. |

## Good to know

- Press the photo to pin the effect, press again to let go. Arrow keys move it, Escape releases it.
- It is a button, so do not put it inside a link or another button.
- Without WebGL it shows the plain photo with a soft zoom.
- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
