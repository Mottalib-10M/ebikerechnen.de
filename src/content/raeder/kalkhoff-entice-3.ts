import { defineDe } from '../../lib/guide-types';
import { rateModell, dienstradAbsatz } from '../_fiche-rate';
import type { Helpers } from '../../lib/guide-types';
const M = (H: Helpers) => H.M.modell('kalkhoff-entice-3')!;
export default defineDe({
  id: 'kalkhoff-entice-3', kind: 'modell', modelle: ['kalkhoff-entice-3'], sources: ['hersteller_kalkhoff_entice_3', 'bosch_drive_units', 'marke_kalkhoff'], related: ['kalkhoff-e-bike', 'trekking-e-bike', 'e-bike-vergleich'],
  de: {
    nav: 'Kalkhoff Entice 3', card: 'Allroad-E-Bike mit Performance Line CX: Preis, Größen, Gewicht, Dienstrad-Preis.',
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
});
