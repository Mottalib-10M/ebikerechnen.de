import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
import { familien } from './_tabellen';
const st = (H: Helpers) => { const k = H.M.MODELLE.filter((m) => m.kategorie.includes('klapprad')), c = H.M.MODELLE.filter((m) => m.kategorie.includes('kompakt') && !m.kategorie.includes('klapprad') && m.kategorie[0] === 'kompakt'); const g = c.filter((m) => m.gewicht > 0);
  return { kn: H.num(k.length), kab: H.eur(Math.min(...k.map((m) => m.preis_ab))), kg: H.num(Math.max(...k.map((m) => m.gewicht)), 1), cab: H.eur(Math.min(...c.map((m) => m.preis_ab))), cg: H.num(Math.min(...g.map((m) => m.gewicht)), 1), cmax: H.num(Math.max(...g.map((m) => m.gewicht)), 1) }; };
export default defineGuide({
  id: 'e-bike-klapprad', group: 'typen', order: 35, liste: { kat: 'klapprad', auch: ['kompakt'], sortiere: 'gewicht' },
  sources: ['marke_cube', 'stvg_1', 'bosch_drive_units'],
  related: ['city-e-bike', 'e-bike-damen', 'e-bike-guenstig', 'isy-n38'],
  de: {
    slug: 'e-bike-klapprad', nav: 'E-Bike Klapprad', card: 'Falten oder nur kompakt: Gewicht, Preis und Platz im Zug.',
    title: 'E-Bike Klapprad 2026: Gewicht, Preis und Kompakträder',
    description: 'E-Bike Klapprad oder Kompaktrad: welche Räder sich wirklich falten, was sie wiegen und kosten, was in Zug und Wohnmobil passt, mit Foto und Herstellerdaten.',
    h1: 'E-Bike Klapprad: welches faltet, welches ist nur kompakt?',
    h2: 'E-Bike Klapprad und Kompaktrad: der Unterschied zählt',
    intro: 'Ein E-Bike Klapprad faltet sich und kommt mit in den Zug. Ein Kompaktrad hat nur kleine Räder. Hier stehen beide Arten mit Foto, die leichtesten zuerst.',
    resume: (H) => { const s = st(H); return `Unter dem Suchwort Klapprad zeigen Händler zwei verschiedene Dinge. Das echte Klapprad hat ein Gelenk im Rahmen oder faltet das Hinterrad ein und passt danach in den Kofferraum oder unter einen Schreibtisch. In unserem Katalog stehen davon ${s.kn} Modelle, ab ${s.kab} und mit höchstens ${s.kg} Kilogramm. Das Kompaktrad hat dieselben kleinen Laufräder, aber einen starren Rahmen. Es wird nur schmaler, wenn man den Lenker quer stellt und den Sattel versenkt. Solche Räder beginnen bei ${s.cab}, wiegen von ${s.cg} bis ${s.cmax} Kilogramm und fahren sich fast wie ein großes Stadtrad. Die Entscheidung hängt an einer einzigen Frage: Müssen Sie das Rad regelmäßig tragen? Wer täglich in einen vollen Regionalzug steigt oder im dritten Stock wohnt, braucht ein leichtes Klapprad. Wer es im Wohnmobil, im Kombi oder im schmalen Flur verstauen will und sonst viel fährt, ist mit einem Kompaktrad besser bedient.`; },
    faqs: () => [
      { q: 'Darf ein E-Bike Klapprad kostenlos mit in den Zug?', a: 'Zusammengefaltet gilt ein Klapprad bei der Deutschen Bahn und vielen Verkehrsverbünden als Gepäckstück, es muss dann aber auch klein verstaut sein. Ein Kompaktrad mit starrem Rahmen zählt dagegen als Fahrrad und braucht eine Fahrradkarte. Einzelne Verbünde haben eigene Regeln zu Elektrorädern und Akkus. Lesen Sie vor der ersten Fahrt die Beförderungsbedingungen Ihres Verbunds, sonst wird die Diskussion im vollen Wagen unangenehm.' },
      { q: 'Wie schwer darf ein Klapprad zum Tragen sein?', a: 'Alles unter zwanzig Kilogramm bekommen die meisten Menschen eine Treppe hinauf, angenehm ist es nicht. Nehmen Sie den Akku vorher heraus, das spart zwei bis drei Kilogramm. Wichtiger als die Zahl ist der Griff: Manche Räder rollen gefaltet auf kleinen Rollen weiter, andere müssen Sie wirklich heben. Probieren Sie es im Laden einmal die Treppe hoch, nicht nur auf ebenem Boden.' },
      { q: 'Fährt ein E-Bike mit zwanzig Zoll langsamer?', a: 'Nein, die Unterstützung endet bei jedem Pedelec bei derselben Geschwindigkeit. Kleine Räder beschleunigen sogar flott und lenken wendig. Auf schlechtem Pflaster rollen sie unruhiger, weil sie tiefer in jede Lücke fallen. Breite Reifen mit wenig Druck gleichen das zum Teil aus. Für Touren über fünfzig Kilometer ist ein großes Laufrad trotzdem bequemer.' },
      { q: 'Welches Klapprad passt ins Wohnmobil?', a: 'Messen Sie zuerst die Heckgarage und dann das gefaltete Rad, samt Pedalen und Lenker. Zwei Kompakträder mit quergestelltem Lenker brauchen oft nicht mehr Platz als zwei Klappräder und fahren sich besser. Denken Sie an die Zuladung des Fahrzeugs: Zwei Räder mit Schlössern und Ladegeräten wiegen schnell so viel wie ein Mitfahrer. Den Akku lagern Sie unterwegs frostfrei.' },
    ],
    body: (H) => `<h2>Falten: worauf es beim Mechanismus ankommt</h2>
<p>Lassen Sie sich das Falten zeigen und machen Sie es dreimal selbst. Gute Gelenke rasten hörbar ein und haben kein Spiel, auch nach einer Probefahrt über Kopfsteinpflaster. Achten Sie auf die Reihenfolge der Handgriffe: Wenn der Sattel jedes Mal neu eingestellt werden muss, falten Sie das Rad nach zwei Wochen nicht mehr. Eine Markierung an der Sattelstütze hilft. Prüfen Sie auch, ob sich das gefaltete Rad mit einer Hand halten lässt, während Sie mit der anderen eine Tür öffnen.</p>
<h2>Klappräder im Programm der großen Marken</h2>
${familien(H, { kategorie: 'klapprad' })}
<p>Von den fünf Marken, deren Programme wir vollständig gelesen haben, führt nur Cube ein faltbares E-Bike. Brompton und Heybike sind darauf spezialisiert und stehen mit Foto in der Liste oben.</p>
<h2>Wann das Kompaktrad gewinnt</h2>
<p>Kompakträder haben einen tiefen Einstieg, einen Rahmen für fast jede Körpergröße und tragen Korb, Kindersitz und Taschen ohne Murren. Ein Paar kann sich eines teilen, weil Sattel und Lenker in Sekunden verstellt sind. Sie wiegen dafür oft so viel wie ein normales Stadtrad. Wer glaubt, ein solches Rad jeden Tag in den Zug heben zu können, sollte es vorher einmal tun. Den direkten Vergleich zweier typischer Vertreter zeigt das Duell ${H.a('isy-n38-gegen-momentum-compakt', 'i:SY N3.8 gegen Momentum Compakt E+')}.</p>
<h2>Billige Klappräder aus dem Netz</h2>
<p>Viele günstige Angebote kommen von Händlern ohne Werkstatt in Deutschland. Fragen Sie nach dem Preis eines Ersatzakkus, nach der CE-Erklärung und danach, ob das Rad wirklich bei 25 km/h abregelt und nur beim Treten hilft. Ein Rad mit Gasgriff oder mehr Leistung ist rechtlich kein Fahrrad mehr. Was genau erlaubt ist, steht auf der Seite zum ${H.a('pedelec', 'Pedelec')}.</p>`,
  },
  en: {
    slug: 'folding-e-bike', nav: 'Folding e-bikes', card: 'Folding or merely compact: weight, price and room on the train.',
    title: 'Folding E-Bike Germany 2026: Weight, Price, Compact Bikes',
    description: 'Folding e-bikes and compact e-bikes sold in Germany: which ones really fold, what they weigh and cost, and what fits on a train or in a camper, with photos.',
    h1: 'Folding e-bikes: which ones fold and which are just compact?',
    h2: 'Folding e-bike or compact e-bike: why the difference matters',
    intro: 'A folding e-bike folds and comes with you on the train. A compact e-bike merely has small wheels. Both kinds are listed here with a photo, lightest first.',
    resume: (H) => { const s = st(H); return `German shops use one search term, Klapprad, for two different things. A true folding e-bike has a hinge in the frame or tucks its rear wheel underneath, and then fits in a car boot or under a desk. Our catalogue holds ${s.kn} of them, from ${s.kab} and weighing ${s.kg} kilograms at most. A compact e-bike, or Kompaktrad, has the same small wheels but a rigid frame; it only gets slimmer when you turn the handlebar and drop the saddle. Those start at ${s.cab}, weigh between ${s.cg} and ${s.cmax} kilograms and ride almost like a full-size city bike. One question decides it: do you have to carry the bike regularly? If you board a packed regional train every day or live on the third floor, you need a light folder. If you want to store it in a camper, an estate car or a narrow hallway and otherwise ride a lot, a compact bike serves you better.`; },
    faqs: () => [
      { q: 'Can I take a folding e-bike on German trains for free?', a: 'Folded, a folding bike counts as luggage with Deutsche Bahn and many regional transport networks, provided it really is packed small. A compact bike with a rigid frame counts as a bicycle and needs a bicycle ticket. Some networks have their own rules on electric bikes and batteries, so read the conditions of carriage of your network before the first trip.' },
      { q: 'How heavy can a folding bike be if I have to carry it?', a: 'Most people can get anything under twenty kilograms up a flight of stairs, though it is no pleasure. Take the battery out first; that saves two to three kilograms. The grip matters more than the figure: some bikes roll along on small wheels when folded, others must really be lifted. Try it on the shop’s stairs, not just on a flat floor.' },
      { q: 'Are e-bikes with small wheels slower?', a: 'No. Assistance ends at the same speed on every Pedelec. Small wheels even pick up speed briskly and steer nimbly. On rough cobbles they feel less settled because they drop further into each gap, which wide tyres at low pressure partly make up for. For rides beyond fifty kilometres a large wheel is still more comfortable.' },
      { q: 'Which small e-bike fits in a camper van?', a: 'Measure the rear garage first, then the folded bike including pedals and handlebar. Two compact bikes with the bars turned often need no more room than two folders and ride better. Mind the vehicle’s payload: two bikes with locks and chargers quickly weigh as much as a passenger. Keep the batteries somewhere frost-free on the road.' },
    ],
    body: (H) => `<h2>Folding: what to look for in the mechanism</h2>
<p>Have the fold demonstrated and then do it three times yourself. Good hinges click shut audibly and show no play, even after a test ride over cobbles. Watch the order of the steps: if the saddle has to be reset every time, you will stop folding the bike after two weeks. A mark on the seat post helps. Check too that you can hold the folded bike with one hand while opening a door with the other.</p>
<h2>Folding bikes from the big brands</h2>
${familien(H, { kategorie: 'klapprad' })}
<p>Of the five brands whose ranges we have read in full, only Cube sells a folding e-bike. Brompton and Heybike specialise in them and appear with a photo in the list above.</p>
<h2>When a compact bike wins</h2>
<p>Compact bikes have a low step-through, one frame for almost every height, and carry a basket, child seat and panniers without complaint. A couple can share one, because saddle and handlebar adjust in seconds. In return they often weigh as much as a normal city bike. If you think you can lift one into a train every day, do it once before you buy.</p>
<h2>Cheap folding bikes online</h2>
<p>Many bargains come from sellers with no workshop in Germany. Ask for the price of a spare battery, for the CE declaration, and whether the bike really cuts out at 25 km/h and only helps while you pedal. With a throttle or more power it is no longer legally a bicycle. The page on ${H.a('pedelec', 'Pedelec rules')} explains exactly what is allowed.</p>`,
  },
});
