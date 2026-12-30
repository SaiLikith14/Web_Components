# Ball Room

An opening screen for people with a sense of humour. Hundreds of glossy balls pour into a real palace hall. The visitor can push them with the pointer, throw one with a click, and walk into the room by scrolling, while more balls come down.

The room is one ordinary photo, folded back into the box it was taken in. That is why the camera can move through it and every ball reflects it.

**Good for:** studios, launches, parties, toys, any brand that wants to break the ice.

## Use it

Copy `BallRoom.tsx` and `BallRoom.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { BallRoom } from './BallRoom';

<BallRoom
  title="We are open again"
  text="Three floors, one very long slide."
  action={{ label: 'Book a visit', href: '/book' }}
  ending="Shoes off, please"
  colours={['#ff4a2e', '#fff1dd', '#1f49e0']}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `title`, `text`, `action` | sample words | The heading, the line below it and the button. |
| `ending` | `Come in, nobody is looking` | The words at the end of the walk. |
| `colours` | five colours | Colours of the balls. Name one twice to see it more often. |
| `balls` | `900` | 100 to 1200. Phones get about 60 percent. |
| `room` | a palace hall | Your own photo, see below. |

### Your own room

Use a photo that looks straight down a long, empty room. `meet` is the point where the lines of floor and ceiling meet, and `wall` is the far wall: left, top, right and bottom. All are parts of the photo from 0 to 1. The photo must allow use from other sites (CORS).

## Good to know

- The words are ordinary HTML, and the button is a normal link.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is a calm screen with the photo and the words.
- The typefaces are Gravitas One and Kumbh Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photo on Unsplash, under the Unsplash licence, by [shakespeare_cloud](https://unsplash.com/@shakespeare_cloud).
