import { fiche } from './_fiche';
import { rateModell, dienstradAbsatz } from './_fiche-rate';
import type { Helpers } from '../lib/guide-types';
const M = (H: Helpers) => H.M.modell('tern-gsd')!;
export default fiche({
  id: 'tern-gsd', order: 20, sources: ['hersteller_tern_gsd', 'bosch_drive_units', 'bafa_richtlinie'], related: ['lastenrad', 'urban-arrow-family', 'tern-orox', 'dienstrad-rechner'],
  de: {
    slug: 'tern-gsd', nav: 'Tern GSD', card: 'Kompaktes Longtail für zwei Kinder: Preis, Cargo Line, Zuladung, Dienstrad-Preis.',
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
  en: {
    slug: 'tern-gsd', nav: 'Tern GSD', card: 'Compact longtail for two children: price, Cargo Line, payload, company bike cost.',
    title: 'Tern GSD Germany 2026: Price, Gen 3 Specs, Company Bike',
    description: 'Third-generation Tern GSD in Germany: prices, Bosch Cargo Line, battery, weight and permissible total weight per Tern, with photo and its company bike cost.',
    h1: 'Tern GSD: the compact longtail for children and shopping',
    h2: 'The third-generation Tern GSD: short, strong, for two children',
    intro: 'The Tern GSD is a compact longtail no longer than a normal bike, with room for two children at the back. Price, battery, weight and payload come first, plus the company bike cost.',
    resume: (H) => { const m = M(H); return `The Tern GSD is a longtail cargo bike with small wheels: it is about as long as a normal bicycle, yet according to Tern its extended rear rack carries two children or a heavy load of shopping. The third generation costs from ${H.eur(m.preis_ab)} to ${H.eur(m.preis_bis)} on the German website, depending on the version, with a derailleur, a stepless Enviolo hub or an electronic Rohloff hub. All versions use the Bosch Cargo Line with ${H.num(m.nm)} newton metres and batteries from ${H.num(Math.min(...m.wh))} to ${H.num(Math.max(...m.wh))} Wh, and a second battery is possible. The permissible total weight is ${H.num(m.zgg)} kilograms; according to Tern the frame fits people from ${H.num(m.groessen[0].von)} to ${H.num(m.groessen[0].bis)} centimetres. As a company bike, the cheapest version costs this website’s example person about ${H.eur(rateModell(H, 'tern-gsd').monat)} net a month.`; },
    faqs: (H) => [
      { q: 'How many children can the Tern GSD carry?', a: 'According to Tern, two children on the rear rack, with the right accessories for seats, handles and protection. Alternatively one adult passenger. Use the payload calculator to check whether the permissible total weight is enough for you, the children and the shopping.' },
      { q: 'Longtail or box bike: why the GSD?', a: 'A longtail like the GSD is narrow, rides like a normal bike and often fits a hallway or a bike rack. Children sit behind rather than in front where you can see them. For very small children and big shopping trips a box bike is more comfortable, for older children and tight cities the longtail.' },
      { q: 'Which Tern GSD version is right for me?', a: 'The cheapest version has a derailleur; the dearer ones a stepless hub, which pulls away more easily and needs less care, or a Rohloff hub for high mileage. Some versions have ABS. Weigh price against maintenance and your daily routes.' },
      { q: 'Does the Tern GSD have ABS?', a: 'According to Tern’s German website, the third-generation S10 and R14 versions have brakes with Bosch ABS, while the cheaper versions have hydraulic four-piston brakes without ABS. With children on the rack and on wet roads especially, ABS is a safety gain that can justify the extra cost.' },
    ],
    body: (H) => `${dienstradAbsatz(H, 'tern-gsd')}
<h2>Reading the weight correctly</h2>
<p>Tern points out that the stated weight may exclude rack and mudguards depending on the version. For payload, allow a little margin. With two children, child seats and shopping, the limit is reached sooner than you might think.</p>
<h2>Accessories for children</h2>
<p>To carry children the GSD needs the manufacturer’s matching accessories: seats or pads, grab rails and footrests, and a rain cover if wanted. They cost extra and add weight, which counts towards payload. Ask the dealer for a package price and to show you the fitting. If you regularly carry both children, check that a two-legged stand is included so the bike stays steady while they climb on.</p>`,
  },
});
