# Dial Us

A contact section with a real old telephone on the wall. Put the pointer or a finger in a hole, turn the dial to the stop and let go. Every right number fills in, and after the last one the telephone rings. The large number is a normal link, so nobody has to play.

**Good for:** the contact section of a restaurant, a hotel, a workshop, or any business that likes to be called.

## Use it

Copy `DialUs.tsx` and `DialUs.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { DialUs } from './DialUs';

<DialUs
  title="Go on, call."
  text="Real phone, real people. Weekdays from nine to six."
  phone={{ label: '020 7946 0018', href: 'tel:+442079460018' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `ReactNode` | sample | The heading and one sentence. |
| `phone` | `{ label, href }` | sample | The number as people read it, and the `tel:` link. |
| `words` | `object` | English | The line below the number: `start`, `more(left)`, `wrong(digit, next)` and `done`. |
| `sound` | `boolean` | `false` | Lets the dial click while it turns back. |
| `color` | `string` | dark brown | Colour of the type. |
| `photo` | `PhonePhoto` | sample | Another telephone. The comments in the file explain each number. |
| `className`, `style` | | | Added to the section. |

## Good to know

- A click on a hole dials too, and so do Tab and Enter.
- The dial turns once by itself when the section comes into view.
- Keep the number to about 13 characters.
- For another photo, use a dial that is seen straight from the front, on a plain wall.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. For visitors who use it, the dial stands still and a click still dials. You will see this too when you test.
- Without JavaScript or WebGL 2, the photo stands next to the number.
- The typefaces are Abril Fatface and Cabin (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- The sample number is from a range that is reserved for films and books in the United Kingdom.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [mk__s](https://unsplash.com/@mk__s).
