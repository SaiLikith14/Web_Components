# React + TypeScript collection

Components you copy, not a package you install. Each one is a `.tsx` file and a `.css` file that work alone in any React project. The HTML collection in the rest of this repository is separate and unchanged.

## Look at them

```
cd react
npm install
npm run dev
```

Then open http://127.0.0.1:5280. The list has a copy button for every file.

## A component folder

`components/<category>/<name>/`

| File | For |
| --- | --- |
| `Name.tsx`, `Name.css` | What people copy. No imports from anywhere else in this repository. |
| `README.md` | How to use it, all props, limits, licences. |
| `prompt.md` | A prompt that lets an AI agent rebuild it. |
| `meta.json` | Title, summary, files to copy, install command (empty when it needs only React), technologies. |
| `demo.tsx`, `demo.css` | The page in the preview. Not needed by users. |
| `preview.webp` | Picture at 1440 by 900. |

## Rules

- Works with no props at all. Every prop is typed, commented and has a default.
- All CSS under one short class, so nothing leaks into the site.
- Animation state lives outside React state. Loops stop when nothing moves, when it is out of view and when the tab is hidden. The cleanup removes every listener and releases the WebGL context.
- A finished result with reduced motion, with a keyboard, by touch and without WebGL.
- No two components share a palette, a typeface or an idea.

## Before one is done (`npm run dev` must be running)

```
GPU=1 PREVIEW=1 node tests/check.mjs <category>/<name>     six widths, console, overflow, press targets
node tests/copy.mjs <category>/<name>                      only the listed files in an empty strict project
GPU=1 node tests/shot.mjs <id> out.png 1440 900 2 "async (p, shot, w) => { ... }"
```

Look at the pictures too. Run one test browser at a time.

## Order of work

Done: Liquid Chrome, Holo Collectible, Magnetic Island, Product Blueprint, Usage Calculator, Polaroid Wall, Doorway Portal, Folded Questions, Long Zoom, Window Seat, Photo Finish, Canal Hours, Grain by Grain, Last Light, First Squeeze, Milk Letters, Folding Screen, Four Fridays, Holiday on the Line, Nine Skips, Ball Room, Clean Break, Late Show, Good Word, Hair Day, Struck Gold, Silver Service, Going Up, Beer Mats, Dial Us, By the Scoop, Pin Badges, Snowed In, On Ice, Fogged Glass, Iron Filings, Full Deck, Shadow Play, Flap Board, Wet Ink, Turning Tiles, Sticky Notes, Long Receipt, Fortune Cookies, Typed Letter, Prism Billboard, Torn Posters, Mixed Animals, Neon Rain, Hot off the Press, Thread Clock, Lens Ring, Pull the Bow, Arch Walk, Night Drive, Cable Car, Petrol Pump, Matchboxes, Doorbells, Deep End, Key Rack, Spiral Stairs, Kitchen Scales, Bright Lights, Morning Mist, Long Table, Wax Seal, Big Talk, Red Stitches, Plasma Globe, Night Road, Cover Stories, Visit Card, Ritual Gallery, Afterglow, Beat Deck, Cabin Hero, Chrome, Portrait, Silk, Type Press, Contact Sheet, Echo Cut, Fluted Glass, Frost Mosaic, Ink Press, Light Leak, Loupe, Paper Turn, Silk Wind, Silver Bloom, Solar Gate, Split Second, Tidal Lens, Wind Tunnel, Studio Pass, Cabin Tour, Course Library, Frame Edit, Liquid Glass, Casa, Lens Map, Milan Reel, Steam Story, Velocity, Portrait Notes, Ferrofluid Text, Font Pressure, Gravity Text, Liquid Type, Magnetic Letters, Particle Text, Pixel Dissolve, RGB Displacement, Spotlight Text, Text Morph, Type Cylinder.
