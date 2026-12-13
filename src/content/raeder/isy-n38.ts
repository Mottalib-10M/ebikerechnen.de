import { defineDe } from '../../lib/guide-types';
import { dienstradAbsatz } from '../_fiche-rate';
import { paar } from '../duelle/_h';
const A = 'isy-n38';
export default defineDe({
  id: A, kind: 'modell', modelle: [A], sources: ['bosch_drive_units', 'erlass_fahrrad_2020'], related: ['city-e-bike', 'isy-n38-gegen-momentum-compakt', 'e-bike-damen', 'dienstrad-rechner'],
  de: {
    nav: 'i:SY N3.8 ZR', card: 'Kompaktrad für fast alle Größen: Preis, Gewicht, Motor, Varianten.',
    title: 'i:SY N3.8 ZR: Preis, Gewicht und Daten des Kompaktrads',
    description: 'i:SY N3.8 ZR im Datenblatt: Preis, Bosch-Motor, Akku, Gewicht, Zuladung und Körpergröße des Kompaktrads, mit Foto, Stärken und Schwächen und Dienstrad-Preis.',
    h1: 'i:SY N3.8 ZR: das Kompaktrad im Datenblatt', h2: 'Das i:SY N3.8: ein Rad für die ganze Familie',
    intro: 'Kleine Räder, tiefer Einstieg, eine Rahmengröße: Das i:SY N3.8 passt sich in Sekunden an verschiedene Menschen an. Die stufenlose Nabe und der Riemen machen es pflegeleicht. Hier stehen alle Herstellerdaten.',
    resume: (H) => { const { a } = paar(H, A, A); return `Das i:SY N3.8 ZR ist ein Kompakt-E-Bike mit Zwanzig-Zoll-Rädern und einem einzigen Rahmen für Menschen von ${H.num(a.m.groessen[0].von)} bis ${H.num(a.m.groessen[0].bis)} Zentimetern. Die Grundversion kostet ${a.p}, mit automatischer Schaltung und stärkerem Motor sind es ${a.pb}. Der Bosch Performance Line liefert ${a.nm}, der Akku hinter dem Sattelrohr fasst ${a.wh} und lässt sich zum Laden herausnehmen. Geschaltet wird stufenlos am Drehgriff, angetrieben über einen Riemen, der kein Öl braucht. Das Rad wiegt laut Hersteller ${a.kg} und darf insgesamt ${a.zgg} schwer sein. Für Fahrer und Gepäck bleiben damit ${a.frei}. Seine Stärke ist die Vielseitigkeit: Es steht im Flur, fährt im Zug mit und passt in viele Wohnmobile. Auf langen Überlandfahrten ist ein Trekkingrad mit großen Laufrädern angenehmer. Wer größer als der Richtwert ist, nimmt die XXL-Reihe.`; },
    faqs: (H) => { const { a } = paar(H, A, A); return [
      { q: 'Wofür stehen N3.8, E5 und P12 bei i:SY?', a: 'Die Kürzel nennen die Schaltung. N3.8 ist die stufenlose Enviolo-Nabe, E5 die Nabe mit fünf Gängen, P12 der Pinion-Motor mit zwölf Gängen im Gehäuse. ZR steht für Zahnriemen, F für Freilauf und RT für Rücktritt. Der Rahmen ist bei den Kompaktmodellen derselbe. Suchen Sie also zuerst die Schaltung aus, die zu Ihrer Gegend passt, und danach Farbe und Zubehör.' },
      { q: 'Welches Zubehör braucht man beim i:SY zuerst?', a: 'Einen Träger vorn oder hinten und eine passende Tasche, denn am Rahmen ist wenig Platz zum Anhängen. Beliebt ist der feste Träger vorn, weil der Korb beim Lenken stehen bleibt. Für Kinder gibt es Sitze für den hinteren Träger. Rechnen Sie das Zubehör gleich in den Kaufpreis ein, beim Dienstrad lässt es sich oft in den Leasingvertrag aufnehmen.' },
      { q: 'Ist das i:SY N3.8 für Urlaub mit dem Wohnmobil geeignet?', a: `Viele kaufen es genau dafür. Der Lenker dreht sich quer, der Sattel verschwindet im Rahmen, und zwei Räder stehen eng nebeneinander in der Heckgarage. Mit ${a.kg} pro Rad müssen Sie aber die Zuladung des Fahrzeugs und des Trägers prüfen. Nehmen Sie die Akkus während der Fahrt heraus und lagern Sie sie im Innenraum, dort sind sie vor Hitze, Kälte und Diebstahl besser geschützt.` },
      { q: 'Wie schlägt sich ein i:SY am Berg?', a: `Besser, als die kleinen Räder vermuten lassen. Sie drehen schneller und wirken wie ein kürzerer Gang, dazu kommen ${a.nm} vom Motor. Für normale Steigungen in Mittelgebirgsstädten genügt das. Wer dauernd steil fährt oder einen Anhänger zieht, greift zu einer Version mit dem stärkeren CX-Motor. Bergab bremsen zwei Scheibenbremsen; halten Sie die Hände an den Hebeln, kleine Räder reagieren direkt.` },
    ]; },
    body: (H) => `${dienstradAbsatz(H, A)}
<h2>Ein Rad teilen: so klappt es</h2>
<p>Sattelstütze und Vorbau lassen sich ohne Werkzeug verstellen. Markieren Sie die Höhe für jede Person mit einem Streifen Klebeband, dann dauert der Wechsel eine halbe Minute. Stellen Sie auch den Lenkerwinkel nach, sonst schmerzen nach einer Stunde die Handgelenke. Wenn zwei Menschen das Rad täglich zur gleichen Zeit brauchen, hilft natürlich nur ein zweites; für abwechselnde Nutzung ist das Konzept kaum zu übertreffen.</p>
<h2>Was die stufenlose Nabe verlangt</h2>
<p>Enviolo wiegt mehr als eine Kettenschaltung und kostet etwas Wirkungsgrad. Dafür schalten Sie im Stand und unter Last, und es gibt nichts einzustellen. Der Riemen hält bei vernünftiger Pflege viele tausend Kilometer; spülen Sie Sand mit Wasser ab und lassen Sie Öl weg. Beim Ausbau des Hinterrads wegen eines Plattens hilft am besten der Händler, denn Nabe und Riemen brauchen eine bestimmte Spannung.</p>
<h2>Alternativen im selben Format</h2>
<p>Innerhalb der Marke ist das E5 günstiger und leichter, das Skyfly mit Carbonrahmen noch einmal deutlich leichter, aber teurer. Von Kalkhoff, Hercules, Momentum und anderen gibt es ähnliche Kompakträder. Vergleichen Sie vor allem die Freigabe beim Gesamtgewicht, denn kleine Räder verleiten dazu, viel einzuladen, und hier liegen die Unterschiede zwischen den Marken, nicht bei Motor oder Akku.</p>`,
  },
});
