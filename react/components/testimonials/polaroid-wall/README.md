# Polaroid Wall

Customer photos on a sunlit painted wall. Every print hangs from one brass pin and swings like a real card: pull it by a corner and it dangles, throw it and it sails, let go and the pin goes in and shakes its neighbours. Press a print to take it off the wall and read the story.

**Good for:** travel, schools, events, restaurants, clubs, weddings, any business whose customers have photos to share.

## Use it

Copy `PolaroidWall.tsx` and `PolaroidWall.css` into the same folder of your project. Nothing else to install besides React.

```tsx
import { PolaroidWall } from './PolaroidWall';

<PolaroidWall
  title="They came back with these"
  prints={[
    {
      src: '/photos/lake.jpg',
      alt: 'Red train beside a turquoise lake',
      caption: 'window seat!',
      quote: 'I never opened my book. The window was better.',
      name: 'Ilse M.',
      detail: 'Lakes by rail, June',
    },
  ]}
  action={{ label: 'Plan a trip', href: '/trips' }}
/>
```

The names, stories and photos in the file are samples (photos from Unsplash). Replace them with real ones from your customers, with their permission.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `lead` | `ReactNode` | | Heading and text on the wall. |
| `prints` | `Print[]` | nine samples | `src`, `alt`, `caption`, `quote`, `name`, and optional `detail` and `focus` (which part of the photo to keep, such as `"50% 20%"`). |
| `action` | `{ label, href }` or `null` | Plan a trip | The main link. |
| `wall`, `chalk` | CSS colour | `#59642f`, `#f7f0d8` | The paint and the text on it. Keep them far apart in brightness. |
| `gravity` | `number` | `1` | 0.4 swings slowly, 1.5 is brisk. |
| `tidyLabel`, `scatterLabel`, `closeLabel` | `string` | Line them up, Scatter them again, Pin it back | Button texts. |
| `className`, `style` | | | Added to the section. |

Your own typefaces: delete the `@import` line and set `--pw-font` and `--pw-hand`.

## Good to know

- Six to twelve prints look best. The wall finds a place for each one around the heading, at any size.
- Square photos of about 720 by 720 pixels are enough.
- Captions up to about 20 letters fit; longer ones are written smaller.
- Touch: pull a print sideways to pick it up. Moving up or down scrolls the page.
- Keyboard: Tab to a print, arrow keys move it, Enter opens it, Escape puts it back.
- Nothing runs once the prints hang still. With reduced motion they move without swinging.
- Without JavaScript the prints stand in rows.
- The typefaces are Young Serif and Nanum Pen Script (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
