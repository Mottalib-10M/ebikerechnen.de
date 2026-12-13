import { fiche } from './_fiche';
import { rateModell, dienstradAbsatz } from './_fiche-rate';
import type { Helpers } from '../lib/guide-types';
const M = (H: Helpers) => H.M.modell('kalkhoff-entice-3')!;
export default fiche({
  id: 'kalkhoff-entice-3', order: 40, sources: ['hersteller_kalkhoff_entice_3', 'bosch_drive_units', 'marke_kalkhoff'], related: ['kalkhoff-e-bike', 'trekking-e-bike', 'diamant-suvea', 'e-bike-vergleich'],
  de: {
    slug: 'kalkhoff-entice-3', nav: 'Kalkhoff Entice 3', card: 'Allroad-E-Bike mit Performance Line CX: Preis, Größen, Gewicht, Dienstrad-Preis.',
    title: 'Kalkhoff Entice 3 2026: Preis, Daten, Größen, Dienstrad',
    description: 'Kalkhoff Entice 3: Preise von Season, Advance und Excite Belt, Bosch Performance Line CX, Akku, Gewicht und Rahmengrößen laut Kalkhoff, mit Foto und Dienstrad.',
    h1: 'Kalkhoff Entice 3: das Allroad-E-Bike mit kräftigem Motor',
    h2: 'Das Kalkhoff Entice 3: Trekking mit Reserve fürs Gelände',
    intro: 'Das Kalkhoff Entice 3 verbindet Trekkingausstattung mit Federgabel und dem stärksten Bosch-Motor. Dazu ein gerechnetes Dienstrad-Beispiel und der direkte Vergleich mit anderen Rädern.',
    resume: (H) => { const m = M(H); return `Das Entice 3 ist die günstigste Stufe der Allroad-Reihe Entice von Kalkhoff: ein Trekkingrad mit Licht, Gepäckträger und Schutzblechen, dazu eine Federgabel von SR Suntour und breitere Reifen für Schotter und Waldwege. Auf der deutschen Website gibt es drei Varianten, von ${H.eur(m.preis_ab)} für das Season bis ${H.eur(m.preis_bis)} für das Excite Belt mit Riemen und Nabenschaltung. Alle fahren mit der Bosch Performance Line CX des Smart System, bis zu ${H.num(m.nm)} Newtonmeter stark, die Belt-Version mit etwas weniger Drehmoment. Der Akku hat ${H.num(m.wh[0])} oder ${H.num(m.wh[1])} Wattstunden. Das Season wiegt laut Kalkhoff mit Diamantrahmen in Größe M ${H.num(m.gewicht, 1)} Kilogramm, das zulässige Gesamtgewicht liegt bei ${H.num(m.zgg)} Kilogramm. Den Rahmen gibt es auch als Wave mit tiefem Einstieg. Als Dienstrad kostet das Season die Beispielperson dieser Website rund ${H.eur(rateModell(H, 'kalkhoff-entice-3').monat)} netto im Monat.`; },
    faqs: (H) => [
      { q: 'Was unterscheidet Season, Advance und Excite Belt?', a: 'Season ist die Einstiegsvariante mit Kettenschaltung und kleinerem Akku. Advance hat den größeren Akku und hydraulische Scheibenbremsen laut Datenblatt. Excite Belt tauscht die Kettenschaltung gegen eine Nabenschaltung mit Riemen, die fast wartungsfrei ist, und hat etwas weniger Drehmoment. Alle haben Federgabel und Gepäckträger.' },
      { q: 'Welche Rahmengröße beim Entice 3?', a: `Kalkhoff nennt für Größe M ${H.num(M(H).groessen[0].von)} bis ${H.num(M(H).groessen[0].bis)} Zentimeter Körpergröße und für Größe L ${H.num(M(H).groessen[1].von)} bis ${H.num(M(H).groessen[1].bis)}; die Geometrietabelle führt weitere Größen. Im Überschneidungsbereich entscheidet die Probefahrt. Wer lange Beine im Verhältnis zur Körpergröße hat, landet oft eher in der größeren Größe; der Händler misst die Schrittlänge.` },
      { q: 'Ist das Entice 3 zu schwer?', a: 'Mit Mittelmotor, großem Akku, Federgabel und voller Ausstattung wiegt das Entice 3 deutlich mehr als ein Trekkingrad ohne Federung. Beim Fahren merken Sie das dank Motor kaum, beim Tragen in den Keller schon. Wer täglich Treppen steigen muss, sollte das vor dem Kauf ausprobieren.' },
      { q: 'Wie viel Gepäck trägt das Entice 3?', a: 'Der Gepäckträger trägt laut Kalkhoff 27 Kilogramm. Zusammen mit dem Rad und Ihnen darf das zulässige Gesamtgewicht nicht überschritten werden. Der Zuladungsrechner auf der Seite für Herrenräder zeigt, wie viel Reserve Ihnen bleibt. Packtaschen, Schloss und Kindersitz zählen dabei mit.' },
    ],
    body: (H) => `${dienstradAbsatz(H, 'kalkhoff-entice-3')}
<h2>Für wen das Entice 3 passt</h2>
<p>Wer pendelt, aber auch am Wochenende auf Feld- und Waldwegen fährt, bekommt mit dem Entice 3 ein Rad für beides. Der kräftige Motor hilft am Berg und mit Gepäck. Wer nur auf glatten Radwegen fährt, kommt mit einem leichteren Trekkingrad ohne Federgabel aus, etwa aus der Endeavour-Reihe von ${H.a('kalkhoff-e-bike', 'Kalkhoff')}.</p>
<h2>Was das Datenblatt nicht sagt</h2>
<p>Kalkhoff gibt das Gewicht für einen bestimmten Rahmen und eine Größe an; mit Wave-Rahmen oder in Größe L wiegt das Rad etwas anders. Die Bremsen der Season-Variante nennt die Website nicht ausdrücklich, fragen Sie den Händler danach. Und ob der stärkste Motor für Ihre Wege nötig ist, zeigt erst die Probefahrt: In flachem Land reicht oft weniger Drehmoment, am Berg und mit Gepäck spüren Sie jeden Newtonmeter.</p>`,
  },
  en: {
    slug: 'kalkhoff-entice-3', nav: 'Kalkhoff Entice 3', card: 'All-road e-bike with Performance Line CX: price, sizes, weight, company bike cost.',
    title: 'Kalkhoff Entice 3 Germany 2026: Price, Specs, Company Bike',
    description: 'Kalkhoff Entice 3 in Germany: Season, Advance and Excite Belt prices, Bosch Performance Line CX, battery, weight and frame sizes per Kalkhoff, with a photo.',
    h1: 'Kalkhoff Entice 3: the all-road e-bike with a strong motor',
    h2: 'The Kalkhoff Entice 3: trekking with reserves for rough ground',
    intro: 'The Kalkhoff Entice 3 combines trekking equipment with a suspension fork and Bosch’s strongest motor. Plus a worked company bike example and direct comparisons with other bikes.',
    resume: (H) => { const m = M(H); return `The Entice 3 is the entry level of Kalkhoff’s Entice all-road line: a trekking bike with lights, rack and mudguards, plus an SR Suntour suspension fork and wider tyres for gravel and forest tracks. The German website lists three versions, from ${H.eur(m.preis_ab)} for the Season to ${H.eur(m.preis_bis)} for the Excite Belt with belt drive and hub gear. All use the Bosch Performance Line CX of the Smart System, up to ${H.num(m.nm)} newton metres, the belt version with slightly less torque. The battery holds ${H.num(m.wh[0])} or ${H.num(m.wh[1])} Wh. According to Kalkhoff the Season weighs ${H.num(m.gewicht, 1)} kilograms with a diamond frame in size M, and the permissible total weight is ${H.num(m.zgg)} kilograms. The frame also comes as a Wave with a low step-through. As a company bike the Season costs this website’s example person about ${H.eur(rateModell(H, 'kalkhoff-entice-3').monat)} net a month.`; },
    faqs: (H) => [
      { q: 'What separates Season, Advance and Excite Belt?', a: 'Season is the entry version with a derailleur and the smaller battery. Advance has the bigger battery and hydraulic disc brakes per the data sheet. Excite Belt swaps the derailleur for a hub gear with a belt, which is almost maintenance-free, and has slightly less torque. All have a suspension fork and rack.' },
      { q: 'Which Entice 3 frame size?', a: `Kalkhoff gives ${H.num(M(H).groessen[0].von)} to ${H.num(M(H).groessen[0].bis)} centimetres of rider height for size M and ${H.num(M(H).groessen[1].von)} to ${H.num(M(H).groessen[1].bis)} for size L; the geometry table lists further sizes. In the overlap, a test ride decides. Riders with long legs for their height often end up in the larger size; the dealer can measure your inside leg.` },
      { q: 'Is the Entice 3 too heavy?', a: 'With a mid-drive, large battery, suspension fork and full equipment, the Entice 3 weighs much more than a trekking bike without suspension. Riding, you hardly notice thanks to the motor; carrying it into a cellar, you do. If you climb stairs daily, try this before buying.' },
      { q: 'How much luggage does the Entice 3 carry?', a: 'According to Kalkhoff the rack carries 27 kilograms. Together with the bike and you, the permissible total weight must not be exceeded. The payload calculator on the men’s e-bike page shows how much margin you have left. Panniers, lock and child seat count too.' },
    ],
    body: (H) => `${dienstradAbsatz(H, 'kalkhoff-entice-3')}
<h2>Who the Entice 3 suits</h2>
<p>If you commute but also ride farm and forest tracks at weekends, the Entice 3 covers both. The strong motor helps on hills and with luggage. If you only ride smooth cycle paths, a lighter trekking bike without a suspension fork will do, for example from the Endeavour line by ${H.a('kalkhoff-e-bike', 'Kalkhoff')}.</p>
<h2>What the data sheet does not say</h2>
<p>Kalkhoff states the weight for one frame and size; with a Wave frame or in size L the bike weighs slightly differently. The website does not name the Season version’s brakes explicitly, so ask the dealer. And whether you need the strongest motor for your routes only a test ride shows: in flat country less torque is often enough, on hills and with luggage you feel every newton metre.</p>`,
  },
});
