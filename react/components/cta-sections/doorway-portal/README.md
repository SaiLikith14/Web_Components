# Doorway Portal

A call to action you can walk through. The letter I in a giant word is a real door, standing ajar on a sunlit meadow. Look around with the pointer and the view behind the door shifts as it would in life. Press the door or the button and you walk through it, to where the offer waits.

**Good for:** travel, outdoor and wellness brands, events, a launch, the last section before someone signs up.

## Use it

Copy `DoorwayPortal.tsx` and `DoorwayPortal.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { DoorwayPortal } from './DoorwayPortal';

<DoorwayPortal
  word="OUT/S|DE"
  label="Outside"
  lead="Your desk will still be there on Monday."
  enter="Go through"
  skip={{ label: 'Just show me the dates', href: '/dates' }}
  inside={{ title: 'Smell that?', text: 'Huts are free from Friday.', action: { label: 'Pick a weekend', href: '/dates' } }}
/>
```

## Choosing a word

Use capitals and put `|` where the letter I would stand. That is the door. `/` marks where the word may break on phones. Four to eight letters work best: `W|LD`, `L|VE`, `HOL|/DAY`, `V|SIT`. Use one door only.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `word`, `label` | `string` | `OUT/S\|DE`, `Outside` | The word as above, and the same word for screen readers. |
| `lead` | `ReactNode` | | The line on the floor. |
| `enter`, `back` | `string` | Go through, Back indoors | The two walking buttons. |
| `skip` | `{ label, href }` or `null` | Just show me the dates | A plain link for people who do not want the walk. |
| `inside` | object | | `title`, `text` and `action` on the other side. |
| `children` | `ReactNode` | | Your own content on the other side, such as a form. It replaces `text` and `action`. |
| `onEnter` | function | | Called when the walk starts. |
| `room`, `paint` | CSS colour | `#3d2417`, `#f6e9d2` | The dark room, and the letters with the door. Keep the room dark. |
| `wind` | `number` | `1` | 0 is still air, 2 is a storm. |
| `className`, `style` | | | Added to the section. |

Your own typefaces: delete the `@import` line and set `--dp-font` (very condensed capitals) and `--dp-text`.

## Good to know

- Keyboard: the button opens the door, Escape walks back. The focus moves along.
- The meadow is drawn with WebGL 2 and pauses when it is off screen. A slow graphics card gets fewer pixels and fewer blades of grass.
- With reduced motion the door stands open, nothing sways, and the button changes the scene at once.
- Without WebGL 2 the door shows a painted view, and everything still works.
- On React 18, replace `inert={...}` with `{...(condition && { inert: '' })}`.
- The typefaces are League Gothic and Figtree (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
