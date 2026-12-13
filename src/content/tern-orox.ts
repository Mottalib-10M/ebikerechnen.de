import { fiche } from './_fiche';
import { rateModell, dienstradAbsatz } from './_fiche-rate';
import type { Helpers } from '../lib/guide-types';
const M = (H: Helpers) => H.M.modell('tern-orox')!;
export default fiche({
  id: 'tern-orox', order: 30, sources: ['hersteller_tern_orox', 'bosch_drive_units'], related: ['trekking-e-bike', 'tern-gsd', 'e-bike-akku', 'e-bike-herren'],
  de: {
    slug: 'tern-orox', nav: 'Tern Orox', card: 'Reiserad mit Lastenrad-Gene: Preis, Doppelakku, Zuladung, Dienstrad-Preis.',
    title: 'Tern Orox 2026: Preis, Daten, Reichweite, Dienstrad netto',
    description: 'Tern Orox: Preise der Varianten, Bosch Performance Line CX, Akku bis zum Doppelakku, Gewicht und Zuladung laut Tern, mit Foto, und was das Rad netto kostet.',
    h1: 'Tern Orox: das Reise-E-Bike für schwere Touren',
    h2: 'Das Tern Orox: viel Zuladung für lange Reisen',
    intro: 'Das Tern Orox ist ein E-Bike für Reisen mit viel Gepäck abseits der Straße. Daten, Stärken und Schwächen stammen aus dem Datenblatt, der Dienstrad-Preis ist schon gerechnet.',
    resume: (H) => { const m = M(H); return `Das Tern Orox ist ein E-Bike für lange Touren und Reisen mit schwerem Gepäck, gebaut auf breiten Reifen und mit einer starren Gabel aus Chromoly. Auf der deutschen Website von Tern kostet es von ${H.eur(m.preis_ab)} bis ${H.eur(m.preis_bis)}, mit Shimano-Kettenschaltung oder Rohloff-Nabe. Der Antrieb ist die Bosch Performance Line CX mit ${H.num(m.nm)} Newtonmetern, der Akku hat ${H.num(m.wh[0])} Wattstunden, und das Rad ist für einen zweiten Akku vorbereitet. Ungewöhnlich hoch ist die Zuladung: Das zulässige Gesamtgewicht liegt laut Tern bei ${H.num(m.zgg)} Kilogramm auf der Straße und etwas niedriger im Gelände. Das Rad selbst wiegt in Größe M ${H.num(m.gewicht, 1)} Kilogramm. Es gibt zwei Rahmengrößen, M und L. Als Dienstrad kostet die günstigere Variante die Beispielperson dieser Website rund ${H.eur(rateModell(H, 'tern-orox').monat)} netto im Monat. Den Wert für Ihr Gehalt und Ihre Steuerklasse zeigt der Dienstrad-Rechner, dort tragen Sie auch die Rate aus Ihrem Angebot ein.`; },
    faqs: (H) => [
      { q: 'Wofür ist das Tern Orox gedacht?', a: 'Für Reisen und lange Touren mit viel Gepäck, auch auf Schotter und Feldwegen. Mit seiner hohen Zuladung trägt es Packtaschen vorn und hinten und den Fahrer. Für den Alltag in der Stadt ist es groß und schwer; dafür sind kompaktere Räder praktischer.' },
      { q: 'Wie weit kommt man mit dem Tern Orox?', a: 'Mit einem Akku hängt die Reichweite stark an Gepäck, Gelände und Unterstützungsstufe. Weil das Rad für einen zweiten Akku vorbereitet ist, lässt sich die Kapazität verdoppeln, was auf Reisen mit seltenen Lademöglichkeiten hilft. Planen Sie Etappen mit Ihrem eigenen Verbrauch.' },
      { q: 'Kettenschaltung oder Rohloff beim Orox?', a: 'Die Rohloff-Nabe ist teurer und schwerer, aber gekapselt und fast wartungsfrei, was auf langen Reisen fern von Werkstätten zählt. Die Kettenschaltung ist günstiger und leichter, braucht aber mehr Pflege. Wer viele Kilometer in entlegenen Gegenden fährt, wird die Nabe schätzen.' },
      { q: 'Welche Größe des Orox passt mir?', a: `Tern nennt für Größe M ${H.num(M(H).groessen[0].von)} bis ${H.num(M(H).groessen[0].bis)} Zentimeter Körpergröße, für Größe L ${H.num(M(H).groessen[1].von)} bis ${H.num(M(H).groessen[1].bis)}. Im Überschneidungsbereich entscheidet die Probefahrt mit beladenem Rad. Mit vollen Taschen fährt sich ein Rad anders als leer; nehmen Sie zur Probefahrt Gewicht mit, wenn der Händler das erlaubt, und prüfen Sie die Sitzposition nach einer halben Stunde.` },
    ],
    body: (H) => `${dienstradAbsatz(H, 'tern-orox')}
<h2>Gewicht und Zuladung</h2>
<p>Tern gibt das Gewicht je nach Variante möglicherweise ohne Gepäckträger und Schutzbleche an. Bei einer Reise mit vollen Taschen ist die Reserve bis zum zulässigen Gesamtgewicht trotzdem groß, solange Sie auf der Straße bleiben. Im Gelände gilt die niedrigere Grenze des Herstellers.</p>
<h2>Ausrüstung für die Reise</h2>
<p>Das Orox ist für Gepäckträger vorn und hinten gebaut, und Tern bietet passendes Zubehör an. Planen Sie die Last so, dass das schwere Gepäck tief sitzt, das hält das Rad stabil. Ein zweiter Akku verdoppelt die Kapazität, wiegt aber zusätzlich und kostet extra. Prüfen Sie vor einer großen Reise, wie Sie unterwegs laden, und ob Ihr Ladegerät in Unterkünften und an Steckdosen auf Campingplätzen problemlos arbeitet.</p>`,
  },
  en: {
    slug: 'tern-orox', nav: 'Tern Orox', card: 'Touring bike with cargo genes: price, dual battery, payload, company bike cost.',
    title: 'Tern Orox Germany 2026: Price, Specs, Range, Company Bike',
    description: 'Tern Orox in Germany: version prices, Bosch Performance Line CX, battery up to a dual battery, weight and payload per Tern, with photo and company bike cost.',
    h1: 'Tern Orox: the touring e-bike for heavy trips',
    h2: 'The Tern Orox: lots of payload for long journeys',
    intro: 'The Tern Orox is an e-bike for journeys with heavy luggage off the beaten track. Data, strengths and weaknesses come from the data sheet, and the company bike cost is worked out.',
    resume: (H) => { const m = M(H); return `The Tern Orox is an e-bike for long tours and journeys with heavy luggage, built on wide tyres with a rigid chromoly fork. On Tern’s German website it costs from ${H.eur(m.preis_ab)} to ${H.eur(m.preis_bis)}, with a Shimano derailleur or a Rohloff hub. The drive is the Bosch Performance Line CX with ${H.num(m.nm)} newton metres, the battery holds ${H.num(m.wh[0])} Wh, and the bike is ready for a second battery. Its payload is unusually high: according to Tern the permissible total weight is ${H.num(m.zgg)} kilograms on the road and somewhat lower off-road. The bike itself weighs ${H.num(m.gewicht, 1)} kilograms in size M. There are two frame sizes, M and L. As a company bike, the cheaper version costs this website’s example person about ${H.eur(rateModell(H, 'tern-orox').monat)} net a month.`; },
    faqs: (H) => [
      { q: 'What is the Tern Orox designed for?', a: 'For journeys and long tours with lots of luggage, on gravel and farm tracks too. With its high payload it carries panniers front and rear plus the rider. For everyday riding in town it is big and heavy; more compact bikes are more practical there.' },
      { q: 'How far can you ride on a Tern Orox?', a: 'With one battery, range depends heavily on luggage, terrain and assistance level. Because the bike is ready for a second battery, capacity can be doubled, which helps on trips with few charging points. Plan stages using your own consumption. Some riders also carry a charger on longer trips.' },
      { q: 'Derailleur or Rohloff on the Orox?', a: 'The Rohloff hub is dearer and heavier, but sealed and almost maintenance-free, which matters on long journeys far from workshops. The derailleur is cheaper and lighter but needs more care. If you ride many kilometres in remote areas, you will appreciate the hub.' },
      { q: 'Which Orox size fits me?', a: `Tern gives ${H.num(M(H).groessen[0].von)} to ${H.num(M(H).groessen[0].bis)} centimetres of rider height for size M and ${H.num(M(H).groessen[1].von)} to ${H.num(M(H).groessen[1].bis)} for size L. In the overlap, a test ride on a loaded bike decides. A loaded bike rides differently from an empty one; take some weight on the test ride if the dealer allows it, and check your position after half an hour.` },
    ],
    body: (H) => `${dienstradAbsatz(H, 'tern-orox')}
<h2>Weight and payload</h2>
<p>Depending on the version, Tern may state the weight without rack and mudguards. On a trip with full bags the margin to the permissible total weight is still large, as long as you stay on the road. Off-road the manufacturer’s lower limit applies.</p>
<h2>Equipment for the journey</h2>
<p>The Orox is built for racks front and rear, and Tern offers matching accessories. Pack so that heavy luggage sits low; that keeps the bike stable. A second battery doubles capacity but adds weight and cost. Before a big trip, check how you will charge on the way and whether your charger works without trouble in accommodation and at campsite sockets.</p>`,
  },
});
