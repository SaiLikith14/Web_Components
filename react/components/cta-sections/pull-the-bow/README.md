# Pull the Bow

A present that fills the screen: glossy paper, a satin ribbon and a big bow. Scrolling pulls the ends until the bow comes loose, the ribbon slides away, and the paper rolls open to both sides. Inside is your photo with your offer.

**Good for:** animal shelters, gift shops, launches, holiday offers, invitations.

## Use it

Copy `PullTheBow.tsx` and `PullTheBow.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { PullTheBow } from './PullTheBow';

<PullTheBow
  title="Our new shop is ready"
  text="We painted it ourselves, and you can tell."
  photo={{ src: '/shop.jpg', alt: 'The new shop from the street', shift: 0.1 }}
  inside={{ title: 'Come in', text: 'Open from Friday at nine.', link: { label: 'Find us', href: '/visit' } }}
  paper="#ffc42e"
  ribbon="#d4122b"
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `title`, `text` | a sample | Stand on the paper. |
| `pull` | `Pull the bow` | The button that opens the present without scrolling by hand. |
| `photo` | a dog | `src`, `alt`, and `shift`: how far the photo moves to the right on wide windows, as a part of the width. It makes room for the text on the left. |
| `inside` | a sample | `title`, `text` and `link` next to the photo. |
| `paper`, `ribbon` | yellow, red | Colours as six hex digits. Choose a light paper, because the text is dark. |

The photo must allow use from other sites (CORS).

## Good to know

- With `shift`, the left edge of the photo is continued in its own colour. That works for a plain background. For other photos leave it at 0.
- The text inside is dark and stands at the bottom left, so that part of the photo should be light and quiet. On a phone it has its own area under the photo.
- Scrolling back ties the bow again. Tab reaches both the button and the link, and opens or closes the present to match.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, both texts and the photo stand below each other.
- The typefaces are Corben and Livvic (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photo on Unsplash, under the Unsplash licence, by [vittrupfoto](https://unsplash.com/@vittrupfoto). Paper and ribbon are drawn. The dog's story is made up.
