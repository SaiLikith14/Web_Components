import tools from './tools.mjs'
import places from './places.mjs'
import creative from './creative.mjs'
import lifestyle from './lifestyle.mjs'

const additions = [...tools, ...places, ...creative, ...lifestyle]
const latest = new Map(additions.map((row) => [row[0], row]))
const order = [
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
    'Use the headline “A softer kind of light.” Set it in a very large, tight, dark serif at left over a Scandinavian apartment photo. Put the pleated paper lantern at 70% across, above a leather chair. Keep the top Luma wordmark, product details button and bottom light status quiet.',
    'Match two photographs at identical dimensions, one sunlit and one at blue hour with the lantern glowing. Crossfade them and invert foreground text contrast on activation. Attach a draggable pull cord to the lamp, follow pointer direction and distance, then spring back on release. Add a regular toggle and a pendant information dialog. On phones crop toward the pendant, keep the cord anchored to the image and put the copy on a shaded lower edge.',
  ],
  [
    'forest',
    'After Dark',
    'Illustrated,Experimental',
    'Wildlife',
    'Move the light and select all three animals.',
    'Paint a panoramic indigo pine forest under a crescent moon, with a barn owl at left, a red fox low in the clearing and a stag at right. Center the cream serif headline “After Dark” inside a quiet opening. Add a small owl mark, a field-notes counter and an optional sound switch.',
    'Move a radial light mask with the pointer or finger. Anchor three focusable hit targets relative to the illustration. A sighting adds a unique entry and fact to the notebook. Include clues, a reveal option, a completion message and a reset. Use opt-in synthesized sounds. Fit the whole illustration below the heading on narrow screens so no animal gets cropped.',
  ],
  [
    'street',
    'Streetwear Shuffle',
    'Editorial,Product',
    'Fashion',
    'Swipe any piece, lock a favorite and shuffle the rest.',
    'Lay out an OFFCUT streetwear lookbook with a vermilion panel, gigantic black “MIX. MATCH.” lettering, a full-length fashion photo in the middle, a tilted chartreuse price sticker and a pale printed item list at right.',
    'Use a contact sheet of three front-facing adults aligned at the waist and ankles. Split it into independently swipable top, trouser and shoe bands. Give each band arrows, a lock and a piece price. Shuffle only the unlocked pieces, update the total and export a text list of the current look. Move the headline into a strip above the model and controls on phones.',
  ],
  [
    'watch',
    'Watchmaker’s Crown',
    '3D,Product,Minimal',
    'Timepieces',
    'Drag the crown upward to reveal the watch movement.',
    'Design a refined Veyre watch campaign on black with warm gold details, large classic serif type, numbered chapter navigation and a live Geneva clock. Give most of the viewport to a precisely illustrated mechanical watch with metallic rings, a fine dial and visible gears.',
    'Use layered canvas geometry to create an exploded view. Rotate or drag the crown vertically through five stages, synchronizing the selected part and caption. Provide click and arrow-key controls and an option to reassemble. Keep the clock live and scale the watch for high pixel density. On mobile place the visual and chapter controls below the introduction.',
  ],
  [
    'city',
    'The City Is a Menu',
    'Illustrated,Editorial',
    'Food & travel',
    'Choose storefronts to build your own Tokyo food walk.',
    'Create a playful illustrated Tokyo street with hand-drawn signs, ramen, snacks, tempting storefronts and an expressive Taste Tokyo wordmark. Set a narrow paper receipt with a torn edge alongside the streetscape.',
    'Make four shops selectable. Add stops in visit order, draw the route between them and keep the receipt synchronized with the walking time and sample prices in yen. Support removing stops, randomizing a walk, clearing it and downloading the receipt. Put the receipt below the street on phones and preserve large targets.',
  ],
  [
    'type',
    'Type Under Tension',
    'Minimal,Editorial,Experimental',
    'Typography',
    'Drag the red handles to shape the type.',
    'Build a Swiss type specimen for Forma with crisp black lettering on white, red calibration marks and an oversized editable word. Use variable DM Sans and precise guides, with a compact tool strip and a smaller sample sentence.',
    'Let users edit the specimen, drag horizontal and vertical handles or use matching range inputs. Link weight to the font weight axis and width to horizontal scaling. Fit the sample to its available bounds and recalculate on resize. Include a reset and copy the current values as usable CSS. Stack controls for small screens.',
  ],
  [
    'patch',
    'Patch Bay',
    'Experimental,Product',
    'Automation',
    'Connect an input to an output using a patch cable.',
    'Make a tactile desktop audio patch bay for software automation. Use the headline “Make your apps talk.” Give the instrument a dark textured housing, three signal inputs, three output sockets and a small status display.',
    'Connect a source app to a destination by dragging a flexible SVG cable or by selecting two sockets. Redraw the cable as the panel resizes. Show the sample event and corresponding result, allow a new connection or reset and export a JSON recipe. This is a local simulation. Preserve visible socket labels and use a compact layout on mobile.',
  ],
  [
    'print',
    'Registration Error',
    'Editorial,Experimental',
    'Print design',
    'Shift the ink plates and export your own poster.',
    'Design a loud independent concert poster in risograph cyan, magenta and yellow with grain, registration crosses, original layered art and punchy type. Set the finished print next to studio controls.',
    'Let the user pick a color plate, drag or precisely nudge it independently, align all plates or introduce new offsets. Composite the inks with print-like overlap and export the finished art as a PNG without UI. On phones stack the print and controls.',
  ],
  [
    'putt',
    'Pocket Putt',
    '3D,Illustrated',
    'Mini golf',
    'Pull back from the golf ball, aim and release.',
    'Create a cheerful miniature golf hero with a blue sky, mint turf, candy-colored obstacles, oversized rounded lettering and an isometric course. Use friendly chunky type and visible scoring.',
    'Give the ball a pull-back aiming gesture and accessible angle and power controls. Implement rolling friction, rail rebounds, obstacle collisions, a cup, scoring, three playable holes and replay. Stop simulation while idle. Keep the entire play area in reach on phones.',
  ],
  [
    'hotel',
    'Hotel Cross Section',
    'Illustrated,Product',
    'Hospitality',
    'Take the elevator to explore a different floor.',
    'Create a pastel Art Deco hotel cutaway with a brass elevator, mint and rose architectural details, carefully illustrated furnished rooms and an elegant boutique hotel identity. Show the selected floor’s information beside the architecture.',
    'Let a guest press floor buttons to move a lift between rooms. Synchronize the selected floor with the room information and elevator position, honor reduced motion and keep the building legible on mobile by stacking the information panel.',
  ],
]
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
    'Implementation\nUse scoped styles and keep the component self-contained. Reuse any supplied artwork or create equivalent original local assets. Keep copy and item data easy to edit. Support keyboard, touch, visible focus and reduced motion. Preserve normal page scrolling outside the interaction. Use semantic controls with accessible names.',
    'Check at 390, 768 and 1280 px widths. Test the primary interaction, reset and any export actions. Return the working component, asset paths and concise integration steps. If there is no existing stack, use one HTML file with CSS and JavaScript included.',
  ].join('\n\n'),
}))
