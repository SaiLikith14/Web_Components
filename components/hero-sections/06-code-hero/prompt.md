# Code Hero

Build a developer hero for Pigeon, a fictional API that prices parcels. The lower half of the screen is a real code sample, and the two values that matter, the country and the weight, can be edited inside the code. The reply beside it is worked out from those values and set as a large, plain price list that anybody can read.

## Composition

The upper part has a slim top row, then a very large headline on the left with the sentence and the main button to its right, both sitting on the same baseline, close under the top row. The lower part is one black band that takes the rest of the screen and touches both sides. Inside it, the request takes the left half and the reply the right half, split by one thin line. The view of the request (plain form, cURL, JavaScript, Python) is chosen above it, and the view of the reply (prices or code) above the reply. On phones everything stacks: headline, sentence, button, request, reply.

## Art direction

A flat candy pink field and pure black, with white code. Inside the code, the editable values are pink blocks with black text, and names of fields are a dimmer pink. Set the words in Geist, 800 for the headline with very tight spacing, and the code in Geist Mono at 15 to 17px. No window dots, no shadows, no glow.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ff98c2` bg (page background, fills)
- `#0a0607` ink (text, fills)
- `#3c1e2a` soft (text, hover)
- `#0a0607` black (fills, text)
- `#faf3f5` white (text, hover)
- `#bba3ac` dim (text)
- `#393033` rule (lines)
- `#ffacce` pink (shadow, focus ring, text)
- `#0a0607` focus (focus ring)

**Type and sizes**

- Largest words ("Ship anything with one request.") at 1440px wide: Geist, 119.4px, weight 800, line height 0.88, letter spacing -0.065em. At 390px wide: 60.5px.
- Body text: Geist, 20px, weight 500, line height 1.35, letter spacing 0, in `#3c1e2a`.
- Main button "Get an API key": 56px tall, corners 6px, side padding 28px, 18px at weight 700, `#faf3f5` on `#0a0607`. Full width on phones.

## Interaction

The country is a select and the weight is a number field, both placed in the line of code where the value belongs. Changing either one updates the reply. Switching between the plain form, cURL, JavaScript and Python rewrites the request around the same two controls and keeps their values. "As code" shows the reply as JSON. A weight outside 1 to 20,000 grams returns a believable 422 reply and one plain sentence that explains the problem.

## Accessibility and fallbacks

Languages are native radio buttons. Both controls have spoken labels. The reply is announced after a short pause, as one sentence instead of raw code. The code can be reached and scrolled with the keyboard. Contrast is above 4.5:1 for every colour in the band. With scripting off, a finished cURL request and its prices are in the page.

## Content

Headline: "Ship anything with one request." Sentence: "Send a weight and a country. Get back prices and days." Button: "Get an API key". Four countries and three delivery services with sample rates. To use your own words, type over the heading and change the two lists in the HTML: each country is an option with its rates, and each service is a row with a name and a factor. For a page without developers, move `checked` to "Plain form" and delete the other views. No photo is needed.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Geist and Geist Mono come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ch` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Changing the weight changes all three prices.
- Switching language keeps the values already entered.
- A weight of 0 or an empty field gives the error reply.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- The prices can be read without knowing any code.
- No line of code is cut off at 390px.
