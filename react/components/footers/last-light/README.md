# Last Light

A footer on one photograph of a lighthouse. While it scrolls into view, dusk turns to night, the lamp flickers on, and a giant name rises letter by letter out of the sea, with its reflection in the water. The beam turns by itself until a pointer takes hold of it. Letters it passes stay warm for a moment. A button puts the light out.

**Good for:** hotels and travel, restaurants by the water, studios, any site that wants to end on its name.

## Use it

Copy `LastLight.tsx` and `LastLight.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LastLight } from './LastLight';

<LastLight
  name="NORTHWICK"
  title="Come and stay a while."
  action={{ label: 'Book a room', href: '/book' }}
  groups={[
    { title: 'Stay', links: [{ label: 'Rooms', href: '/rooms' }, { label: 'Getting here', href: '/route' }] },
    { title: 'Ask', links: [{ label: 'Contact', href: '/contact' }] },
  ]}
  small="© Northwick Hotel"
/>
```

Put it at the end of the page. It needs no extra scroll height.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `name` | `FARLIGHT` | Three to twelve letters, in capitals. It fits itself between the tower and the edge. |
| `title`, `small` | sample | The line above the button, and the last line. |
| `action` | sample | The button, or `null`. |
| `groups` | two | Groups of links: `title` and `links`. Up to three fit on one row. |
| `lamp` | sample | The words on the light switch: `off` and `on`. |
| `photo` | lighthouse | `src`, `srcSet`, `alt` and the measures below. |

## Your own photo

Use a 3:2 photo, taken at dusk, with a light and open water beside it. Measures are parts of the photo from 0 to 1: `lamp` is the centre of the light, `horizon` the height of the horizon, and `tower` the left, top, right and bottom of whatever stands in front of the sky. The sky and water should be clearly bluer than the tower, since that is how they are told apart. Photos from another server must allow cross-origin use (CORS); Unsplash does.

## Good to know

- With the keyboard, the beam goes to the link that has the focus.
- With reduced motion, without JavaScript and without WebGL 2, the photo and the name stand still and the light switch is not shown.
- The typefaces are League Gothic and Albert Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- The photo is by [grwood](https://unsplash.com/@grwood) on Unsplash, under the Unsplash licence. The hotel is a sample.
