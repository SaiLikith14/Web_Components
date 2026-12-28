# Good Things Pour Slowly

Build a hero for Third Hive, a fictional beekeeper with three hives. The page is a bright sheet of cream coloured glass with a strong light behind it. Honey runs down over it from the top edge in slow drops of different size. It is clear: the headline can be seen through it, bent and magnified as by a lens.

## Composition

The headline fills the page from side to side over two or three lines, a little above the middle. Honey hangs from the top edge and its longest drops run over a few letters, never over a whole word. Under the words, where the honey does not reach, stand the sentence and the button at the left and the slider at the right.

## Art direction

Cream ground, dark brown ink, and honey from pale gold where it is thin to deep amber where it is thick. The round end of each drop gathers the light and glows. Hard small highlights show that it is wet. Calistoga for the headline, Krub for the rest.

## Interaction

On load the first honey pours for a few seconds and stops. The slider sets how far the jar is tipped; the drops follow slowly, the big ones first. Pulling on a drop stretches it, and it goes back slowly after letting go.

## Accessibility and fallbacks

The headline is a real h1 and is drawn once more behind the honey; its contrast holds under the thickest drop. The slider says how much has been poured. With reduced motion the honey is simply there. Without WebGL or scripting the page shows a gold gradient at the top.

## Content

Headline: "Good things pour slowly." Sentence: "Three hives, one hillside, four hundred jars a year." Button: "Send me a jar, $14". Say that numbers and price are samples. To use your own words, type them in the h1 as plain text: they are split into lines and fitted. For chocolate, syrup, sauce or paint change the honey, gold and amber tokens; the thick liquid takes its colour from them.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Calistoga and Krub come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `hny` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Letters behind the honey are bent, not only tinted.
- Any headline typed in the h1 is drawn, fitted and can be read behind the honey.
- Drops join where they touch.
- Big drops run faster than small ones.
- The honey stops and the drawing sleeps.
- The headline, the sentence and the button are visible at 1280 by 800.
