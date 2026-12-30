# Good Word

Testimonials. A real evening sky, and thousands of birds that fly in and write one word for each client: "Fearless", "Patient", "On time". The full quote stands on the dark land below. Scrolling breaks the word up into a turning flock, which then writes the next one, while the evening gets later.

**Good for:** studios, agencies, hotels, tours, any brand with a few strong quotes.

## Use it

Copy `GoodWord.tsx` and `GoodWord.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { GoodWord } from './GoodWord';

<GoodWord
  title="What guests say"
  praise={[
    { word: 'Quiet', quote: 'We heard an owl, and nothing else.', name: 'Mara Quist', from: 'June' },
    { word: 'Warm', quote: 'The stove was lit before we arrived.', name: 'Jon Abel' },
  ]}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `praise` | four sample clients | Two to eight. Each has a `word` of ten letters at most, a `quote`, a `name` and, if you like, `from`. |
| `title` | `Word gets around` | The heading in the sky. |
| `sky` | a marsh at dusk | Your own photo: `src`, and `horizon`, 0 to 1 from the top. It needs a clear sky and dark land, and must allow use from other sites (CORS). |
| `flock` | `1` | How many birds there are, 0.4 to 1.5. |

## Good to know

- The flock opens around the pointer. A click startles all the birds, and they come back.
- With the keyboard, the left and right arrow keys go from client to client.
- There are fewer birds on small screens. It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is the photo with a list of words and quotes.
- The typeface is Piazzolla (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photo by [hswalsh](https://unsplash.com/@hswalsh) on Unsplash, under the Unsplash licence. The clients and quotes are samples, so replace them with real ones.
