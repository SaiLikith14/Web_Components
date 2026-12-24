# Foldkit

Open **index.html** in a modern browser to view the library. It contains all 25 interactive demos, artwork, type, prompts and preview images. You can move that one file anywhere. Nothing needs to run in the background.

## Using a hero

- Select **New** for the 15 latest heroes, search or filter the gallery and open any thumbnail or title. Your gallery filters are kept while you browse.
- **Preview** runs the interactive demo. Switch between device sizes, restart, open fullscreen or step through your results. Exploring the other tabs preserves the state of the demo.
- **Prompt** shows the design direction, interaction and requirements. Choose **Copy prompt** to give these instructions to a coding agent. Include the downloaded HTML if you need the same artwork.
- **Code** shows the readable HTML, CSS and JavaScript with relative asset paths. **Copy code** and **Download HTML** give you the complete document, including embedded assets and the font license.
- Each view has its own URL fragment. For example, add `#dusk`, `#dusk/prompt` or `#dusk/code` to the gallery address. Local file links work on your machine. Links to a hosted copy work for other visitors.
- On a gallery card, the angle brackets copy code, the sparkles copy the prompt, and the bookmark saves the hero in this browser. Saved items and appearance depend on browser storage.

## Using a hero on your site

In the **Code** tab, select **Embed**. Put the downloaded hero HTML next to the page that will show it, then paste the embed snippet into that page. Update the URL if placing it in a subdirectory. The iframe keeps the hero’s global styles and scripts separate. Give the frame enough height for the controls at your breakpoints. The standalone files also work as complete pages.

For deeper changes, edit the files under **heroes/** and update their local artwork, data and links before rebuilding. Use **Copy prompt** to ask a coding agent to adapt the interaction to your own framework.

The local demos provide working front-end interactions. Replace illustrative data, brand names, inventory, venue plans and pricing with your own before launch. Connect actual booking, payment, OCR or deployment systems only where needed.

## What's included

| Hero | Source | Try this |
| --- | --- | --- |
| Darkroom | [darkroom.html](heroes/darkroom.html) | Compare four photographic looks, try a local image and save a JPEG. |
| Overlap | [overlap.html](heroes/overlap.html) | Compare city times and export a meeting as an iCalendar file. This uses office hours, without calendar access. |
| Scent Lab | [scent.html](heroes/scent.html) | Adjust three fragrance notes and save a matched scent card. |
| Postmarked | [postcard.html](heroes/postcard.html) | Choose a theme, flip the Lisbon postcard and save your weekend plan. |
| Midnight Frequency | [radio.html](heroes/radio.html) | Tune in to five original synthesized music previews. |
| Logo Loom | [loom.html](heroes/loom.html) | Draw a radial logo, inspect mockups and export a transparent SVG. |
| Parcel Studio | [parcel.html](heroes/parcel.html) | Enter dimensions and fold a package. The cost estimate uses sample rates. |
| The Mechanical Garden | [garden.html](heroes/garden.html) | Adjust a terrarium and save an illustrative plant care card. |
| Seat 14 | [seats.html](heroes/seats.html) | Pick seats in a demo auditorium to compare sample views and prices. |
| Receipt Reader | [receipt.html](heroes/receipt.html) | Correct a prefilled sample receipt, reconcile the total and export a CSV. |
| Espresso Pull | [espresso.html](heroes/espresso.html) | Set your dose and switch between accelerated practice and a real-time shot timer. |
| Room to Fit | [fit.html](heroes/fit.html) | Turn, move and resize furniture in a sample plan. Clearance is calculated for the current placement. |
| Red Pencil | [redpen.html](heroes/redpen.html) | Review suggested edits and copy the finished draft. |
| Command Line | [terminal.html](heroes/terminal.html) | Follow three simulated commands and download a local starter. |
| Ridgeline | [trail.html](heroes/trail.html) | Choose two trail flags and download sample waypoints. The illustration is not a navigation map. |
| Pull for Dusk | [dusk.html](heroes/dusk.html) | Pull the lamp cord, then open the pendant details. |
| After Dark | [forest.html](heroes/forest.html) | Find three animals and open the field notebook. Sound is optional and synthesized. |
| Streetwear Shuffle | [street.html](heroes/street.html) | Lock one piece and shuffle. Save the outfit as a shopping list. |
| Watchmaker’s Crown | [watch.html](heroes/watch.html) | Drag up on the crown to reveal the movement. |
| The City Is a Menu | [city.html](heroes/city.html) | Choose stops and download a sample walk. |
| Type Under Tension | [type.html](heroes/type.html) | Change the word, manipulate the handles and copy CSS. Weight uses a variable font and width uses horizontal scaling. |
| Patch Bay | [patch.html](heroes/patch.html) | Connect sockets, run the sample event and export JSON. |
| Registration Error | [print.html](heroes/print.html) | Move the ink plates and export a PNG. |
| Pocket Putt | [putt.html](heroes/putt.html) | Aim, putt and try all three holes. |
| Hotel Cross Section | [hotel.html](heroes/hotel.html) | Ride the elevator and check a sample stay. |

The examples use local demo data. They do not place orders, book rooms or access external apps. The watch and golf course use projected Canvas artwork. Keep the DM Sans license in assets with the font. The image generation prompts are in [assets/Image prompts.md](assets/Image%20prompts.md).

## Editing and rebuilding

The gallery uses plain HTML, CSS and JavaScript. Each file in **heroes/** can be opened independently if the neighboring **assets/** directory stays in place. The packaged **index.html** is generated.

1. Edit the demo in **heroes/**. Add its name, filters, interaction hint and prompt to a collection module under **studio/** and include its ID in the order in **studio/catalog.mjs**.
2. Keep local images in WebP format and use paths like `../assets/day.webp`. Place a 16∶10 WebP preview under **studio/thumbs/** with the demo's base filename.
3. From this directory, run `node studio/build.mjs` to rebuild **index.html**. The build needs only Node.js.

### Optional browser checks

The capture and test scripts use Playwright Core and an installed Chrome or Edge browser. The parent Sirius project already has Playwright Core. In a separate checkout, install it as a development dependency and set CHROME_BIN if the browser is in a custom location.

- `node studio/capture.mjs dusk` refreshes one thumbnail and writes desktop and mobile screenshots to **test/screens/**. Omit the name to refresh all 25. Rebuild afterward.
- `node test/gallery.mjs` exercises the gallery, copy and download actions, device previews, fullscreen and interactive controls.
- `node test/exports.mjs` verifies each hero's prompt and source, loads every standalone HTML download and checks the assets, mobile width and script errors.
- Run the individual interaction suites with `node test/lifestyle.mjs`, `node test/places.mjs`, `node test/creative.mjs` and `node test/tools.mjs`. Run them one at a time.
