import { defineGuide } from '../lib/guide-types';
import { modelle } from './_tabellen';
export default defineGuide({
  id: 'e-bike-vergleich', group: 'kaufen', order: 50, duell: true,
  sources: ['hersteller_kalkhoff_entice_3', 'hersteller_diamant_suvea', 'hersteller_specialized_turbo_tero', 'hersteller_tern_orox', 'bosch_drive_units'],
  related: ['e-bike-herren', 'e-bike-damen', 'bosch-e-bike', 'dienstrad-rechner'],
  de: {
    slug: 'e-bike-vergleich', nav: 'E-Bike-Vergleich', card: 'Zwei Modelle nebeneinander: Preis, Drehmoment, Akku, Gewicht, Gesamtgewicht.',
    title: 'E-Bike-Vergleich 2026: zwei Modelle nach Datenblatt',
    description: 'E-Bike-Vergleich nach Datenblatt: Preis, Motor, Drehmoment, Akku, Gewicht und zulässiges Gesamtgewicht zweier Modelle nebeneinander, ohne jede Testnote.',
    h1: 'E-Bike-Vergleich: zwei Modelle nebeneinander',
    h2: 'Der E-Bike-Vergleich nach Datenblatt statt Testnote',
    intro: 'Dieser E-Bike-Vergleich stellt zwei Modelle nach den Angaben der Hersteller nebeneinander. Wählen Sie Ihr eigenes Duell: Sie sehen, wer bei Preis, Akku, Gewicht, Motor und Zuladung vorn liegt.',
    resume: (H) => `Ein E-Bike-Vergleich ist nur so gut wie die Zahlen, auf denen er beruht. Wir vergeben keine Testnoten und haben keine Räder im Labor gefahren; wir stellen die Angaben der Hersteller nebeneinander, die wir auf deren deutschen Websites gelesen haben, mit Lesedatum. Das hat Grenzen: Ein Datenblatt sagt nichts darüber, wie sich ein Motor anfühlt oder wie bequem ein Sattel ist. Es sagt aber verlässlich, was ein Rad kostet, wie stark der Motor ist, wie groß der Akku, wie schwer das Rad und wie viel es tragen darf. Fehlt eine Angabe, steht dort « nicht angegeben », und wir schätzen sie nicht. Die ${H.num(H.M.MODELLE.length)} Modelle dieser Website reichen vom Trekkingrad über das SUV-Rad und das E-Mountainbike bis zum Lastenrad und zum S-Pedelec. Für den Vergleich innerhalb eines Typs zählen vor allem Preis, Akku und Gewicht; zwischen den Typen entscheidet zuerst Ihr Einsatz.`,
    faqs: (H) => [
      { q: 'Warum vergeben Sie keine Testsieger?', a: 'Weil wir die Räder nicht selbst unter gleichen Bedingungen gefahren und gemessen haben. Eine Note ohne eigenen Test wäre eine Meinung, keine Information. Wir zeigen, was die Hersteller angeben, mit Quelle und Datum, und überlassen die Probefahrt Ihnen. Testberichte von Zeitschriften ergänzen das, ersetzen aber nicht die eigene Probefahrt.' },
      { q: 'Welche Angaben sind beim Vergleich am wichtigsten?', a: 'Innerhalb eines Radtyps: Preis, Akkukapazität, Gewicht und zulässiges Gesamtgewicht. Drehmoment zählt, wenn Sie bergig wohnen oder Last fahren. Die Schaltung entscheidet über Pflegeaufwand und Fahrgefühl. Und die Rahmengröße entscheidet, ob das Rad überhaupt passt. Fehlt eine Angabe im Datenblatt, fragen Sie den Hersteller schriftlich danach.' },
      { q: 'Sind die Preise im Vergleich verbindlich?', a: 'Nein. Es sind die Preise, die der Hersteller am Lesedatum auf seiner deutschen Website zeigt, meist als Preisempfehlung. Händler können darunter oder darüber liegen, und Angebote ändern sich. Für ein Dienstrad zählt ohnehin die Preisempfehlung, weil die Viertel-Regel darauf aufbaut.' },
      { q: 'Kann ich auch Modelle vergleichen, die hier fehlen?', a: 'Im Rechner nur die Modelle mit geprüftem Datenblatt und Foto. Für andere Räder nehmen Sie die Datenblätter der Hersteller und vergleichen dieselben Zeilen: Preisempfehlung, Motor und Drehmoment, Akku, Gewicht mit Angabe der Größe, zulässiges Gesamtgewicht. Achten Sie darauf, dass das Gewicht für dieselbe Rahmengröße angegeben ist.' },
    ],
    body: (H) => `<h2>Alle Modelle mit Datenblatt</h2>
${modelle(H)}
<h2>So lesen Sie ein Datenblatt</h2>
<p>Das Gewicht gilt meist für eine bestimmte Größe und Ausstattung, oft ohne Pedale, manchmal ohne Gepäckträger und Schutzbleche; die Fußnoten verraten es. Das Drehmoment ist ein Höchstwert des Motors, kein Maß für die Reichweite. Die Akkukapazität in Wattstunden ist die verlässlichste Zahl für die Reichweite, aber erst Ihr eigener Verbrauch macht sie konkret. Und das zulässige Gesamtgewicht ist eine Grenze, keine Empfehlung.</p>`,
  },
  en: {
    slug: 'e-bike-comparison', nav: 'E-bike comparison', card: 'Two models side by side: price, torque, battery, weight, total weight.',
    title: 'E-Bike Comparison Germany 2026: Two Models by Data Sheet',
    description: 'E-bike comparison by data sheet: price, motor, torque, battery, weight and permissible total weight of two models side by side, with no test scores at all.',
    h1: 'E-bike comparison: two models side by side',
    h2: 'An e-bike comparison by data sheet, not test score',
    intro: 'This e-bike comparison puts two models side by side using the manufacturers’ figures. Choose your own pair to see which leads on price, battery, weight, motor and payload.',
    resume: (H) => `An e-bike comparison is only as good as the figures behind it. We award no test scores and have not ridden bikes in a lab; we put side by side the manufacturers’ figures that we read on their German websites, with the date read. That has limits: a data sheet says nothing about how a motor feels or how comfortable a saddle is. It does say reliably what a bike costs, how strong the motor is, how big the battery, how heavy the bike and how much it may carry. Where a figure is missing, it says n/a, and we do not estimate it. The ${H.num(H.M.MODELLE.length)} models on this website range from trekking and SUV bikes and e-mountain bikes to cargo bikes and an S-Pedelec. Within one type, price, battery and weight matter most; between types, your use decides first.`,
    faqs: (H) => [
      { q: 'Why do you not name test winners?', a: 'Because we have not ridden and measured the bikes ourselves under equal conditions. A score without our own test would be an opinion, not information. We show what manufacturers state, with source and date, and leave the test ride to you. Magazine test reports add to this but do not replace your own test ride.' },
      { q: 'Which figures matter most in a comparison?', a: 'Within a bike type: price, battery capacity, weight and permissible total weight. Torque counts if you live in hilly country or carry loads. The gears decide maintenance and feel. And frame size decides whether the bike fits you at all.' },
      { q: 'Are the prices in the comparison binding?', a: 'No. They are the prices the manufacturer showed on its German website on the date read, usually as a recommended retail price. Dealers may be above or below, and offers change. For a company bike the list price is what counts anyway, because the quarter rule is based on it.' },
      { q: 'Can I compare models that are not listed here?', a: 'In the calculator only models with a checked data sheet and photo. For other bikes, take the manufacturers’ data sheets and compare the same lines: list price, motor and torque, battery, weight with the size stated, permissible total weight. Make sure the weights refer to the same frame size.' },
    ],
    body: (H) => `<h2>All models with a data sheet</h2>
${modelle(H)}
<h2>How to read a data sheet</h2>
<p>Weight usually applies to one size and specification, often without pedals, sometimes without rack and mudguards; the footnotes tell you. Torque is the motor’s peak value, not a measure of range. Battery capacity in watt-hours is the most reliable figure for range, but only your own consumption makes it concrete. And the permissible total weight is a limit, not a recommendation.</p>`,
  },
});
