# Going Up

A list of services as the floors of a grand old building. The visitor stands in a lobby with two Art Deco lifts. The number above the doors rolls, the lamps light, the doors slide open and scrolling walks into the room of the first service. Then it goes back out and into the other lift, one floor higher.

**Good for:** studios, agencies, hotels, department stores, schools, any business with a few different services.

## Use it

Copy `GoingUp.tsx` and `GoingUp.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { GoingUp } from './GoingUp';

<GoingUp
  title="Where to?"
  floors={[
    { floor: 'B', name: 'Pool', text: 'Open from six in the morning.', link: { label: 'Opening hours', href: '/pool' }, photo: '/pool.jpg' },
    { floor: '9', name: 'Bar', text: 'On the roof, with blankets.', photo: '/bar.jpg' },
  ]}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `floors` | four rooms of a studio | Two to six. `floor` is one or two characters, `name` one short word, plus `text`, a wide `photo` and, if you like, a `link`. |
| `title` | `Which floor?` | The heading in the lobby. |

The photos must allow use from other sites (CORS).

## Good to know

- The buttons at the bottom list all floors and take you to any of them.
- Each room throws its own light on the frame and the floor of the lobby.
- Tab moves to the link in the next room.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is a list of the rooms with large photos.
- The typefaces are Federo and Reem Kufi (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- The lobby is one photo, and the places of its doors are written into the code, so keep that photo.
- Photos on Unsplash, under the Unsplash licence: lobby by [mk__s](https://unsplash.com/@mk__s), rooms by [spoony](https://unsplash.com/@spoony), [galeriaestacao](https://unsplash.com/@galeriaestacao), [lewisguapo](https://unsplash.com/@lewisguapo) and [brandsandpeople](https://unsplash.com/@brandsandpeople). The texts are samples.
