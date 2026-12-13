import { defineDe } from '../../lib/guide-types';
import { rateModell, dienstradAbsatz } from '../_fiche-rate';
import type { Helpers } from '../../lib/guide-types';
const M = (H: Helpers) => H.M.modell('tern-gsd')!;
export default defineDe({
  id: 'tern-gsd', kind: 'modell', modelle: ['tern-gsd'], sources: ['hersteller_tern_gsd', 'bosch_drive_units', 'bafa_richtlinie'], related: ['lastenrad', 'urban-arrow-family', 'dienstrad-rechner'],
  de: {
    nav: 'Tern GSD', card: 'Kompaktes Longtail für zwei Kinder: Preis, Cargo Line, Zuladung, Dienstrad-Preis.',
    title: 'Tern GSD 2026: Preis, Daten der 3. Generation, Dienstrad',
    description: 'Tern GSD der dritten Generation: Preise, Bosch Cargo Line, Akku, Gewicht und zulässiges Gesamtgewicht laut Tern, mit Foto, und was es als Dienstrad kostet.',
    h1: 'Tern GSD: das kompakte Longtail für Kinder und Einkauf',
    h2: 'Das Tern GSD der dritten Generation: kurz, stark, für zwei Kinder',
    intro: 'Das Tern GSD ist ein kompaktes Longtail, nicht länger als ein normales Fahrrad, mit Platz für zwei Kinder hinten. Preis, Akku, Gewicht und Zuladung stehen oben, dazu der Preis als Dienstrad.',
    resume: (H) => { const m = M(H); return `Das Tern GSD ist ein Lastenrad in Longtail-Bauweise mit kleinen Laufrädern: Es ist ungefähr so lang wie ein normales Fahrrad, trägt aber auf dem verlängerten Gepäckträger laut Tern zwei Kinder oder schweren Einkauf. Die dritte Generation kostet auf der deutschen Website von ${H.eur(m.preis_ab)} bis ${H.eur(m.preis_bis)}, je nach Variante mit Kettenschaltung, stufenloser Enviolo-Nabe oder elektronischer Rohloff-Nabe. Alle Varianten fahren mit der Bosch Cargo Line, ${H.num(m.nm)} Newtonmeter, und Akkus von ${H.num(Math.min(...m.wh))} bis ${H.num(Math.max(...m.wh))} Wattstunden, ein zweiter Akku ist möglich. Das zulässige Gesamtgewicht liegt bei ${H.num(m.zgg)} Kilogramm; die Rahmengröße passt laut Tern Menschen von ${H.num(m.groessen[0].von)} bis ${H.num(m.groessen[0].bis)} Zentimetern. Als Dienstrad kostet das GSD in der günstigsten Variante die Beispielperson dieser Website rund ${H.eur(rateModell(H, 'tern-gsd').monat)} netto im Monat. Den Wert für Ihr Gehalt zeigt der Dienstrad-Rechner. Darunter stehen alle Daten.`; },
    faqs: (H) => [
      { q: 'Wie viele Kinder kann das Tern GSD transportieren?', a: 'Laut Tern zwei Kinder auf dem Gepäckträger, mit dem passenden Zubehör für Sitze, Haltegriffe und Schutz. Alternativ einen Erwachsenen als Mitfahrer. Prüfen Sie mit dem Rechner für die Zuladung, ob das zulässige Gesamtgewicht mit Ihnen, den Kindern und dem Einkauf reicht.' },
      { q: 'Longtail oder Boxrad: warum das GSD?', a: 'Ein Longtail wie das GSD ist schmal, fährt sich wie ein normales Rad und passt oft in den Hausflur oder an einen Fahrradständer. Kinder sitzen hinten statt vorn im Blick. Für sehr kleine Kinder und große Einkäufe ist ein Boxrad bequemer, für ältere Kinder und enge Städte das Longtail.' },
      { q: 'Welche Variante des Tern GSD ist die richtige?', a: 'Die günstigste Variante hat eine Kettenschaltung, die teureren eine stufenlose Nabe, die leichter anfährt und weniger Pflege braucht, oder eine Rohloff-Nabe für viele Kilometer. Einige Varianten haben ABS. Wägen Sie Preis gegen Pflegeaufwand und Ihre täglichen Wege ab. Probefahren lohnt sich, mit Kindern auf dem Gepäckträger.' },
      { q: 'Hat das Tern GSD ABS?', a: 'Laut deutscher Website von Tern haben die Varianten S10 und R14 der dritten Generation Bremsen mit Bosch-ABS, die günstigeren Varianten hydraulische Vierkolbenbremsen ohne ABS. Gerade mit Kindern auf dem Gepäckträger und auf nasser Straße ist ABS ein Sicherheitsgewinn, der den Aufpreis rechtfertigen kann.' },
    ],
    body: (H) => `${dienstradAbsatz(H, 'tern-gsd')}
<h2>Gewicht richtig lesen</h2>
<p>Tern weist darauf hin, dass die Gewichtsangabe je nach Variante ohne Gepäckträger und Schutzbleche gelten kann. Für die Zuladung rechnen Sie deshalb lieber mit etwas Reserve. Mit zwei Kindern, Kindersitzen und Einkauf ist die Grenze schneller erreicht, als man denkt.</p>
<h2>Zubehör für Kinder</h2>
<p>Für den Kindertransport braucht das GSD das passende Zubehör des Herstellers: Sitze oder Polster, Haltebügel und Fußrasten, auf Wunsch ein Regenverdeck. Das Zubehör kostet extra und wiegt, was in die Zuladung eingeht. Fragen Sie beim Händler nach einem Paketpreis und lassen Sie sich die Montage zeigen. Wer beide Kinder regelmäßig transportiert, prüft auch, ob ein Seitenständer mit zwei Beinen dabei ist, damit das Rad beim Einsteigen sicher steht.</p>`,
  },
});
