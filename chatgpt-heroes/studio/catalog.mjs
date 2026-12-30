import tools from './tools.mjs'
import places from './places.mjs'
import creative from './creative.mjs'
import lifestyle from './lifestyle.mjs'

const additions = [
  [
    'filament',
    'Filament',
    'Experimental,Minimal',
    'Generative art',
    'Drag to rotate the light sculpture and save your print.',
    'Build a black gallery with the headline “Sculpt light.” and an oversized luminous knot woven from cyan, purple and pink strands. Use a restrained white wordmark, compact bottom controls and spacious typography.',
    'Project a bundle of phase-shifted torus curves onto canvas with additive blending. Rotate on drag or arrow keys, adjust winding with a slider and cycle three palettes. Export a 1600px square PNG. Only redraw when values change.',
  ],
  [
    'peel',
    'Peel Club',
    'Illustrated,Experimental',
    'Sticker design',
    'Type a word, stick it on the board and drag it into place.',
    'Pair a warm cream panel and chunky “Stick it loud.” headline with a dotted cobalt sticker board. Layer five playful white-bordered cutouts including a smiling pink flower, a lightning bolt and oversized tilted words.',
    'Render stickers on separate canvas layers, hit test visible pixels and raise the selected sticker. Support drag, Enter and arrow keys. Add custom words up to twelve characters, keeping the latest twelve stickers. Reset the board and export a transparent 1800px PNG without shadows.',
  ],
  ...tools, ...places, ...creative, ...lifestyle]
const latest = new Map(additions.map((row) => [row[0], row]))
const order = [
  'filament',
  'peel',
  'darkroom',
  'overlap',
  'scent',
  'postcard',
  'radio',
  'loom',
  'parcel',
  'garden',
  'seats',
  'receipt',
  'espresso',
  'fit',
  'redpen',
  'terminal',
  'trail',
]
if (
  latest.size !== additions.length ||
  order.some((id) => !latest.has(id)) ||
  new Set(order).size !== latest.size
)
  throw Error('Check the new hero IDs and order.')
// First entries appear first in the Featured sort.
const items = [
  ...order.map((id) => latest.get(id)),
  [
    'dusk',
    'Pull for Dusk',
    'Minimal,Product',
    'Lighting',
    'Pull the cord to switch between day and night.',
    'Use the headline “A softer kind of light.” Set it in a very large, tight, dark serif at left over a Scandinavian apartment photo. Put the pleated paper lantern at 70% across, above a leather chair. Under the headline put the name and price of the lamp, a dark “Shop the lamp” button and a quieter light switch. Keep the top Luma wordmark, the details button and the light status quiet.',
    'Match two photographs at identical dimensions, one sunlit and one at blue hour with the lantern glowing. Crossfade them and invert foreground text contrast on activation. Attach a draggable pull cord to the lamp, follow pointer direction and distance, then spring back on release. Add a regular toggle and a pendant information dialog. On phones crop toward the pendant, keep the cord anchored to the image and put the copy on a shaded lower edge.',
  ],
  [
    'forest',
    'After Dark',
    'Illustrated,Experimental',
    'Wildlife',
    'Move the light and select all three animals.',
    'Paint a panoramic indigo pine forest under a crescent moon, with a barn owl at left, a red fox low in the clearing and a stag at right. Keep it almost black at the start. Center the cream serif headline “After Dark” inside a quiet opening with a butter-yellow “Plan a visit” button below. Add a small owl mark, a field-notes counter and an optional sound switch.',
    'Move a radial light mask with the pointer or finger. Anchor three focusable hit targets relative to the illustration. A sighting adds a unique entry and fact to the notebook. Turn the lights up when all three are found. Include clues, a reveal option, a completion message and a reset. Use opt-in synthesized sounds. On narrow screens show the illustration larger than the screen is wide below the heading and let people swipe it past the lamp.',
  ],
  [
    'street',
    'Streetwear Shuffle',
    'Editorial,Product',
    'Fashion',
    'Swipe any piece, lock a favorite and shuffle the rest.',
    'Lay out an OFFCUT streetwear lookbook with a vermilion panel, gigantic black “MIX. MATCH.” lettering, a full-length fashion photo in the middle, a tilted chartreuse price sticker and a pale printed item list with a black “Add to bag” button at right.',
    'Use a contact sheet of three front-facing adults aligned at the waist and ankles. Split it into independently swipable top, trouser and shoe bands. Give each band arrows, a lock and a piece price. Shuffle only the unlocked pieces, update the total and pass the chosen pieces on to the bag link. Move the headline into a strip above the model and controls on phones.',
  ],
  [
    'watch',
    'Watchmaker’s Crown',
    '3D,Product,Minimal',
    'Timepieces',
    'Drag the crown upward to reveal the watch movement.',
    'Design a refined Veyre watch campaign on black with warm gold details, large classic serif type, a gold “Book a viewing” button, chapter navigation and a live Geneva clock. Give most of the viewport to a precisely illustrated mechanical watch with metallic rings, a fine dial and visible gears.',
    'Use layered canvas geometry to create an exploded view. Rotate or drag the crown vertically through five stages, synchronizing the selected part and caption. Provide click and arrow-key controls and an option to reassemble. When photos are given, show the photo of the chosen part in place of the drawing. Keep the clock live and scale the watch for high pixel density. On mobile place the visual and chapter controls below the introduction.',
  ],
  [
    'city',
    'The City Is a Menu',
    'Illustrated,Editorial',
    'Food & travel',
    'Choose storefronts to build your own Tokyo food walk.',
    'Create a playful illustrated Tokyo street with hand-drawn signs, ramen, snacks, tempting storefronts and the headline “Taste Tokyo!” in real red letters with a white rim. Set a narrow paper receipt with a torn edge and a red “Book this walk” button alongside the streetscape, clear of all four shops.',
    'Make four shops selectable. Add stops in visit order, draw the route between them and keep the receipt synchronized with the walking time and sample prices in yen. Support removing stops, randomizing a walk, clearing it and downloading the receipt. Put the receipt below the street on phones and preserve large targets.',
  ],
  [
    'type',
    'Type Under Tension',
    'Minimal,Editorial,Experimental',
    'Typography',
    'Drag the red handles to shape the type.',
    'Build a Swiss type specimen for Forma with crisp black lettering on white, red calibration marks and an oversized editable word. Use variable DM Sans and precise guides, with a compact tool strip, the headline “One font, from thin to very heavy.” set in the font itself and a “Buy the font” button.',
    'Let users edit the specimen, drag horizontal and vertical handles or use matching range inputs. Link weight to the font weight axis and width to horizontal scaling. Fit the sample to its available bounds and recalculate on resize. Call the sliders Weight and Width. Include a reset and copy the current values as usable CSS. Stack controls for small screens.',
  ],
  [
    'patch',
    'Patch Bay',
    'Experimental,Product',
    'Automation',
    'Connect an input to an output using a patch cable.',
    'Make a tactile desktop audio patch bay for software automation. Use the headline “Make your apps talk.” Give the instrument a dark textured housing, three signal inputs, three output sockets and a small status display. Leave out knobs, screws and vents. Put an orange “Start free” button in the header and say on the panel that the apps are only examples.',
    'Connect a source app to a destination by dragging a flexible SVG cable or by selecting two sockets. Redraw the cable as the panel resizes. Show the sample event and corresponding result, allow a new connection or reset and export a JSON recipe. This is a local simulation. Preserve visible socket labels and use a compact layout on mobile.',
  ],
  [
    'print',
    'Registration Error',
    'Editorial,Experimental',
    'Print design',
    'Shift the ink plates and export your own poster.',
    'Design a loud independent concert poster in risograph cyan, magenta and yellow with grain, registration crosses, original layered art and punchy type. Set the finished print next to studio controls, a line that says what is sold and a yellow “Order prints” button.',
    'Let the user pick a color plate, drag or precisely nudge it independently, align all plates or introduce new offsets. Composite the inks with print-like overlap and export the finished art as a PNG without UI. On phones stack the print and controls.',
  ],
  [
    'putt',
    'Pocket Putt',
    '3D,Illustrated',
    'Mini golf',
    'Pull back from the golf ball, aim and release.',
    'Create a cheerful miniature golf hero with a blue sky, mint turf, candy-colored obstacles, oversized rounded lettering and an isometric course. Use friendly chunky type and visible scoring. Say when the course is open and what a round costs, with a yellow “Book a round” button and a quieter button for taking a shot.',
    'Give the ball a pull-back aiming gesture and accessible angle and power controls. Implement rolling friction, rail rebounds, obstacle collisions, a cup, scoring, three playable holes and replay. Stop simulation while idle. Keep the entire play area in reach on phones.',
  ],
  [
    'hotel',
    'Hotel Cross Section',
    'Illustrated,Product',
    'Hospitality',
    'Take the elevator to explore a different floor.',
    'Create a pastel Art Deco hotel cutaway with a brass elevator, mint and rose architectural details, carefully illustrated furnished rooms and an elegant boutique hotel identity. Show the selected floor’s name, text, guests and price beside the architecture with one dark booking button.',
    'Let a guest press floor buttons to move a lift between rooms. Synchronize the selected floor with the room information and elevator position, open a short form with arrival date and nights that hands over to the real booking page, honor reduced motion and keep the building legible on mobile by stacking the information panel.',
  ],
]
// How to put in your own words and pictures, one entry for each hero
const own = {
  filament:
    'The three colour sets are a list in the script, each with a name, a hue and a span. The main button is “Save artwork” and saves a picture for the visitor.',
  peel:
    'The first five stickers are a list in the script with their word, place, angle and colour. The main button is “Stick it”. Connect “Save PNG” to your own order page if you print stickers.',
  darkroom:
    'Your photo is one file, darkroom.webp. Each look is a button with a name and a CSS filter in data-filter. The main link is “Book a shoot”.',
  overlap:
    'Type a city from the list in the HTML into a row and it gets its own time. Name a photo in data-photo to use it instead of the drawn skyline. The main link is “Start free”.',
  scent:
    'Your photo is one file, scent.webp. The notes and the products with their shares and addresses are lists in the HTML. The main link goes to the matched product.',
  postcard:
    'Your picture is one file, postcard.webp. Every stamp holds its title, its two days, its address and, if you like, its own picture in data-photo.',
  radio:
    'The stations are a list in the HTML: place on the dial, show, host and your sound file in data-audio. Without a file a tune is made in code. The main link is “Listen live”.',
  loom:
    'The studio name on the card comes from the header. Draw your own mark to replace the sample. The main link is “Order this bag”.',
  parcel:
    'The name on the box comes from the header, and the limits come from the three number fields. The main link is “Get a quote” and carries the chosen size.',
  garden:
    'Each plant is a button in the HTML with the rain and light it likes, a tip and the address of its page. The main link goes to the chosen plant.',
  seats:
    'Prices per row, the taken seats and the first seat stand in data attributes on the seating plan. The main link is “Buy ticket” and carries the chosen seat.',
  receipt:
    'The receipt lines are plain HTML with a name and a price. data-scanned marks the amount that was read wrongly. The main link is “Try it free”.',
  espresso:
    'Your photo is one file, espresso.webp: a round cup or filter from straight above. The timer reads its target from the recipe card. The main link is “Shop this roast”.',
  fit:
    'Each piece of furniture is an option in the HTML with its size, the words of the main link and its address. The flat itself is a drawing: change the lines and the list of blocked areas together.',
  redpen:
    'The story is plain HTML. Mark a phrase and give it better words in data-new and a reason in data-why. The main link is “Send me your text”.',
  terminal:
    'The three steps and their answers stand in the HTML. The headline is plain text that the page redraws in pixel letters, accents too. The main link is “Start free”.',
  trail:
    'The stops are a list in the HTML with their distance and height. The landscape is drawn around them. The main link is “Book this walk”.',
  dusk:
    'You need two photos from the same spot, one by day and one in the evening with the lamp on: use a tripod and do not move the camera. Save them as day.webp and night.webp and set where the cord hangs in data-x and data-y. The main link is “Shop the lamp”.',
  forest:
    'Your scene is one file, forest.webp. Move the hidden buttons to your own animals or products and write a clue and a note for each in the HTML. The main link is “Plan a visit”.',
  street:
    'Your photo is one file, looks.webp, with three people side by side, aligned at waist and ankles. Names and prices stand in data-pieces. The main link is “Add to bag” and carries the chosen pieces.',
  watch:
    'Name your own product photos in data-photo, one for each of the five parts. They replace the drawn watch, which is only the sample. The words for each part stand next to it. The main link is “Book a viewing”.',
  city:
    'Each shop is a button in the HTML with its name, stall, dish and price. The signs, the receipt and the total follow. The main link is “Book this walk”.',
  type:
    'Put your own font file in @font-face and its name in the header. The main link is “Buy the font”.',
  patch:
    'Each app is a button in the HTML with a logo, a name, what it does and the words for the little screen. The logos shown are only examples: use the ones you may use. The main link is “Start free”.',
  print:
    'Name one upright picture (3 to 4) in data-poster. It is split into the three inks and replaces the drawn poster, which is only the sample. The main link is “Order prints”.',
  putt:
    'Change the opening hours and the price in the line under the headline. The course is a drawing. The main link is “Book a round”.',
  hotel:
    'Each floor is a button in the HTML with its name, text, price and guests. Name a photo of the real room in data-photo to hang it on that floor. Put your booking page in the action of the form: it gets the room, the date and the nights.',
}
if (items.some(([id]) => !own[id])) throw Error('Every hero needs its line in own.')
export default items.map(([id, name, tags, category, hint, design, behavior]) => ({
  id,
  isNew: latest.has(id),
  name,
  tags: tags.split(','),
  category,
  hint,
  prompt: [
    'Build an original responsive website hero called “' +
      name +
      '” in the current project. Inspect the existing stack and design conventions first. Limit changes to this hero and its required assets.',
    'Art direction\n' + design,
    'Interaction\n' + behavior,
    'Your own words and pictures\nType your headline over the text in the h1: it wraps, and gets smaller only when it needs more room. Colours and fonts have names in :root at the top of the style. The one main button is marked data-primary. ' +
      own[id],
    'Implementation\nUse scoped styles and keep the component self-contained. Reuse any supplied artwork or create equivalent original local assets. Keep copy and item data easy to edit. Support keyboard, touch, visible focus and reduced motion, and keep small text at a contrast of at least 4.5 to 1. Preserve normal page scrolling outside the interaction. Use semantic controls with accessible names.',
    'Check at 390, 768 and 1280 px widths. Test the primary interaction, reset and any export actions. Return the working component, asset paths and concise integration steps. If there is no existing stack, use one HTML file with CSS and JavaScript included.',
  ].join('\n\n'),
}))
