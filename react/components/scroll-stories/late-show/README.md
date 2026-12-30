# Late Show

A showreel. A dark shop full of old televisions switches on, set by set, and all of them play your film. The light of the screens falls on the shelves and changes with the film. Scrolling takes the visitor into the biggest screen until the film fills the window.

**Good for:** film studios, festivals, agencies with a showreel, music, museums, anyone with one good film.

## Use it

Copy `LateShow.tsx` and `LateShow.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LateShow } from './LateShow';

<LateShow
  title="Our year in two minutes"
  text="Everything we filmed, in one go."
  film={{ src: '/reel.mp4', name: 'Showreel 2026', about: 'Short scenes from eleven films, mostly at sea.' }}
  link={{ label: 'See all the films', href: '/films' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `film` | a dance from 1897 | `src`, `name` and `about`, which says what is seen in it. Best in 4:3. |
| `title`, `text` | sample texts | The words in the shop. |
| `link` | `See all the films` | Shown when the film fills the window. |
| `room` | a wall of televisions | Your own photo: `src`, `size` in pixels, and up to six `screens` as left, top, right, bottom. The first is the one you go into. |
| `length` | `3` | Screens of scrolling, 2 to 5. |

Film and photo must allow use from other sites (CORS). Keep the film short and small, about 10 MB or less.

## Good to know

- A click switches a small set off or on. A click on the big one takes you in.
- The film is silent. There is always a button to pause it, and it stops by itself off screen and in a hidden tab.
- Wide windows are filled by the film. On a phone held upright the whole picture stays in view.
- With reduced motion, without WebGL 2 or when the film cannot be read, it is an ordinary video with its own controls next to the words.
- The typefaces are Tilt Warp and Asap (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Film: [Danse serpentine, Lumière, 1897](https://commons.wikimedia.org/wiki/File:Danse_serpentine_(Lumi%C3%A8re,_1897).webm), public domain, from Wikimedia Commons. Host your own copy for a real site.
- Photo by [nradzi](https://unsplash.com/@nradzi) on Unsplash, under the Unsplash licence. The texts are samples.
