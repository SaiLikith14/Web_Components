# Steam Story

One photo stays on the screen while you scroll and comes slowly closer. The first line fades away and a second one takes its place.

**Good for:** spas, saunas, restaurants, craft brands, any calm story.

## Use it

Copy `SteamStory.tsx` and `SteamStory.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { SteamStory } from './SteamStory';

<SteamStory />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `opening` | `string` | The first line. |
| `closing` | `string` | The second line. |
| `image` | `string` | Address of the photo. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
