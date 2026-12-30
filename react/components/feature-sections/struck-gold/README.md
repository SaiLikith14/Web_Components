# Struck Gold

Awards. One giant gold medal drops into a red velvet theatre. With every scroll it flips through the air and lands with the next award struck into it: the name around the edge, the year in the middle between two laurel branches. The gold reflects a real room full of chandeliers.

**Good for:** studios, agencies, restaurants, wineries, sports clubs, anyone with prizes or milestones to show.

## Use it

Copy `StruckGold.tsx` and `StruckGold.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { StruckGold } from './StruckGold';

<StruckGold
  title="Prizes"
  awards={[
    { name: 'Best Young Baker', mark: '2026', text: 'City Food Awards' },
    { name: 'Loaf of the Year', mark: '1st', text: 'For our rye' },
  ]}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `awards` | four sample awards | Two to eight. `name` is also struck around the edge, `mark` has up to five characters for the middle, `text` says who gave it and what for. |
| `title` | `Things we won` | The heading. |
| `rooms` | two theatres | Your own photos: `behind` is the room you see, `reflected` is what shines in the gold, best with many lights. Both must allow use from other sites (CORS). |

## Good to know

- The medal is drawn from your text while the page runs, so there is no picture to prepare.
- It turns towards the pointer. A click tosses it.
- With the keyboard, the left and right arrow keys go from award to award.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is a large list of the awards on the photo.
- The typeface is Oranienbaum (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [smallcamerabigpictures](https://unsplash.com/@smallcamerabigpictures) and [auroras13](https://unsplash.com/@auroras13). The awards are samples, so replace them with real ones.
