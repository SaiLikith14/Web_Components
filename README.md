# Sections library

Website sections, ready for your AI agent. Each component is one self-contained HTML file with a matching prompt.

There are two sets:

- **160 sections in 8 categories**, in `components/`: navbars, heroes, cards, features, pricing, testimonials, CTAs and footers. Open `index.html` to browse them.
- **25 illustrated heroes**, in `chatgpt-heroes/`. Open `chatgpt-heroes/index.html` to browse them. They have their own README.

Brands, people, prices and reviews in the examples are fictional. Photos come from Unsplash and are credited on each section.

## View the library

```
node build.mjs
node serve.mjs
```

Then open http://127.0.0.1:5173. `npm run dev` does both.

You can also double-click `index.html` after running `node build.mjs`. Some browsers block clipboard access on local files, so use the server if Copy code does not work.

Each component also opens on its own: `components/footers/01-mast-wordmark/index.html`.

## What the viewer does

- A front page with a picture of every section, category filters and search.
- Live preview at real device sizes: Desktop 1440, Tablet 768, Mobile 390.
- Copy code copies the component's `index.html`.
- Copy prompt copies its `prompt.md`.
- Theme puts one of five shared sets of colours and fonts on every section, and on what you copy.
- Fullscreen, open in a new tab, and Code and Prompt tabs to read both.
- Keyboard: `[` and `]` move between components, `F` toggles fullscreen.

## Add a component

1. Make a folder: `components/<category>/<NN>-<slug>/` with `index.html`, `prompt.md` and `meta.json`.
2. Follow `COMPONENT_SPEC.md`.
3. Run `node tools/values.mjs <category>/<NN>-<slug>` to write the exact colours and sizes into the prompt.
4. Run `node tools/thumbs.mjs <category>/<NN>-<slug>` to take its preview picture.
5. Run `node build.mjs`. The viewer picks it up.

## Licence

The code is under the Apache License 2.0, in `LICENSE`. It does not cover the photos, which keep the Unsplash terms, or the fonts, which keep their own licences.
