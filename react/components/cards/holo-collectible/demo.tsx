import { HoloCollectible } from './HoloCollectible';
import './demo.css';

const SET = [
  { name: 'Moss Scarab', number: '03 / 12', creature: { hue: 0.55, horn: 0, girth: 1.14, spots: 1 }, facts: ['31 mm', 'Fern floor', 'Dusk'], story: 'Lives under wet fern and only comes out when the light goes. The gold marks sit in a different place on every one.' },
  { name: 'Vesper Horn', number: '07 / 12', creature: { hue: 0.9, horn: 1.15, girth: 1, spots: 0 }, facts: ['58 mm', 'Old oak', 'Night'], story: 'Lifts bark with its horn to get at the sap. Turn the card slowly and the shell runs from green to copper.' },
  { name: 'Ember Beetle', number: '11 / 12', creature: { hue: 0.12, horn: 0.5, girth: 0.88, spots: 0 }, facts: ['22 mm', 'Dry scrub', 'Noon'], story: 'Sits still on hot stone at midday, when everything else hides. From below it is almost black.' },
];

export default function Demo() {
  return (
    <main className="hcd">
      <h1>Twelve beetles that never lived</h1>
      <div className="hcd-set">
        {SET.map((c) => (
          <HoloCollectible key={c.name} name={c.name} number={c.number} creature={c.creature} alt={`${c.name}, an invented beetle behind the window of a foil card`}
            facts={[{ label: 'Length', value: c.facts[0]! }, { label: 'Home', value: c.facts[1]! }, { label: 'Awake', value: c.facts[2]! }]}>
            {c.story}
          </HoloCollectible>
        ))}
      </div>
      <p>Drag a card to spin it. Press to read the back.</p>
    </main>
  );
}
