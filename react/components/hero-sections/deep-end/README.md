# Deep End

An opening screen with the camera half in the sea. Above the surface is a bay, below it a reef, and the heading stands in the water, bent where it is under. Scrolling pulls the visitor down through a rush of bubbles, past the reef and into a cave with sunbeams, where the second message waits.

**Good for:** diving schools, swimming clubs, hotels by the sea, aquariums, anything with a "go deeper" story.

## Use it

Copy `DeepEnd.tsx` and `DeepEnd.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { DeepEnd } from './DeepEnd';

<DeepEnd
  title="Slow down"
  text="A small hotel with its own reef."
  link={{ label: 'Find a room', href: '/rooms' }}
  below={{ title: 'Stay a while', text: 'Breakfast is until noon.', link: { label: 'See the rooms', href: '/rooms' } }}
  photos={{ above: '/bay.jpg', under: '/reef.jpg', deep: '/cave.jpg' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `title` | `Breathe in` | Stands half in the water. About ten letters fit on one line. On a phone each word gets its own line, up to seven letters. |
| `text`, `link` | a sample | One sentence and a button at the bottom of the first screen. |
| `below` | a sample | `title`, `text` and, if you like, a `link` at the end of the dive. |
| `photos` | bay, reef, cave | Three wide photos: `above` the water, `under` it, and `deep` down. |

The photos must allow use from other sites (CORS).

## Good to know

- The photo above the water works best with its own sea at the bottom. The deep one should be dark at the edges, so that it joins the reef.
- Moving the pointer pushes the surface up. Fast scrolling makes it rough.
- Tab reaches both links and dives or comes up to match.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is the bay with the heading, followed by the cave with the second message.
- The typefaces are Syncopate (Apache License) and Assistant (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [venomednk](https://unsplash.com/@venomednk) and [NEOM](https://unsplash.com/@neom). The diving school is made up.
